'use server';

import { redirect } from 'next/navigation';
import { requireRole } from '@/lib/portal/auth';
import { cleanItems, duplicateTemplate, saveTemplate, setTemplateArchived } from '@/lib/portal/request-checklist-store';

/** Staff management of reusable document checklists. Templates hold wording only, never client data. */
const str = (f: FormData, k: string, max = 2000) => String(f.get(k) ?? '').trim().slice(0, max);
const SERVICES = new Set(['STREAMLINED', 'US_RETURN', 'UK_SA', 'US_UK', 'FBAR', 'FATCA', 'FORM_5471', 'FORM_5472', 'FORM_3520', 'FORM_8621', 'UK_COMPANY', 'CORP_TAX', 'OTHER']);

export async function saveTemplateAction(f: FormData) {
  const s = await requireRole('STAFF');
  let items: unknown = [];
  try { items = JSON.parse(String(f.get('payload') ?? '[]').slice(0, 600_000)); } catch { /* handled below */ }
  const service = str(f, 'service', 40);
  const id = str(f, 'templateId', 64) || undefined;
  const r = await saveTemplate(s.uid, {
    id, name: str(f, 'name', 120), service: SERVICES.has(service) ? service : null, description: str(f, 'description', 500) || null, items: cleanItems(items),
  });
  if (!r.ok) redirect(`/portal/admin/templates/${id ?? 'new'}?error=${r.error}`);
  redirect(`/portal/admin/templates?done=saved`);
}

export async function duplicateTemplateAction(f: FormData) {
  const s = await requireRole('STAFF');
  const id = await duplicateTemplate(s.uid, str(f, 'templateId', 64));
  redirect(id ? `/portal/admin/templates/${id}?done=duplicated` : '/portal/admin/templates?done=failed');
}

export async function archiveTemplateAction(f: FormData) {
  const s = await requireRole('STAFF');
  const ok = await setTemplateArchived(s.uid, str(f, 'templateId', 64), str(f, 'archive', 5) === 'yes');
  redirect(`/portal/admin/templates?done=${ok ? (str(f, 'archive', 5) === 'yes' ? 'archived' : 'restored') : 'failed'}`);
}
