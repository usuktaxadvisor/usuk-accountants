import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireStaffPage } from '@/lib/portal/staff-guard';
import { getTemplate } from '@/lib/portal/request-checklist-store';
import TemplateForm from '@/components/portal/TemplateForm';
import { PageTitle, Pill } from '@/components/portal/classic/ui';

export const dynamic = 'force-dynamic';

export default async function EditTemplatePage({ params, searchParams }: { params: Promise<{ tid: string }>; searchParams: Promise<{ error?: string; done?: string }> }) {
  await requireStaffPage();
  const { tid } = await params;
  const { error, done } = await searchParams;
  const t = await getTemplate(tid);
  if (!t) notFound();
  return (
    <div>
      <Link href="/portal/admin/templates" className="text-xs font-semibold text-muted hover:text-navy-ink">← Checklist templates</Link>
      <div className="mt-2"><PageTitle title={t.name} meta="Changes apply to requests created from now on. Requests already sent to clients are not changed.">{t.archivedAt ? <Pill tone="muted">Archived</Pill> : null}</PageTitle></div>
      {done === 'duplicated' ? <p role="status" className="mt-5 rounded-md border border-[#2F5D46]/25 bg-[#2F5D46]/[0.06] px-4 py-2.5 text-sm text-[#2F5D46]">Copy created. Rename it and tailor the list.</p> : null}
      {error ? <p role="alert" className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">{error === 'name-taken' ? 'A template with that name already exists.' : 'Give the template a name and at least one document.'}</p> : null}
      <TemplateForm template={{ id: t.id, name: t.name, service: t.service, description: t.description, items: t.items }} />
    </div>
  );
}
