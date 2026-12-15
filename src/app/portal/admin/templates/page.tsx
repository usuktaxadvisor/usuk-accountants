import Link from 'next/link';
import { requireStaffPage } from '@/lib/portal/staff-guard';
import { listTemplates } from '@/lib/portal/request-checklist-store';
import SubmitButton from '@/components/portal/SubmitButton';
import { EmptyNote, PageTitle, Pill, btn, shortDate } from '@/components/portal/classic/ui';
import { archiveTemplateAction, duplicateTemplateAction } from './actions';

export const dynamic = 'force-dynamic';

const MSG: Record<string, [string, boolean]> = {
  saved: ['Template saved.', true], archived: ['Template archived. It no longer appears when creating requests.', true],
  restored: ['Template restored.', true], failed: ['That could not be done. Refresh and try again.', false],
};

export default async function TemplatesPage({ searchParams }: { searchParams: Promise<{ done?: string }> }) {
  await requireStaffPage();
  const { done } = await searchParams;
  const all = await listTemplates(true);
  const active = all.filter(t => !t.archivedAt); const archived = all.filter(t => t.archivedAt);
  const m = done ? MSG[done] : null;
  const card = (t: (typeof all)[number]) => (
    <li key={t.id} className="rounded-md border border-mist bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <Link href={`/portal/admin/templates/${t.id}`} className="text-[15px] font-semibold text-navy-ink hover:text-gold-antique">{t.name}</Link>
          <p className="mt-1 text-xs text-muted">{t.items.length} document{t.items.length === 1 ? '' : 's'} · updated {shortDate(t.updatedAt)}{t.description ? ` · ${t.description}` : ''}</p>
        </div>
        {t.archivedAt ? <Pill tone="muted">Archived</Pill> : null}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Link href={`/portal/admin/templates/${t.id}`} className={btn.small}>Edit</Link>
        <form action={duplicateTemplateAction}><input type="hidden" name="templateId" value={t.id} /><SubmitButton className={btn.small}>Duplicate</SubmitButton></form>
        <form action={archiveTemplateAction}><input type="hidden" name="templateId" value={t.id} /><input type="hidden" name="archive" value={t.archivedAt ? 'no' : 'yes'} />
          <SubmitButton className={btn.small}>{t.archivedAt ? 'Restore' : 'Archive'}</SubmitButton></form>
      </div>
    </li>
  );
  return (
    <div>
      <PageTitle title="Checklist templates" meta="Reusable document lists for each kind of engagement. Load one when creating requests, then tailor it for the client and tax years before publishing.">
        <Link href="/portal/admin/templates/new" className={btn.primary}>New template</Link>
      </PageTitle>
      {m ? <p role={m[1] ? 'status' : 'alert'} className={`mt-5 rounded-md border px-4 py-2.5 text-sm ${m[1] ? 'border-[#2F5D46]/25 bg-[#2F5D46]/[0.06] text-[#2F5D46]' : 'border-red-200 bg-red-50 text-red-700'}`}>{m[0]}</p> : null}
      <ul className="mt-8 grid gap-3 md:grid-cols-2">{active.length ? active.map(card) : <EmptyNote>No templates yet.</EmptyNote>}</ul>
      {archived.length ? (
        <details className="mt-10"><summary className="cursor-pointer text-sm font-semibold text-navy-ink">Archived ({archived.length})</summary>
          <ul className="mt-3 grid gap-3 md:grid-cols-2">{archived.map(card)}</ul></details>
      ) : null}
    </div>
  );
}
