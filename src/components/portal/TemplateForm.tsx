import BatchEditor from './BatchEditor';
import SubmitButton from './SubmitButton';
import { btn } from './classic/ui';
import { saveTemplateAction } from '@/app/portal/admin/templates/actions';

const SERVICES: Array<[string, string]> = [
  ['STREAMLINED', 'IRS Streamlined filing'], ['US_RETURN', 'US individual tax return'], ['UK_SA', 'UK Self Assessment'], ['US_UK', 'Combined US and UK returns'],
  ['FBAR', 'FBAR'], ['FATCA', 'FATCA (Form 8938)'], ['FORM_5471', 'Form 5471'], ['FORM_5472', 'Form 5472'], ['FORM_3520', 'Form 3520'], ['FORM_8621', 'Form 8621'],
  ['UK_COMPANY', 'UK limited company accounts'], ['CORP_TAX', 'Corporation tax'], ['OTHER', 'Other'],
];

/** Create or edit a checklist template: a name, the service it is for, and its list of documents. */
export default function TemplateForm({ template }: { template?: { id: string; name: string; service: string | null; description: string | null; items: Array<{ title: string; instructions: string }> } }) {
  const header = (
    <div className="grid gap-3 rounded-md border border-mist bg-white p-4 md:grid-cols-2">
      {template ? <input type="hidden" name="templateId" value={template.id} /> : null}
      <label className="text-xs font-semibold text-navy-ink">Template name
        <input name="name" required maxLength={120} defaultValue={template?.name ?? ''} className={`${btn.field} mt-1`} /></label>
      <label className="text-xs font-semibold text-navy-ink">Service
        <select name="service" defaultValue={template?.service ?? ''} className={`${btn.field} mt-1`}>
          <option value="">Not set</option>{SERVICES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select></label>
      <label className="text-xs font-semibold text-navy-ink md:col-span-2">Note for staff (optional)
        <input name="description" maxLength={500} defaultValue={template?.description ?? ''} placeholder="e.g. Review and tailor the years before use." className={`${btn.field} mt-1`} /></label>
    </div>
  );
  const footer = <div className="mt-6"><SubmitButton className={btn.primary}>Save template</SubmitButton></div>;
  return <BatchEditor mode="template" templates={[]} action={saveTemplateAction} initialRows={template?.items} header={header} footer={footer} />;
}
