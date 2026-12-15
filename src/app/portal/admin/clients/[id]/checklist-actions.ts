'use server';

import { redirect } from 'next/navigation';
import { randomUUID } from 'node:crypto';
import { and, eq } from 'drizzle-orm';
import { requireRole } from '@/lib/portal/auth';
import { db, tables } from '@/lib/portal/db';
import { audit } from '@/lib/portal/audit';
import { requestBase } from '@/lib/portal/notify';
import { clientExists } from '@/lib/portal/client-overview';
import { checklistEmailHtml } from '@/lib/portal/email';
import { setRequestStatus } from '@/lib/portal/request-view';
import { commonDueDate, defaultChecklistText, isIdempotencyKey, longDate, parseBatch, parseDay } from '@/lib/portal/request-checklist';
import {
  deleteDrafts, outstandingRequests, publishDraftsSilently, publishRowsSilently, retryNotification, saveDrafts,
  sendChecklist, setReminderSettings, updateDraft,
} from '@/lib/portal/request-checklist-store';

/**
 * Staff actions for document checklists. Each re-checks the staff role and the client, and passes the client id
 * down so every draft, request and notification touched is confirmed to belong to that client.
 * Nothing here emails the client unless the action's name says it does.
 */

const str = (f: FormData, k: string, max = 2000) => String(f.get(k) ?? '').trim().slice(0, max);
const ids = (f: FormData, k: string) => f.getAll(k).map(v => String(v)).filter(Boolean).slice(0, 200);

async function staffClient(f: FormData) {
  const s = await requireRole('STAFF');
  const client = await clientExists(str(f, 'clientId', 64));
  if (!client) redirect('/portal/admin');
  if (client.archivedAt) redirect(`/portal/admin/clients/${client.id}/requests?done=archived`);
  return { s, client };
}
const go = (clientId: string, flag: string, hash = ''): never => redirect(`/portal/admin/clients/${clientId}/requests?done=${flag}${hash}`);

/* ── One request, three ways ─────────────────────────────────────────────────────────── */

export async function createSingleRequestAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const mode = str(f, 'mode', 10);
  const batch = parseBatch(JSON.stringify([{ title: str(f, 'title', 200), instructions: str(f, 'description', 2000), deadline: str(f, 'deadline', 10) }]));
  if (!batch.ok) go(client.id, 'missing');
  const rows = batch.ok ? batch.rows : [];
  if (mode === 'draft') { await saveDrafts(s.uid, client.id, rows, randomUUID()); go(client.id, 'draft-saved'); }
  if (mode === 'silent') { await publishRowsSilently(s.uid, client.id, rows, randomUUID()); go(client.id, 'published-silent'); }
  if (mode === 'email') {
    const key = str(f, 'key', 120);
    if (!isIdempotencyKey(key)) go(client.id, 'failed');
    const [draftId] = await saveDrafts(s.uid, client.id, rows, randomUUID());
    const r = await sendChecklist({
      staffUid: s.uid, clientId: client.id, key, draftIds: [draftId], requestIds: [],
      subject: `Document requested: ${rows[0].title}`,
      intro: "We've added a new request to your secure client portal.",
      closing: 'Please sign in and upload it when convenient. It works from your phone too.',
      link: `${await requestBase()}/portal`, kind: 'SINGLE',
    });
    if (r.result === 'duplicate') { await deleteDrafts(s.uid, client.id, [draftId]); go(client.id, 'already-sent'); }
    go(client.id, r.result === 'sent' ? 'requested' : r.result === 'failed' ? 'email-failed' : r.result === 'no-recipient' ? 'no-recipient' : 'failed');
  }
  go(client.id, 'failed');
}

/* ── Drafts ──────────────────────────────────────────────────────────────────────────── */

