import { and, asc, desc, eq, inArray, isNull, sql } from 'drizzle-orm';
import { db, tables } from './db';
import { audit } from './audit';
import { checklistEmailHtml, sendPortalEmailDetailed } from './email';
import {
  OUTSTANDING, commonDueDate, isIdempotencyKey, isOutstanding, longDate, remindersDue,
  type BatchRow,
} from './request-checklist';
import type { TemplateItem } from './db/schema';

/**
 * Database side of document checklists. Every function takes the client id and re-checks that each draft,
 * request or notification it touches belongs to that client, so a forged id can never reach another client.
 * Batches are written in one transaction: either every request is created or none is.
 */

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
const UUID = /^[0-9a-f-]{36}$/i;
const onlyUuids = (ids: string[]) => [...new Set(ids.filter(id => UUID.test(id)))];

/* ── Drafts ──────────────────────────────────────────────────────────────────────────── */

export async function listDrafts(clientId: string) {
  return db.select().from(tables.documentRequestDrafts)
    .where(eq(tables.documentRequestDrafts.clientId, clientId))
    .orderBy(asc(tables.documentRequestDrafts.createdAt), asc(tables.documentRequestDrafts.sortOrder));
}

export async function saveDrafts(staffUid: string, clientId: string, rows: BatchRow[], batchId: string) {
  const ids = await db.transaction(async tx => {
    const inserted = await tx.insert(tables.documentRequestDrafts).values(rows.map((r, i) => ({
      clientId, batchId, title: r.title, instructions: r.instructions, deadline: r.deadline, sortOrder: i, createdById: staffUid,
    }))).returning({ id: tables.documentRequestDrafts.id });
    await tx.insert(tables.auditLogs).values({ actorUserId: staffUid, action: 'REQUEST_DRAFTS_SAVED', targetType: 'client', targetId: clientId, meta: { count: rows.length, batchId } });
    return inserted.map(x => x.id);
  });
  return ids;
}

export async function updateDraft(staffUid: string, clientId: string, draftId: string, row: BatchRow) {
  if (!UUID.test(draftId)) return false;
  const done = await db.update(tables.documentRequestDrafts)
    .set({ title: row.title, instructions: row.instructions, deadline: row.deadline, updatedAt: new Date() })
    .where(and(eq(tables.documentRequestDrafts.id, draftId), eq(tables.documentRequestDrafts.clientId, clientId)))
    .returning({ id: tables.documentRequestDrafts.id });
  if (done.length) await audit(staffUid, 'REQUEST_DRAFT_UPDATED', { targetType: 'draft', targetId: draftId, meta: { clientId } });
  return done.length === 1;
}

/** Drafts were never shown to the client, so they can be deleted. The title is kept in the audit log. */
export async function deleteDrafts(staffUid: string, clientId: string, draftIds: string[]) {
  const ids = onlyUuids(draftIds);
  if (!ids.length) return 0;
  return db.transaction(async tx => {
    const gone = await tx.delete(tables.documentRequestDrafts)
      .where(and(eq(tables.documentRequestDrafts.clientId, clientId), inArray(tables.documentRequestDrafts.id, ids)))
      .returning({ id: tables.documentRequestDrafts.id, title: tables.documentRequestDrafts.title });
    if (gone.length) await tx.insert(tables.auditLogs).values({ actorUserId: staffUid, action: 'REQUEST_DRAFTS_DELETED', targetType: 'client', targetId: clientId, meta: { titles: gone.map(g => g.title) } });
    return gone.length;
  });
}

/* ── Publishing ──────────────────────────────────────────────────────────────────────── */

/** Turns drafts into live requests inside the caller's transaction. Throws (rolling back) if any id is not this client's draft. */
async function publishDraftsTx(tx: Tx, staffUid: string, clientId: string, draftIds: string[]): Promise<string[]> {
  const ids = onlyUuids(draftIds);
  if (!ids.length) return [];
  const drafts = await tx.select().from(tables.documentRequestDrafts)
    .where(and(eq(tables.documentRequestDrafts.clientId, clientId), inArray(tables.documentRequestDrafts.id, ids)))
    .orderBy(asc(tables.documentRequestDrafts.createdAt), asc(tables.documentRequestDrafts.sortOrder));
  if (drafts.length !== ids.length) throw new Error('DRAFT_MISMATCH');
  const made = await tx.insert(tables.documentRequests).values(drafts.map((d, i) => ({
    clientId, title: d.title, description: d.instructions, deadline: d.deadline, batchId: d.batchId, sortOrder: i,
  }))).returning({ id: tables.documentRequests.id });
  await tx.delete(tables.documentRequestDrafts).where(inArray(tables.documentRequestDrafts.id, drafts.map(d => d.id)));
  await tx.insert(tables.auditLogs).values(made.map(m => ({ actorUserId: staffUid, action: 'REQUEST_CREATED', targetType: 'request', targetId: m.id, meta: { clientId, fromDraft: true, clientEmailed: false } })));
  return made.map(m => m.id);
}

