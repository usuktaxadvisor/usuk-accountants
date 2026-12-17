import { redirect } from 'next/navigation';
import { eq, desc, asc } from 'drizzle-orm';
import { portalSession, signOut } from '@/lib/portal/auth';
import { db, tables } from '@/lib/portal/db';
import UploadButton from '@/components/portal/UploadButton';
import DeliveryResponseForm from '@/components/portal/DeliveryResponseForm';
import { deliveryStatusLabel, isRecordsOnly, canClientAccess, canClientRespond, listDeliveriesForClient, listResponsesForClient } from '@/lib/portal/deliveries';
import { listRequestsForClient } from '@/lib/portal/esign-store';
import { canClientApprove } from '@/lib/portal/members';
import { SIG_ACTION_LABEL, SIG_STATUS_LABEL, isOpen, signerIsComplete, signerMayAct, type SigAction } from '@/lib/portal/esign';
import RequestCard from '@/components/portal/classic/RequestCard';
import { EmptyNote, Pill, SectionTitle, btn, fileSize, shortDate } from '@/components/portal/classic/ui';
import { nestFiles } from '@/lib/portal/request-view';
import { GENERAL_REQUEST_KEY } from '@/lib/portal/general-upload';
import { DONE, OUTSTANDING, WITH_TEAM, progress } from '@/lib/portal/request-checklist';
import SubmitButton from '@/components/portal/SubmitButton';
import { clientNoteAction } from './request-actions';

export const dynamic = 'force-dynamic';


