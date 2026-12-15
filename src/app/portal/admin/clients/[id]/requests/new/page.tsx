import { notFound } from 'next/navigation';
import { requireStaffPage } from '@/lib/portal/staff-guard';
import { clientExists } from '@/lib/portal/client-overview';
import { listTemplates } from '@/lib/portal/request-checklist-store';
import BatchEditor from '@/components/portal/BatchEditor';
import { SectionHead } from '@/components/portal/classic/sections';
import { batchAction } from '../../checklist-actions';

export const dynamic = 'force-dynamic';

export default async function NewRequestsPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; template?: string }> }) {
  await requireStaffPage();
  const { id } = await params;
  const { error, template } = await searchParams;
  const client = await clientExists(id);
  if (!client) notFound();
  const templates = (await listTemplates()).map(t => ({ id: t.id, name: t.name, items: t.items }));
  return (
    <div>
      <SectionHead clientId={id} title="Create multiple requests"
        note={`For ${client.displayName}. Each document stays a separate request the client uploads against. Nothing is saved until you choose what should happen below.`} />
      {error ? <p role="alert" className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">{error.slice(0, 200)}</p> : null}
      {client.archivedAt ? <p className="mt-6 text-sm text-crimson">This client is archived. Restore the client before adding requests.</p>
        : <BatchEditor clientId={id} templates={templates} action={batchAction} initialTemplateId={template} />}
    </div>
  );
}