/** Publishes drafts so the client can see them, without any email. */
export async function publishDraftsSilently(staffUid: string, clientId: string, draftIds: string[]) {
  try { return await db.transaction(tx => publishDraftsTx(tx, staffUid, clientId, draftIds)); }
  catch { return null; }
}

/** Creates live requests straight from a batch, without any email. All or nothing. */
export async function publishRowsSilently(staffUid: string, clientId: string, rows: BatchRow[], batchId: string) {
  return db.transaction(async tx => {
    const made = await tx.insert(tables.documentRequests).values(rows.map((r, i) => ({
      clientId, title: r.title, description: r.instructions, deadline: r.deadline, batchId, sortOrder: i,
    }))).returning({ id: tables.documentRequests.id });
    await tx.insert(tables.auditLogs).values(made.map(m => ({ actorUserId: staffUid, action: 'REQUEST_CREATED', targetType: 'request', targetId: m.id, meta: { clientId, batchId, clientEmailed: false } })));
    return made.map(m => m.id);
  });
}

/* ── Emails: one notification row per intended send ──────────────────────────────────── */

async function recipientFor(clientId: string) {
  const [row] = await db.select({ email: tables.users.email, firstName: tables.users.firstName, displayName: tables.clients.displayName })
    .from(tables.clients).innerJoin(tables.users, eq(tables.users.id, tables.clients.userId))
    .where(eq(tables.clients.id, clientId)).limit(1);
  return row ? { email: row.email, firstName: row.firstName ?? row.displayName.split(' ')[0] } : null;
}

async function deliver(notificationId: string, clientId: string, to: string, subject: string, html: string, requestIds: string[]) {
  const r = await sendPortalEmailDetailed(to, subject, html);
  const now = new Date();
  await db.update(tables.requestNotifications)
    .set({ status: r.ok ? 'SENT' : 'FAILED', providerId: r.id, error: r.ok ? null : r.error, sentAt: r.ok ? now : null, updatedAt: now })
    .where(eq(tables.requestNotifications.id, notificationId));
  if (r.ok && requestIds.length) {
    await db.update(tables.documentRequests).set({ lastNotifiedAt: now })
      .where(and(eq(tables.documentRequests.clientId, clientId), inArray(tables.documentRequests.id, requestIds)));
  }
  return r.ok;
}

export type SendOutcome =
  | { result: 'sent' | 'failed'; notificationId: string; count: number; published: number }
  | { result: 'duplicate' | 'invalid' | 'no-recipient' | 'nothing'; count: 0; published: 0; notificationId?: undefined };

export type ChecklistInput = {
  staffUid: string | null; clientId: string; key: string; draftIds: string[]; requestIds: string[];
  subject: string; intro: string; closing: string; link: string; kind?: 'CHECKLIST' | 'SINGLE' | 'REMINDER' | 'AUTO_REMINDER';
};

/**
 * Publishes the chosen drafts and sends ONE email listing every chosen item, however many there are.
 * The notification row (with its unique key) is written in the same transaction as the publishing, before
 * anything is sent, so a double click, a refresh or a retry with the same key can never send a second email.
 */