export async function updateDraftAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const p = parseBatch(JSON.stringify([{ title: str(f, 'title', 200), instructions: str(f, 'description', 2000), deadline: str(f, 'deadline', 10) }]));
  if (!p.ok) go(client.id, 'missing');
  const ok = p.ok && await updateDraft(s.uid, client.id, str(f, 'draftId', 64), p.rows[0]);
  go(client.id, ok ? 'saved' : 'failed', '#drafts');
}

export async function deleteDraftAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const n = await deleteDrafts(s.uid, client.id, [str(f, 'draftId', 64)]);
  go(client.id, n ? 'draft-deleted' : 'failed', '#drafts');
}

export async function publishDraftsSilentlyAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const chosen = ids(f, 'draftId');
  if (!chosen.length) go(client.id, 'nothing-selected', '#drafts');
  const made = await publishDraftsSilently(s.uid, client.id, chosen);
  go(client.id, made ? 'published-silent' : 'failed');
}

/* ── Many requests at once ───────────────────────────────────────────────────────────── */

export async function batchAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const mode = str(f, 'mode', 10);
  const commonDue = str(f, 'commonDue', 10);
  const p = parseBatch(String(f.get('payload') ?? '').slice(0, 600_000), commonDue || undefined);
  if (!p.ok) redirect(`/portal/admin/clients/${client.id}/requests/new?error=${encodeURIComponent(p.error)}`);
  const rows = p.ok ? p.rows : [];
  const batchId = randomUUID();
  if (mode === 'draft') { await saveDrafts(s.uid, client.id, rows, batchId); go(client.id, 'drafts-saved', '#drafts'); }
  if (mode === 'silent') { await publishRowsSilently(s.uid, client.id, rows, batchId); go(client.id, 'published-silent'); }
  if (mode === 'email') {
    // Saved as drafts first; nothing is visible or emailed until staff confirm on the preview screen.
    await saveDrafts(s.uid, client.id, rows, batchId);
    redirect(`/portal/admin/clients/${client.id}/requests/checklist?batch=${batchId}`);
  }
  go(client.id, 'batch-invalid');
}

/* ── One consolidated checklist email ────────────────────────────────────────────────── */

export type PreviewState = { html: string | null; count: number; error: string | null };

/** Builds the exact email for the preview pane. Sends nothing and changes nothing. */
export async function previewChecklistAction(_prev: PreviewState, f: FormData): Promise<PreviewState> {
  await requireRole('STAFF');
  const client = await clientExists(str(f, 'clientId', 64));
  if (!client) return { html: null, count: 0, error: 'Client not found.' };
  const draftIds = ids(f, 'draftId'); const requestIds = ids(f, 'requestId');
  const drafts = draftIds.length ? (await db.select().from(tables.documentRequestDrafts).where(eq(tables.documentRequestDrafts.clientId, client.id))).filter(d => draftIds.includes(d.id)) : [];
  const live = requestIds.length ? (await outstandingRequests(client.id)).filter(r => requestIds.includes(r.id)) : [];
  const items = [...drafts.map(d => ({ title: d.title, deadline: d.deadline })), ...live.map(r => ({ title: r.title, deadline: r.deadline }))];
  if (!items.length) return { html: null, count: 0, error: 'Select at least one request.' };
  const [u] = await db.select({ firstName: tables.users.firstName }).from(tables.users).where(eq(tables.users.id, client.userId)).limit(1);
  const common = commonDueDate(items);
  const html = checklistEmailHtml({
    firstName: u?.firstName ?? client.displayName.split(' ')[0], intro: str(f, 'intro', 3000), closing: str(f, 'closing', 3000),
    link: `${await requestBase()}/portal`, items: items.map(i => ({ title: i.title, due: i.deadline ? longDate(i.deadline) : null })),
    commonDue: common ? longDate(common) : null,
  });
  return { html, count: items.length, error: null };
}

