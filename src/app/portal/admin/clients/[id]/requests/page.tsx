import Link from 'next/link';
import { notFound } from 'next/navigation';
import { randomUUID } from 'node:crypto';
import { requireStaffPage } from '@/lib/portal/staff-guard';
import { clientExists } from '@/lib/portal/client-overview';
import { listMembers } from '@/lib/portal/members';
import { canRemoveRequest, requestItemsForClient } from '@/lib/portal/request-view';
import { getReminderSettings, listDrafts, listNotifications, remindersSwitchedOnFirmWide } from '@/lib/portal/request-checklist-store';
import { DONE, OUTSTANDING, REMINDER_OFFSETS, REMINDER_OFFSET_LABEL, WITH_TEAM, progress } from '@/lib/portal/request-checklist';
import RequestCard, { type RequestItem } from '@/components/portal/classic/RequestCard';
import SubmitButton from '@/components/portal/SubmitButton';
import { EmptyNote, Pill, REQUEST_STATUS, REQUEST_STATUS_ORDER, btn, dateTime, shortDate } from '@/components/portal/classic/ui';
import { Ctx, Flash, SectionHead, SubHead } from '@/components/portal/classic/sections';
import { removeRequestAction } from '../actions';
import {
  createSingleRequestAction, deleteDraftAction, publishDraftsSilentlyAction, reminderSettingsAction, remindOutstandingAction,
  retryNotificationAction, reviewRequestAction, setDeadlineAction, updateDraftAction,
} from '../checklist-actions';

export const dynamic = 'force-dynamic';

const KIND_LABEL: Record<string, string> = { CHECKLIST: 'Checklist', SINGLE: 'Single request', REMINDER: 'Reminder', AUTO_REMINDER: 'Automatic reminder' };