export async function sendChecklist(input: ChecklistInput): Promise<SendOutcome> {
  const none = (result: 'duplicate' | 'invalid' | 'no-recipient' | 'nothing') => ({ result, count: 0 as const, published: 0 as const });
  if (!isIdempotencyKey(input.key)) return none('invalid');
  const subject = input.subject.trim().slice(0, 200);
  if (!subject) return none('invalid');
  const to = await recipientFor(input.clientId);
  if (!to) return none('no-recipient');
  const wanted = onlyUuids(input.requestIds);
  const kind = input.kind ?? 'CHECKLIST';

  let staged: { notificationId: string; ids: string[]; published: number; html: string } | null;
  try {
    staged = await db.transaction(async tx => {
      const [n] = await tx.insert(tables.requestNotifications).values({
        clientId: input.clientId, kind, idempotencyKey: input.key, subject, recipient: to.email, createdById: input.staffUid,
      }).onConflictDoNothing({ target: tables.requestNotifications.idempotencyKey }).returning({ id: tables.requestNotifications.id });
      if (!n) return null; // this exact send has already happened (or is happening)
      const published = await publishDraftsTx(tx, input.staffUid ?? '', input.clientId, input.draftIds);
      const existing = wanted.length ? await tx.select({ id: tables.documentRequests.id, status: tables.documentRequests.status })
        .from(tables.documentRequests)
        .where(and(eq(tables.documentRequests.clientId, input.clientId), inArray(tables.documentRequests.id, wanted))) : [];
      if (existing.length !== wanted.length) throw new Error('REQUEST_MISMATCH');
      const ids = [...published, ...existing.map(e => e.id)];
      if (!ids.length) throw new Error('NOTHING');
      const items = await tx.select({ id: tables.documentRequests.id, title: tables.documentRequests.title, deadline: tables.documentRequests.deadline, requestedAt: tables.documentRequests.requestedAt, sortOrder: tables.documentRequests.sortOrder })
        .from(tables.documentRequests).where(inArray(tables.documentRequests.id, ids));
      const order = new Map(ids.map((id, i) => [id, i]));
      items.sort((a, b) => (order.get(a.id)! - order.get(b.id)!));
      const common = commonDueDate(items);
      const html = checklistEmailHtml({
        firstName: to.firstName, intro: input.intro.slice(0, 3000), closing: input.closing.slice(0, 3000), link: input.link,
        items: items.map(i => ({ title: i.title, due: i.deadline ? longDate(i.deadline) : null })),
        commonDue: common ? longDate(common) : null, reminder: kind === 'REMINDER' || kind === 'AUTO_REMINDER',
      });
      await tx.update(tables.requestNotifications).set({ requestIds: ids, html }).where(eq(tables.requestNotifications.id, n.id));
      return { notificationId: n.id, ids, published: published.length, html };
    });
  } catch (e) {
    return none(e instanceof Error && e.message === 'NOTHING' ? 'nothing' : 'invalid');
  }
  if (!staged) return none('duplicate');
  const ok = await deliver(staged.notificationId, input.clientId, to.email, subject, staged.html, staged.ids);
  await audit(input.staffUid, ok ? 'CHECKLIST_EMAIL_SENT' : 'CHECKLIST_EMAIL_FAILED', { targetType: 'notification', targetId: staged.notificationId, meta: { clientId: input.clientId, kind, items: staged.ids.length, published: staged.published } });
  return { result: ok ? 'sent' : 'failed', notificationId: staged.notificationId, count: staged.ids.length, published: staged.published };
}

/** Re-sends a FAILED email exactly as it was written. Only one retry can claim it at a time. */
export async function retryNotification(staffUid: string, clientId: string, notificationId: string) {
  if (!UUID.test(notificationId)) return 'not-found' as const;
  const [n] = await db.update(tables.requestNotifications)
    .set({ status: 'SENDING', attempts: sql`${tables.requestNotifications.attempts} + 1`, updatedAt: new Date() })
    .where(and(eq(tables.requestNotifications.id, notificationId), eq(tables.requestNotifications.clientId, clientId), eq(tables.requestNotifications.status, 'FAILED')))
    .returning();
  if (!n || !n.html) return 'not-retryable' as const;
  const to = await recipientFor(clientId);
  if (!to) return 'not-retryable' as const;
  const ok = await deliver(n.id, clientId, to.email, n.subject, n.html, n.requestIds);
  await audit(staffUid, ok ? 'CHECKLIST_EMAIL_RETRIED' : 'CHECKLIST_EMAIL_RETRY_FAILED', { targetType: 'notification', targetId: n.id, meta: { clientId, attempts: n.attempts } });
  return ok ? 'sent' as const : 'failed' as const;
}

