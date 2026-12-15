import Link from 'next/link';
import { requireStaffPage } from '@/lib/portal/staff-guard';
import TemplateForm from '@/components/portal/TemplateForm';
import { PageTitle } from '@/components/portal/classic/ui';

export const dynamic = 'force-dynamic';

export default async function NewTemplatePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireStaffPage();
  const { error } = await searchParams;
  return (
    <div>
      <Link href="/portal/admin/templates" className="text-xs font-semibold text-muted hover:text-navy-ink">← Checklist templates</Link>
      <div className="mt-2"><PageTitle title="New checklist template" meta="Wording only. Never put a client's details or figures in a template." /></div>
      {error ? <p role="alert" className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">{error === 'name-taken' ? 'A template with that name already exists.' : 'Give the template a name and at least one document.'}</p> : null}
      <TemplateForm />
    </div>
  );
}