export default async function RequestsSection({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ done?: string }> }) {
  await requireStaffPage();
  const { id } = await params;
  const { done } = await searchParams;
  const client = await clientExists(id);
  if (!client) notFound();
  const items = await requestItemsForClient(id);
  const drafts = await listDrafts(id);
  const notifications = await listNotifications(id);
  const reminderSettings = await getReminderSettings(id);
  const firmWide = remindersSwitchedOnFirmWide();
  const members = (await listMembers(id)).filter(m => m.status === 'ACTIVE');
  const now = new Date();
  const archived = !!client.archivedAt;

  /** Who should provide it: a person named at the start of the title ("Adam: P60"), otherwise anyone on the account. */
  const provider = (title: string) => {
    const m = members.find(p => { const first = p.fullName.split(' ')[0]; return first && new RegExp(`^${first.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*(:|’s|'s)`, 'i').test(title); });
    return m ? m.fullName : members.length > 1 ? 'Anyone on the account' : (members[0]?.fullName ?? client.displayName);
  };

  const inGroup = (g: string[]) => items.filter(i => g.includes(i.status));
  const outstanding = inGroup(OUTSTANDING); const received = inGroup(WITH_TEAM); const finished = inGroup(DONE);
  // The client's standing "Other documents" request is always open, so it is not a checklist requirement.
  const prog = progress(items.filter(i => !i.general).map(i => i.status));
  const fileHref = (fid: string) => `/api/portal/documents/${fid}/file?client=${id}`;

  const review = (i: RequestItem) => (
    <form action={reviewRequestAction} className="w-full space-y-2">
      <Ctx clientId={id} section="requests" />
      <input type="hidden" name="requestId" value={i.id} />
      <div className="flex flex-wrap items-center gap-2">
        <label className="sr-only" htmlFor={`st-${i.id}`}>Status</label>
        <select id={`st-${i.id}`} name="status" defaultValue={i.status} className="rounded-md border border-mist bg-white px-2.5 py-1.5 text-xs text-ink">
          {REQUEST_STATUS_ORDER.map(st => <option key={st} value={st}>{REQUEST_STATUS[st].staff}</option>)}
        </select>
        <SubmitButton className={btn.small}>Save</SubmitButton>
      </div>
      <label className="sr-only" htmlFor={`fb-${i.id}`}>Feedback shown to the client</label>
      <textarea id={`fb-${i.id}`} name="feedback" rows={2} maxLength={1000} defaultValue={i.staffFeedback ?? ''}
        placeholder="Feedback shown to the client, e.g. page 2 of the statement is missing (optional)" className="w-full rounded-md border border-mist bg-white px-2.5 py-1.5 text-xs text-ink" />
    </form>
  );
  const meta = (i: RequestItem) => {
    const overdue = i.deadline && i.deadline < now && OUTSTANDING.includes(i.status);
    return (
      <p className="w-full text-xs text-muted">
        From <span className="font-semibold text-ink">{provider(i.title)}</span>
        {i.deadline ? <> · due <span className={overdue ? 'font-semibold text-crimson' : 'font-semibold text-ink'}>{shortDate(i.deadline)}{overdue ? ' (past due)' : ''}</span></> : ' · no due date'}
        {i.lastNotifiedAt ? ` · last emailed ${dateTime(i.lastNotifiedAt)}` : ' · not emailed'}
      </p>
    );
  };

  return (
    <div>
      <SectionHead clientId={id} title="Document requests"
        note="Drafts stay private. Published requests appear in the client's portal. Emails are sent only when you choose to send one.">
        {!archived ? (
          <>
            <Link href={`/portal/admin/clients/${id}/requests/new`} className={btn.primary}>Create multiple requests</Link>
            <Link href={`/portal/admin/clients/${id}/requests/checklist`} className={btn.secondary}>Send checklist email</Link>
          </>
        ) : null}
      </SectionHead>
      <Flash done={done} />

      {items.length ? (
        <div className="mt-6 rounded-md border border-mist bg-white px-5 py-4">
          <p className="text-sm text-ink">Document progress: <span className="font-semibold">{prog.completed} of {prog.total}</span> requirements completed</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mist"><div className="h-full rounded-full bg-gold" style={{ width: `${prog.pct}%` }} /></div>
        </div>
      ) : null}

      {!archived ? (
        <form action={createSingleRequestAction} className="mt-6 rounded-md border border-mist bg-white p-4">
          <Ctx clientId={id} section="requests" />
          <input type="hidden" name="key" value={randomUUID()} />
          <p className="text-sm font-semibold text-navy-ink">Add one request</p>
          <div className="mt-3 grid gap-2 md:grid-cols-[1.2fr_1.5fr_auto]">
            <label className="sr-only" htmlFor="req-title">Document needed</label>
            <input id="req-title" name="title" required maxLength={200} placeholder="Document needed, e.g. 2025 UK P60" className={btn.field} />
            <label className="sr-only" htmlFor="req-desc">Instructions</label>
            <input id="req-desc" name="description" maxLength={2000} placeholder="Instructions for the client (optional)" className={btn.field} />
            <label className="flex items-center gap-2 text-xs text-muted"><span className="whitespace-nowrap">Due</span>
              <input name="deadline" type="date" className="rounded-md border border-mist bg-white px-2.5 py-2 text-sm text-ink" /></label>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <SubmitButton name="mode" value="draft" className={btn.secondary}>Save as draft</SubmitButton>
            <SubmitButton name="mode" value="silent" className={btn.secondary}>Create without email</SubmitButton>
            <SubmitButton name="mode" value="email" confirm="Publish this request and email the client now?" className={btn.primary}>Request and email client</SubmitButton>
          </div>
          <p className="mt-2 text-xs text-muted">Save as draft: private to staff. Create without email: visible in the portal, no email. Request and email client: visible and the client is emailed.</p>
        </form>
      ) : null}

      <div id="drafts" className="scroll-mt-24">
        <SubHead title="Drafts" count={drafts.length}>
          {!archived && drafts.length ? (
            <div className="flex flex-wrap gap-2">
              <form action={publishDraftsSilentlyAction}>
                <Ctx clientId={id} section="requests" />
                {drafts.map(d => <input key={d.id} type="hidden" name="draftId" value={d.id} />)}
                <SubmitButton confirm={`Publish all ${drafts.length} drafts to the client's portal without email?`} className={btn.small}>Publish all without email</SubmitButton>
              </form>
              <Link href={`/portal/admin/clients/${id}/requests/checklist`} className={btn.small}>Publish with one checklist email…</Link>
            </div>
          ) : null}
        </SubHead>
        <p className="mt-1 text-xs text-muted">Only staff can see drafts. The client is not told about them.</p>
        <div className="mt-3 space-y-2">
          {drafts.length === 0 ? <EmptyNote>No drafts.</EmptyNote> : drafts.map((d, n) => (
            <details key={d.id} className="group rounded-md border border-dashed border-navy/25 bg-porcelain/50">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 px-4 py-3 marker:hidden">
                <span className="min-w-0 text-sm"><span className="mr-2 text-xs text-muted">{n + 1}.</span><span className="font-semibold text-navy-ink">{d.title}</span>
                  <span className="ml-2 text-xs text-muted">{d.deadline ? `due ${shortDate(d.deadline)}` : 'no due date'}</span></span>
                <Pill tone="muted">Draft</Pill>
              </summary>
              {!archived ? (
                <div className="border-t border-mist px-4 py-3">
                  <form action={updateDraftAction} className="grid gap-2 md:grid-cols-[1fr_auto]">
                    <Ctx clientId={id} section="requests" /><input type="hidden" name="draftId" value={d.id} />
                    <input name="title" required maxLength={200} defaultValue={d.title} aria-label="Title" className={btn.field} />
                    <input name="deadline" type="date" aria-label="Due date" defaultValue={d.deadline ? d.deadline.toISOString().slice(0, 10) : ''} className="rounded-md border border-mist bg-white px-2.5 py-2 text-sm text-ink" />
                    <textarea name="description" rows={2} maxLength={2000} defaultValue={d.instructions ?? ''} aria-label="Instructions" className={`${btn.field} md:col-span-2`} />
                    <div className="flex flex-wrap gap-2 md:col-span-2"><SubmitButton className={btn.small}>Save draft</SubmitButton></div>
                  </form>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <form action={publishDraftsSilentlyAction}><Ctx clientId={id} section="requests" /><input type="hidden" name="draftId" value={d.id} />
                      <SubmitButton className={btn.small}>Publish without email</SubmitButton></form>
                    <form action={deleteDraftAction}><Ctx clientId={id} section="requests" /><input type="hidden" name="draftId" value={d.id} />
                      <SubmitButton confirm="Delete this draft? The client never saw it." className={`${btn.small} text-crimson`}>Delete draft</SubmitButton></form>
                  </div>
                </div>
              ) : null}
            </details>
          ))}
        </div>
      </div>

      <SubHead title="Outstanding" count={outstanding.length}>
        {!archived && outstanding.length ? (
          <form action={remindOutstandingAction}>
            <Ctx clientId={id} section="requests" /><input type="hidden" name="requestId" value="all" /><input type="hidden" name="key" value={randomUUID()} />
            <SubmitButton confirm={`Send ONE reminder email listing the ${outstanding.length} outstanding item(s)?`} className={btn.small}>Remind about all outstanding ({outstanding.length})</SubmitButton>
          </form>
        ) : null}
      </SubHead>
      <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
        {outstanding.length === 0 ? <EmptyNote>No outstanding document requests.</EmptyNote> : outstanding.map(i => (
          <div key={i.id} id={`r-${i.id}`} className="scroll-mt-24">
            <RequestCard item={i} audience="staff" fileHref={fileHref} actions={<>
              {meta(i)}
              {!archived ? (
                <form action={remindOutstandingAction}>
                  <Ctx clientId={id} section="requests" /><input type="hidden" name="requestId" value={i.id} /><input type="hidden" name="key" value={randomUUID()} />
                  <SubmitButton confirm="Email the client a reminder for this item?" className={btn.small}>Send reminder</SubmitButton>
                </form>
              ) : null}
              {!archived ? (
                <form action={setDeadlineAction} className="flex items-center gap-1.5">
                  <Ctx clientId={id} section="requests" /><input type="hidden" name="requestId" value={i.id} />
                  <label className="sr-only" htmlFor={`dl-${i.id}`}>Due date</label>
                  <input id={`dl-${i.id}`} name="deadline" type="date" defaultValue={i.deadline ? i.deadline.toISOString().slice(0, 10) : ''} className="rounded-md border border-mist bg-white px-2 py-1 text-xs text-ink" />
                  <SubmitButton className={btn.small}>Set due date</SubmitButton>
                </form>
              ) : null}
              {review(i)}
              {!archived && canRemoveRequest(i) ? (
                <details className="w-full">
                  <summary className="cursor-pointer text-xs text-muted underline decoration-dotted underline-offset-2">Remove this request</summary>
                  <form action={removeRequestAction} className="mt-2 flex flex-wrap items-center gap-1.5">
                    <Ctx clientId={id} section="requests" /><input type="hidden" name="requestId" value={i.id} />
                    <label className="sr-only" htmlFor={`rm-${i.id}`}>Reason</label>
                    <input id={`rm-${i.id}`} name="reason" maxLength={200} placeholder="Reason, e.g. duplicate of another request" className="min-w-0 flex-1 rounded-md border border-mist bg-white px-2 py-1 text-xs text-ink" />
                    <SubmitButton className={btn.small}>Yes, remove it</SubmitButton>
                  </form>
                  <p className="mt-1 text-xs text-muted">For a request made by mistake or twice. Nothing has been uploaded to it. The client is not emailed, and the removal stays in Notes &amp; activity.</p>
                </details>
              ) : null}
            </>} />
          </div>
        ))}
      </div>

      <SubHead title="Submitted, to check" count={received.length} />
      <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
        {received.length === 0 ? <EmptyNote>No uploads waiting to be checked.</EmptyNote> : received.map(i => (
          <div key={i.id} id={`r-${i.id}`} className="scroll-mt-24">
            <RequestCard item={i} audience="staff" fileHref={fileHref} actions={<>{meta(i)}{review(i)}</>} />
          </div>
        ))}
      </div>

      <details className="group mt-10" open={finished.length > 0 && outstanding.length + received.length === 0}>
        <summary className="cursor-pointer list-none text-sm font-semibold text-navy-ink marker:hidden">
          <span className="mr-1 inline-block transition-transform group-open:rotate-90">›</span> Accepted or not applicable <span className="font-normal text-muted">({finished.length})</span>
        </summary>
        <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
          {finished.length === 0 ? <EmptyNote>Nothing accepted yet.</EmptyNote> : finished.map(i => (
            <div key={i.id} id={`r-${i.id}`} className="scroll-mt-24"><RequestCard item={i} audience="staff" fileHref={fileHref} collapsedAfter={3} actions={review(i)} /></div>
          ))}
        </div>
      </details>

      <div id="notifications" className="scroll-mt-24">
        <SubHead title="Notification history" count={notifications.length} />
        <p className="mt-1 text-xs text-muted">Every email about document requests to this client. Delivery shows whether our email service accepted the message.</p>
        {notifications.length === 0 ? <div className="mt-3"><EmptyNote>No emails sent yet.</EmptyNote></div> : (
          <div className="mt-3 overflow-x-auto rounded-md border border-mist bg-white">
            <table className="w-full min-w-[40rem] text-left text-xs">
              <thead className="border-b border-mist bg-porcelain/60 text-muted">
                <tr><th className="px-3 py-2 font-semibold">When</th><th className="px-3 py-2 font-semibold">Type</th><th className="px-3 py-2 font-semibold">Subject</th><th className="px-3 py-2 font-semibold">Items</th><th className="px-3 py-2 font-semibold">To</th><th className="px-3 py-2 font-semibold">Delivery</th></tr>
              </thead>
              <tbody className="divide-y divide-mist">
                {notifications.map(n => (
                  <tr key={n.id}>
                    <td className="whitespace-nowrap px-3 py-2 text-ink">{dateTime(n.sentAt ?? n.createdAt)}</td>
                    <td className="px-3 py-2">{KIND_LABEL[n.kind] ?? n.kind}</td>
                    <td className="px-3 py-2 text-ink">{n.subject}</td>
                    <td className="px-3 py-2">{n.requestIds.length}</td>
                    <td className="px-3 py-2">{n.recipient}</td>
                    <td className="px-3 py-2">
                      {n.status === 'SENT' ? <Pill tone="done">Sent{n.attempts > 1 ? ` (attempt ${n.attempts})` : ''}</Pill>
                        : n.status === 'FAILED' ? (
                          <div className="flex flex-wrap items-center gap-2">
                            <Pill tone="danger">Failed</Pill>
                            {!archived ? <form action={retryNotificationAction}><Ctx clientId={id} section="requests" /><input type="hidden" name="notificationId" value={n.id} />
                              <SubmitButton confirm="Retry sending this email?" className={btn.small}>Retry</SubmitButton></form> : null}
                          </div>
                        ) : <Pill tone="waiting">Sending</Pill>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div id="reminders" className="scroll-mt-24">
        <SubHead title="Automatic reminders" />
        <form action={reminderSettingsAction} className="mt-3 rounded-md border border-mist bg-white p-4 text-sm">
          <Ctx clientId={id} section="requests" />
          {!firmWide ? <p className="mb-3 rounded-md bg-porcelain px-3 py-2 text-xs text-muted">Automatic reminders are switched off for the whole firm and will not be sent until their activation is approved. You can still choose this client&apos;s settings now.</p> : null}
          <label className="flex items-center gap-2 font-semibold text-navy-ink"><input type="checkbox" name="enabled" defaultChecked={reminderSettings.enabled} disabled={archived} /> Send automatic reminders to this client</label>
          <div className="mt-3 flex flex-wrap gap-4">
            {REMINDER_OFFSETS.map(o => (
              <label key={o} className="flex items-center gap-2 text-ink"><input type="checkbox" name="offset" value={o} defaultChecked={reminderSettings.offsets.includes(o)} disabled={archived} /> {REMINDER_OFFSET_LABEL[o]}</label>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">Each reminder is one email covering outstanding items only, at most once a day.</p>
          {!archived ? <div className="mt-3"><SubmitButton className={btn.small}>Save reminder settings</SubmitButton></div> : null}
        </form>
      </div>
    </div>
  );
}