export async function listNotifications(clientId: string, limit = 25) {
  return db.select({
    id: tables.requestNotifications.id, kind: tables.requestNotifications.kind, subject: tables.requestNotifications.subject,
    recipient: tables.requestNotifications.recipient, status: tables.requestNotifications.status, attempts: tables.requestNotifications.attempts,
    requestIds: tables.requestNotifications.requestIds, providerId: tables.requestNotifications.providerId, error: tables.requestNotifications.error,
    createdAt: tables.requestNotifications.createdAt, sentAt: tables.requestNotifications.sentAt,
  }).from(tables.requestNotifications).where(eq(tables.requestNotifications.clientId, clientId))
    .orderBy(desc(tables.requestNotifications.createdAt)).limit(limit);
}

/** Outstanding published requests for a client, oldest first. */
export async function outstandingRequests(clientId: string) {
  return db.select({ id: tables.documentRequests.id, title: tables.documentRequests.title, status: tables.documentRequests.status, deadline: tables.documentRequests.deadline })
    .from(tables.documentRequests)
    .where(and(eq(tables.documentRequests.clientId, clientId), inArray(tables.documentRequests.status, OUTSTANDING)))
    .orderBy(asc(tables.documentRequests.requestedAt), asc(tables.documentRequests.sortOrder));
}

/* ── Client side: "I can't provide this" ─────────────────────────────────────────────── */

export async function setClientNote(userId: string, clientId: string, requestId: string, note: string) {
  if (!UUID.test(requestId)) return false;
  const text = note.trim().slice(0, 1000);
  if (!text) return false;
  const [r] = await db.select({ status: tables.documentRequests.status }).from(tables.documentRequests)
    .where(and(eq(tables.documentRequests.id, requestId), eq(tables.documentRequests.clientId, clientId))).limit(1);
  if (!r || !isOutstanding(r.status)) return false;
  await db.update(tables.documentRequests).set({ clientNote: text, clientNoteAt: new Date(), updatedAt: new Date() })
    .where(and(eq(tables.documentRequests.id, requestId), eq(tables.documentRequests.clientId, clientId)));
  await audit(userId, 'REQUEST_CLIENT_NOTE', { targetType: 'request', targetId: requestId, meta: { clientId } });
  return true;
}

/* ── Automatic reminders (off by default) ────────────────────────────────────────────── */

export const remindersSwitchedOnFirmWide = () => process.env.REQUEST_REMINDERS_ENABLED === 'true';

export async function getReminderSettings(clientId: string) {
  const [s] = await db.select().from(tables.clientReminderSettings).where(eq(tables.clientReminderSettings.clientId, clientId)).limit(1);
  return { enabled: !!s?.enabled, offsets: s?.offsets ?? [7, 3, 0, -3] };
}

export async function setReminderSettings(staffUid: string, clientId: string, enabled: boolean, offsets: number[]) {
  const clean = [...new Set(offsets.filter(o => [7, 3, 0, -3].includes(o)))];
  await db.insert(tables.clientReminderSettings).values({ clientId, enabled: enabled ? 1 : 0, offsets: clean, updatedById: staffUid })
    .onConflictDoUpdate({ target: tables.clientReminderSettings.clientId, set: { enabled: enabled ? 1 : 0, offsets: clean, updatedById: staffUid, updatedAt: new Date() } });
  await audit(staffUid, 'REMINDER_SETTINGS_SAVED', { targetType: 'client', targetId: clientId, meta: { enabled, offsets: clean } });
}

/**
 * Daily run. Does nothing unless REQUEST_REMINDERS_ENABLED is 'true'. For each client with reminders
 * switched on, sends one email listing the outstanding items due today at one of the chosen offsets.
 * The key is per client per day, so a second run on the same day sends nothing.
 */
export async function runAutoReminders(today: Date, link: string) {
  if (!remindersSwitchedOnFirmWide()) return { skipped: true as const, sent: 0 };
  const settings = await db.select().from(tables.clientReminderSettings).where(eq(tables.clientReminderSettings.enabled, 1));
  let sent = 0;
  for (const s of settings) {
    const [c] = await db.select({ archivedAt: tables.clients.archivedAt }).from(tables.clients).where(eq(tables.clients.id, s.clientId)).limit(1);
    if (!c || c.archivedAt) continue;
    const due = remindersDue(await outstandingRequests(s.clientId), s.offsets, today);
    if (!due.length) continue;
    const r = await sendChecklist({
      staffUid: null, clientId: s.clientId, key: `auto:${s.clientId}:${today.toISOString().slice(0, 10)}`, draftIds: [], requestIds: due.map(d => d.id),
      subject: due.length === 1 ? `Reminder: ${due[0].title}` : `Reminder: ${due.length} documents still needed`,
      intro: 'This is a friendly reminder that we are still waiting for the documents below.',
      closing: 'You can upload each one in your secure client portal. If anything is unavailable, please let us know in the portal.',
      link, kind: 'AUTO_REMINDER',
    });
    if (r.result === 'sent') sent++;
  }
  return { skipped: false as const, sent };
}

