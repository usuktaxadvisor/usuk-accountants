import { notFound } from 'next/navigation';
import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { requireStaffPage } from '@/lib/portal/staff-guard';
import { db, tables } from '@/lib/portal/db';
import { clientExists } from '@/lib/portal/client-overview';
import { engagementTitleFor, listDrafts, outstandingRequests } from '@/lib/portal/request-checklist-store';
import { defaultChecklistText, longDate } from '@/lib/portal/request-checklist';
import ChecklistComposer from '@/components/portal/ChecklistComposer';
import { SectionHead } from '@/components/portal/classic/sections';
import { previewChecklistAction, sendChecklistAction } from '../../checklist-actions';

export const dynamic = 'force-dynamic';

export default async function ChecklistEmailPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ batch?: string; error?: string }> }) {
  await requireStaffPage();
  const { id } = await params;
  const { batch, error } = await searchParams;
  const client = await clientExists(id);
  if (!client) notFound();
  const [u] = await db.select({ email: tables.users.email }).from(tables.users).where(eq(tables.users.id, client.userId)).limit(1);
  const drafts = await listDrafts(id);
  const live = await outstandingRequests(id);
  const items = [
    ...drafts.map(d => ({ id: d.id, title: d.title, due: d.deadline ? longDate(d.deadline) : null, kind: 'draft' as const })),
    ...live.map(r => ({ id: r.id, title: r.title, due: r.deadline ? longDate(r.deadline) : null, kind: 'live' as const, status: r.status })),
  ];
  const preselected = drafts.filter(d => (batch ? d.batchId === batch : true)).map(d => d.id);

  return (
    <div>
      <SectionHead clientId={id} title="Send a checklist email"
        note="Pick the requests to include, adjust the wording, preview, then send one email. Nothing is sent or published until you press Publish and send." />
      {error ? <p role="alert" className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">Select at least one request.</p> : null}
      {client.archivedAt ? <p className="mt-6 text-sm text-crimson">This client is archived. Restore the client before sending anything.</p>
        : !u ? <p className="mt-6 text-sm text-crimson">This client has no primary contact email.</p>
        : items.length === 0 ? <p className="mt-6 text-sm text-muted">There are no drafts or outstanding requests to include.</p>
        : <ChecklistComposer clientId={id} recipient={u.email} items={items} preselected={preselected}
            defaults={defaultChecklistText(await engagementTitleFor(id))} sendKey={randomUUID()}
            previewAction={previewChecklistAction} sendAction={sendChecklistAction} />}
    </div>
  );
}