export default async function Dashboard({ searchParams }: { searchParams: Promise<{ note?: string }> }) {
  const { note } = await searchParams;
  const session = await portalSession();
  if (!session) redirect('/portal/login');
  if (session.role !== 'CLIENT') redirect('/portal/admin');
  if (!session.clientId) redirect('/portal/login');

  const [client] = await db.select({ displayName: tables.clients.displayName })
    .from(tables.clients).where(eq(tables.clients.id, session.clientId)).limit(1);

  const requests = await db.select()
    .from(tables.documentRequests)
    .where(eq(tables.documentRequests.clientId, session.clientId))
    .orderBy(desc(tables.documentRequests.requestedAt), asc(tables.documentRequests.sortOrder));

  const deliveries = (await listDeliveriesForClient(session.clientId)).filter(d => canClientAccess(d.status));
  const awaiting = deliveries.filter(d => canClientRespond(d.status, d.category));
  const responses = await listResponsesForClient(session.clientId);
  const mayApprove = await canClientApprove(session.clientId, session.uid); // view-only contacts see status only
  const myResponse = (deliveryId: string) => responses.find(r => r.deliveryId === deliveryId) ?? null;
  const sigRequests = await listRequestsForClient(session.clientId);
  // All signer rows for this client's requests (same client → same isolation boundary), so a sequential
  // request only shows an action button to the signer whose turn it is.
  const signerRows = await db.select({ requestId: tables.signatureSigners.requestId, userId: tables.signatureSigners.userId, fullName: tables.signatureSigners.fullName, sequence: tables.signatureSigners.sequence, status: tables.signatureSigners.status })
    .from(tables.signatureSigners).where(eq(tables.signatureSigners.clientId, session.clientId));
  const signersOf = (requestId: string) => signerRows.filter(s => s.requestId === requestId);
  const mine = new Set(signerRows.filter(s => s.userId === session.uid).map(s => s.requestId));
  const myTurn = (r: { id: string; signingOrder: string; action: SigAction }) => {
    const me = signersOf(r.id).find(s => s.userId === session.uid);
    return !!me && !signerIsComplete(r.action, me.status) && signerMayAct(r.signingOrder as 'PARALLEL' | 'SEQUENTIAL', r.action, me, signersOf(r.id));
  };
  /** Who a sequential request is waiting on before this user may act (first incomplete earlier signer). */
  const waitingOn = (r: { id: string; action: SigAction }) => {
    const me = signersOf(r.id).find(s => s.userId === session.uid);
    return signersOf(r.id).filter(s => me && s.sequence < me.sequence && !signerIsComplete(r.action, s.status)).sort((a, b) => a.sequence - b.sequence)[0]?.fullName ?? null;
  };
  const sigOpenAll = sigRequests.filter(r => isOpen(r.status) && mine.has(r.id));
  const sigOpen = sigOpenAll.filter(r => myTurn(r));
  const sigWaiting = sigOpenAll.filter(r => !myTurn(r)); // I am a signer, but it is not (yet / any longer) my turn
  const sigOtherOpen = sigRequests.filter(r => isOpen(r.status) && !mine.has(r.id)); // another member's request — visible, not actionable
  const sigDone = sigRequests.filter(r => r.status === 'COMPLETED' && mine.has(r.id));

  const docs = await db.select()
    .from(tables.documents)
    .where(eq(tables.documents.clientId, session.clientId))
    .orderBy(desc(tables.documents.createdAt));

  async function doLogout() {
    'use server';
    await signOut({ redirectTo: '/portal/login' });
  }

  const all = nestFiles(requests, docs);
  // The standing "Other documents" request is always open, so it is shown in its own box and is not part of the checklist.
  const general = all.find(i => i.general) ?? null;
  const items = all.filter(i => !i.general);
  const needed = items.filter(i => OUTSTANDING.includes(i.status));
  const withUs = items.filter(i => WITH_TEAM.includes(i.status));
  const complete = items.filter(i => DONE.includes(i.status));
  const open = needed;
  const prog = progress(items.map(i => i.status));
  const reviewsDue = mayApprove ? awaiting.length : 0;
  const actionCount = open.length + reviewsDue + sigOpen.length;
  const firstName = client ? client.displayName.split(' ')[0] : '';
  const fileHref = (fileId: string) => `/api/portal/documents/${fileId}/file`;

  return (
    <div>
      <div className="portal-rise relative overflow-hidden rounded-card bg-navy-ink px-6 py-7 text-white shadow-e3 sm:px-8 sm:py-8">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-gold-antique via-gold to-gold-antique" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-gold-champagne">Your private client portal</p>
            <h1 className="mt-2 font-brand text-[2rem] font-normal leading-tight sm:text-[2.6rem]">Welcome{firstName ? `, ${firstName}` : ''}</h1>
            <p className="mt-2 max-w-xl text-sm text-softwhite/85">
              {actionCount
                ? [open.length ? `${open.length} document${open.length === 1 ? '' : 's'} to upload` : null, reviewsDue ? `${reviewsDue} document${reviewsDue === 1 ? '' : 's'} to review` : null, sigOpen.length ? `${sigOpen.length} to approve or sign` : null].filter(Boolean).join(' · ') + '.'
                : 'Nothing is waiting on you right now. We will email you when we need anything.'}
            </p>
          </div>
          <form action={doLogout}><button className="inline-flex items-center justify-center rounded-md border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">Log out</button></form>
        </div>
        {items.length ? (
          <div className="relative mt-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm text-softwhite/90">Document progress: <span className="font-brand text-2xl text-white">{prog.completed}</span> of {prog.total} requirements completed</p>
              <p className="text-xs text-softwhite/70">{open.length} still needed · {withUs.length} with our team</p>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={prog.pct} aria-valuemin={0} aria-valuemax={100} aria-label="Document progress">
              <div className="portal-grow h-full rounded-full bg-gradient-to-r from-gold-antique via-gold to-gold-champagne" style={{ width: `${prog.pct}%` }} />
            </div>
          </div>
        ) : null}
      </div>

      {note ? (
        <p role={note === 'saved' ? 'status' : 'alert'} className={`mt-6 rounded-md border px-4 py-2.5 text-sm ${note === 'saved' ? 'border-[#2F5D46]/25 bg-[#2F5D46]/[0.06] text-[#2F5D46]' : 'border-red-200 bg-red-50 text-red-700'}`}>
          {note === 'saved' ? 'Thank you. Your note has been sent to our team, who will review it and let you know if anything else is needed.' : 'Your note could not be saved. Please try again.'}
        </p>
      ) : null}

      {sigOpen.length || sigWaiting.length || sigOtherOpen.length ? (
        <section className="portal-rise mt-12" style={{ '--d': '120ms' } as React.CSSProperties}>
          <SectionTitle title="To approve or sign" count={sigOpen.length} note="Please read each document carefully before you approve or sign it." />
          <div className="mt-4 space-y-3">
            {sigOpen.map(r => (
              <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-gold/50 bg-white px-5 py-4">
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold text-navy-ink">{r.title}</p>
                  <p className="mt-1 text-xs text-muted">Sent {shortDate(r.sentAt)}{r.dueAt ? <> · please complete by <span className="font-semibold text-ink">{shortDate(r.dueAt)}</span></> : null}</p>
                </div>
                <a href={`/portal/sign/${r.id}`} className={btn.primary}>{SIG_ACTION_LABEL[r.action]}</a>
              </div>
            ))}
            {sigWaiting.map(r => {
              const who = waitingOn(r);
              const done = signersOf(r.id).find(s => s.userId === session.uid && signerIsComplete(r.action, s.status));
              return (
                <div key={r.id} className="rounded-md border border-mist bg-white px-5 py-4 text-sm">
                  <p className="font-semibold text-navy-ink">{r.title}</p>
                  <p className="mt-1 text-xs text-muted">{done ? 'You have completed your part. Waiting for the other signer.' : who ? `Waiting for ${who} to complete their part first. We will email you when it is your turn.` : 'Not yet your turn.'}</p>
                </div>
              );
            })}
            {sigOtherOpen.map(r => (
              <div key={r.id} className="rounded-md border border-mist bg-white px-5 py-4 text-sm">
                <p className="font-semibold text-navy-ink">{r.title}</p>
                <p className="mt-1 text-xs text-muted">Being handled by another person on your account · {SIG_STATUS_LABEL[r.status]}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {deliveries.length ? (
        <section className="portal-rise mt-12" style={{ '--d': '180ms' } as React.CSSProperties}>
          <SectionTitle title="Prepared for you" count={deliveries.length} note="Documents our team has prepared. Open each one, then let us know it looks right or what should change. Anything marked For your records needs no reply." />
          <div className="mt-4 space-y-3">
            {deliveries.map(d => {
              const resp = myResponse(d.id);
              const due = canClientRespond(d.status, d.category);
              return (
                <div key={d.id} className={`rounded-md border bg-white px-5 py-4 ${due && mayApprove ? 'border-gold/50' : 'border-mist'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-navy-ink">{d.title}</p>
                      <p className="mt-1 text-xs text-muted">{shortDate(d.sentAt)}{d.category ? ` · ${d.category}` : ''} · {fileSize(d.sizeBytes)}</p>
                      {d.note ? <p className="mt-2 text-sm leading-relaxed text-ink">{d.note}</p> : null}
                    </div>
                    <Pill tone={due ? 'action' : d.status === 'APPROVED' ? 'done' : 'neutral'}>{deliveryStatusLabel(d.status, d.category)}</Pill>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href={`/api/portal/deliveries/${d.id}/file`} target="_blank" rel="noopener" className={btn.primary}>View document</a>
                    <a href={`/api/portal/deliveries/${d.id}/file?download=1`} className={btn.secondary}>Download</a>
                  </div>
                  {isRecordsOnly(d.category) ? <p className="mt-3 text-xs text-muted">For your records. There is nothing to approve.</p> : due ? (mayApprove ? <DeliveryResponseForm deliveryId={d.id} /> : <p className="mt-3 text-xs text-muted">Awaiting the account holder&apos;s response. Your access is view only.</p>) : resp ? (
                    <p className="mt-3 text-xs text-muted">{resp.respondedById === session.uid ? 'You' : 'Another person on your account'} {resp.decision === 'APPROVED' ? 'approved this' : 'requested changes'} on {shortDate(resp.createdAt)}.{resp.comment ? ` “${resp.comment}”` : ''}</p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className="portal-rise mt-12" style={{ '--d': '240ms' } as React.CSSProperties}>
        <SectionTitle title="Documents we need from you" count={needed.length}
          note={needed.length ? 'Upload each item against its request. You can select several files at once.' : undefined} />
        <div className="mt-4 grid items-start gap-3 lg:grid-cols-2">
          {needed.length === 0 ? <EmptyNote>{items.length ? 'Thank you. We have everything we asked for so far. If you have something else to send, use the box below.' : 'No document requests yet. When our team needs something from you, it will appear here. You can still send us a document using the box below.'}</EmptyNote> : needed.map(i => (
            <div key={i.id} id={`r-${i.id}`} className="scroll-mt-24">
              <RequestCard item={i} audience="client" fileHref={fileHref}
                actions={<>
                  <div className="flex w-full flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-muted">{i.status === 'UNDER_REVIEW' ? 'We need a little more for this item. Please see the note above and add anything extra here.' : i.status === 'PARTIAL' ? 'We have part of this. Please add the rest here.' : 'PDF, photos, Word or Excel, up to 25 MB each. You can select several files at once.'}</span>
                    <UploadButton requestId={i.id} />
                  </div>
                  <details className="w-full">
                    <summary className="cursor-pointer text-xs font-semibold text-navy-ink underline decoration-dotted underline-offset-2">{i.clientNote ? 'Update your note about this document' : 'Can’t provide this document?'}</summary>
                    <form action={clientNoteAction} className="mt-2 space-y-2">
                      <input type="hidden" name="requestId" value={i.id} />
                      <label className="sr-only" htmlFor={`cn-${i.id}`}>Why is this document unavailable?</label>
                      <textarea id={`cn-${i.id}`} name="note" required maxLength={1000} rows={2} defaultValue={i.clientNote ?? ''}
                        placeholder="Tell us why it is unavailable, e.g. I never had an account with this bank. Our team will review your note."
                        className="w-full rounded-md border border-mist bg-white px-3 py-2 text-sm text-ink" />
                      <SubmitButton className={btn.small} pendingText="Sending…">Send note to our team</SubmitButton>
                    </form>
                  </details>
                </>} />
            </div>
          ))}
        </div>
      </section>

      <section className="portal-rise mt-12" style={{ '--d': '270ms' } as React.CSSProperties} id="other-documents">
        <SectionTitle title="Anything else to send us?" note="Use this for any document that is not on your list, or for something we asked for by email. It is always open." />
        <div className="mt-4 rounded-md border border-mist bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <p className="min-w-0 flex-1 text-xs text-muted">PDF, photos, Word or Excel, up to 25 MB each. You can select several files at once. Please give each file a clear name, so we know what it is.</p>
            <UploadButton requestId={GENERAL_REQUEST_KEY} />
          </div>
          {general?.staffFeedback ? (
            <div className="mx-5 mb-3 rounded-md border-l-2 border-gold bg-gold-tint/60 px-3 py-2 text-sm leading-relaxed text-ink">
              <span className="block text-[11px] font-semibold text-gold-antique">Note from our team</span>
              {general.staffFeedback}
            </div>
          ) : null}
          {general && general.files.length ? (
            <details className="group border-t border-mist px-5" open={general.files.length <= 5}>
              <summary className="cursor-pointer list-none py-2.5 text-xs font-semibold text-navy-ink marker:hidden hover:text-gold-antique">
                You have sent {general.files.length} other document{general.files.length === 1 ? '' : 's'}
                <span className="ml-1 font-normal text-muted">· {general.status === 'UPLOADED' ? 'with our team to check' : general.status === 'UNDER_REVIEW' || general.status === 'PARTIAL' ? 'we need a little more, please see the note above' : 'received'}</span>
              </summary>
              <ul className="divide-y divide-mist/70 border-t border-mist/70">
                {[...general.files].reverse().map(f => (
                  <li key={f.id} className="flex items-center justify-between gap-3 py-2">
                    <a href={fileHref(f.id)} target="_blank" rel="noopener" className="min-w-0 truncate text-sm text-navy-ink underline decoration-mist underline-offset-4 hover:decoration-gold">{f.name}</a>
                    <span className="shrink-0 text-[11px] text-muted">{shortDate(f.createdAt)} · {fileSize(f.sizeBytes)}</span>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
        </div>
      </section>

      {withUs.length ? (
        <section className="portal-rise mt-12" style={{ '--d': '300ms' } as React.CSSProperties}>
          <SectionTitle title="With our team" count={withUs.length} note="Received and being checked. You can still add a missing page." />
          <div className="mt-4 grid items-start gap-3 lg:grid-cols-2">
            {withUs.map(i => (
              <RequestCard key={i.id} item={i} audience="client" fileHref={fileHref} collapsedAfter={3}
                actions={i.status === 'UPLOADED' ? <UploadButton requestId={i.id} /> : undefined} />
            ))}
          </div>
        </section>
      ) : null}

      {complete.length || sigDone.length ? (
        <section className="mt-12">
          <details className="group">
            <summary className="cursor-pointer list-none marker:hidden">
              <SectionTitle title="Completed or not needed" count={complete.length + sigDone.length}>
                <span className="text-xs font-semibold text-navy-ink"><span className="group-open:hidden">Show</span><span className="hidden group-open:inline">Hide</span></span>
              </SectionTitle>
            </summary>
            <div className="mt-4 space-y-3">
              {sigDone.map(r => (
                <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-mist bg-white px-5 py-3 text-sm">
                  <p><span className="font-semibold text-navy-ink">{r.title}</span> <span className="text-xs text-muted">· completed {shortDate(r.completedAt)}</span></p>
                  <div className="flex gap-2">
                    {r.sealedDriveFileId ? <a href={`/api/portal/esign/requests/${r.id}/signed?download=1`} className={btn.small}>{r.action === 'APPROVAL' ? 'Approved copy' : 'Signed copy'}</a> : null}
                    <a href={`/api/portal/esign/requests/${r.id}/evidence?format=pdf`} className={btn.small}>{r.action === 'APPROVAL' ? 'Approval record' : 'Signature record'}</a>
                  </div>
                </div>
              ))}
              <div className="grid items-start gap-3 lg:grid-cols-2">
                {complete.map(i => <RequestCard key={i.id} item={i} audience="client" fileHref={fileHref} collapsedAfter={3} />)}
              </div>
            </div>
          </details>
        </section>
      ) : null}
    </div>
  );
}