export async function sendChecklistAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const draftIds = ids(f, 'draftId'); const requestIds = ids(f, 'requestId');
  if (!draftIds.length && !requestIds.length) redirect(`/portal/admin/clients/${client.id}/requests/checklist?error=nothing`);
  const fallback = defaultChecklistText(null);
  const r = await sendChecklist({
    staffUid: s.uid, clientId: client.id, key: str(f, 'key', 120), draftIds, requestIds,
    subject: str(f, 'subject', 200) || fallback.subject, intro: str(f, 'intro', 3000) || fallback.intro, closing: str(f, 'closing', 3000) || fallback.closing,
    link: `${await requestBase()}/portal`, kind: 'CHECKLIST',
  });
  const flag = { sent: 'checklist-sent', failed: 'checklist-failed', duplicate: 'already-sent', invalid: 'failed', 'no-recipient': 'no-recipient', nothing: 'nothing-selected' }[r.result];
  go(client.id, flag, r.result === 'failed' ? '#notifications' : '');
}

export async function retryNotificationAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const r = await retryNotification(s.uid, client.id, str(f, 'notificationId', 64));
  go(client.id, r === 'sent' ? 'retried' : r === 'failed' ? 'email-failed' : 'not-retryable', '#notifications');
}

/** One reminder email covering the chosen outstanding requests (or all of them). Outstanding items only. */
export async function remindOutstandingAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const which = str(f, 'requestId', 64);
  const open = await outstandingRequests(client.id);
  const chosen = which === 'all' ? open : open.filter(r => r.id === which);
  if (!chosen.length) go(client.id, 'nothing');
  const r = await sendChecklist({
    staffUid: s.uid, clientId: client.id, key: str(f, 'key', 120), draftIds: [], requestIds: chosen.map(c => c.id),
    subject: chosen.length === 1 ? `Reminder: ${chosen[0].title}` : `Reminder: ${chosen.length} documents still needed`,
    intro: 'This is a friendly reminder that we are still waiting for the documents below.',
    closing: 'You can upload each one in your secure client portal. If anything is unavailable, please let us know in the portal.',
    link: `${await requestBase()}/portal`, kind: 'REMINDER',
  });
  if (r.result === 'sent') for (const c of chosen) await audit(s.uid, 'REQUEST_REMINDER_SENT', { targetType: 'request', targetId: c.id, meta: { clientId: client.id, sent: true } });
  go(client.id, r.result === 'sent' ? 'reminded' : r.result === 'duplicate' ? 'already-sent' : r.result === 'failed' ? 'email-failed' : 'failed');
}

/* ── Status, feedback and reminder settings ──────────────────────────────────────────── */

export async function reviewRequestAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const ok = await setRequestStatus(s.uid, client.id, str(f, 'requestId', 64), str(f, 'status', 20), 'checklist-review', str(f, 'feedback', 1000));
  go(client.id, ok ? 'saved' : 'failed', `#r-${str(f, 'requestId', 64)}`);
}

export async function setDeadlineAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const requestId = str(f, 'requestId', 64);
  const raw = str(f, 'deadline', 10);
  const deadline = raw ? parseDay(raw) : null;
  if (raw && !deadline) go(client.id, 'failed');
  const updated = await db.update(tables.documentRequests).set({ deadline, updatedAt: new Date() })
    .where(and(eq(tables.documentRequests.id, requestId), eq(tables.documentRequests.clientId, client.id))).returning({ id: tables.documentRequests.id });
  if (updated.length) await audit(s.uid, 'REQUEST_DEADLINE_SET', { targetType: 'request', targetId: requestId, meta: { clientId: client.id, deadline: raw || null } });
  go(client.id, updated.length ? 'saved' : 'failed', `#r-${requestId}`);
}

export async function reminderSettingsAction(f: FormData) {
  const { s, client } = await staffClient(f);
  const offsets = f.getAll('offset').map(v => Number(v)).filter(n => Number.isInteger(n));
  await setReminderSettings(s.uid, client.id, f.get('enabled') === 'on', offsets);
  go(client.id, 'reminders-saved', '#reminders');
}