/* ── Templates ───────────────────────────────────────────────────────────────────────── */

export function cleanItems(items: unknown): TemplateItem[] {
  if (!Array.isArray(items)) return [];
  return items.map(i => ({ title: String((i as TemplateItem)?.title ?? '').trim().slice(0, 200), instructions: String((i as TemplateItem)?.instructions ?? '').trim().slice(0, 2000) }))
    .filter(i => i.title).slice(0, 100);
}

export async function listTemplates(includeArchived = false) {
  const rows = await db.select().from(tables.requestTemplates)
    .where(includeArchived ? undefined : isNull(tables.requestTemplates.archivedAt))
    .orderBy(asc(tables.requestTemplates.name));
  return rows;
}

export async function getTemplate(id: string) {
  if (!UUID.test(id)) return null;
  const [t] = await db.select().from(tables.requestTemplates).where(eq(tables.requestTemplates.id, id)).limit(1);
  return t ?? null;
}

export async function saveTemplate(staffUid: string, t: { id?: string; name: string; service: string | null; description: string | null; items: TemplateItem[] }) {
  const name = t.name.trim().slice(0, 120);
  if (!name || !t.items.length) return { ok: false as const, error: 'missing' };
  try {
    if (t.id) {
      if (!UUID.test(t.id)) return { ok: false as const, error: 'not-found' };
      const done = await db.update(tables.requestTemplates).set({ name, service: t.service, description: t.description, items: t.items, updatedAt: new Date() })
        .where(eq(tables.requestTemplates.id, t.id)).returning({ id: tables.requestTemplates.id });
      if (!done.length) return { ok: false as const, error: 'not-found' };
      await audit(staffUid, 'TEMPLATE_UPDATED', { targetType: 'template', targetId: t.id, meta: { name, items: t.items.length } });
      return { ok: true as const, id: t.id };
    }
    const [made] = await db.insert(tables.requestTemplates).values({ name, service: t.service, description: t.description, items: t.items, createdById: staffUid }).returning({ id: tables.requestTemplates.id });
    await audit(staffUid, 'TEMPLATE_CREATED', { targetType: 'template', targetId: made.id, meta: { name, items: t.items.length } });
    return { ok: true as const, id: made.id };
  } catch {
    return { ok: false as const, error: 'name-taken' };
  }
}

export async function duplicateTemplate(staffUid: string, id: string) {
  const t = await getTemplate(id);
  if (!t) return null;
  for (let n = 1; n < 50; n++) {
    const name = `${t.name} (copy${n > 1 ? ` ${n}` : ''})`;
    const r = await saveTemplate(staffUid, { name, service: t.service, description: t.description, items: t.items });
    if (r.ok) return r.id;
  }
  return null;
}

export async function setTemplateArchived(staffUid: string, id: string, archived: boolean) {
  if (!UUID.test(id)) return false;
  const done = await db.update(tables.requestTemplates).set({ archivedAt: archived ? new Date() : null, updatedAt: new Date() })
    .where(eq(tables.requestTemplates.id, id)).returning({ id: tables.requestTemplates.id });
  if (done.length) await audit(staffUid, archived ? 'TEMPLATE_ARCHIVED' : 'TEMPLATE_RESTORED', { targetType: 'template', targetId: id });
  return done.length === 1;
}

/** Title of the client's most recent engagement still in progress, for the default email subject. */
export async function engagementTitleFor(clientId: string) {
  const [e] = await db.select({ title: tables.engagements.title, status: tables.engagements.status })
    .from(tables.engagements).where(eq(tables.engagements.clientId, clientId)).orderBy(desc(tables.engagements.createdAt)).limit(1);
  return e && e.status !== 'COMPLETED' && e.status !== 'FILED' ? e.title : null;
}
