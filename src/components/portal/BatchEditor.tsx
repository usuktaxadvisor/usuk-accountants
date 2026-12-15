'use client';

import { useMemo, useState } from 'react';
import SubmitButton from './SubmitButton';

type Row = { key: string; title: string; instructions: string; deadline: string };
type Template = { id: string; name: string; items: Array<{ title: string; instructions: string }> };

const newKey = () => Math.random().toString(36).slice(2, 10);
const blank = (): Row => ({ key: newKey(), title: '', instructions: '', deadline: '' });
const MAX = 100;
const field = 'w-full rounded-md border border-mist bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-navy-ink';

/**
 * Staff editor for many document requests at once. Rows can be added, removed, duplicated and reordered,
 * loaded from a checklist template, and given one common due date or their own. Nothing is saved until
 * one of the three buttons is pressed, and the email button only leads to a preview: it never sends.
 */
export default function BatchEditor({ clientId, templates, action, initialTemplateId, mode = 'requests', initialRows, header, footer }: {
  clientId?: string; templates: Template[]; action: (f: FormData) => Promise<void>; initialTemplateId?: string;
  mode?: 'requests' | 'template'; initialRows?: Array<{ title: string; instructions: string }>;
  header?: React.ReactNode; footer?: React.ReactNode;
}) {
  const fromTemplate = (id?: string) => templates.find(t => t.id === id)?.items.map(i => ({ ...blank(), title: i.title, instructions: i.instructions }));
  const [rows, setRows] = useState<Row[]>(() =>
    initialRows?.length ? initialRows.map(i => ({ ...blank(), title: i.title, instructions: i.instructions })) : (fromTemplate(initialTemplateId) ?? [blank(), blank(), blank()]));
  const [commonDue, setCommonDue] = useState('');
  const [ownDates, setOwnDates] = useState(false);
  const [templateId, setTemplateId] = useState('');

  const filled = rows.filter(r => r.title.trim());
  const payload = useMemo(() => JSON.stringify(filled.map(r => ({ title: r.title, instructions: r.instructions, deadline: ownDates ? r.deadline : '' }))), [filled, ownDates]);

  const set = (i: number, patch: Partial<Row>) => setRows(rs => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const move = (i: number, d: -1 | 1) => setRows(rs => { const n = [...rs]; const j = i + d; if (j < 0 || j >= n.length) return rs; [n[i], n[j]] = [n[j], n[i]]; return n; });
  const remove = (i: number) => setRows(rs => (rs.length === 1 ? [blank()] : rs.filter((_, j) => j !== i)));
  const duplicate = (i: number) => setRows(rs => (rs.length >= MAX ? rs : [...rs.slice(0, i + 1), { ...rs[i], key: newKey() }, ...rs.slice(i + 1)]));
  const add = () => setRows(rs => (rs.length >= MAX ? rs : [...rs, blank()]));
  const loadTemplate = (replace: boolean) => {
    const items = fromTemplate(templateId);
    if (!items) return;
    setRows(rs => (replace ? items : [...rs.filter(r => r.title.trim()), ...items]).slice(0, MAX));
  };

  return (
    <form action={action} className="mt-6">
      {clientId ? <input type="hidden" name="clientId" value={clientId} /> : null}
      <input type="hidden" name="payload" value={payload} />
      {header}

      {templates.length ? (
        <div className="flex flex-wrap items-end gap-2 rounded-md border border-mist bg-porcelain/60 p-4">
          <label className="min-w-[14rem] flex-1 text-xs font-semibold text-navy-ink">Start from a checklist template
            <select value={templateId} onChange={e => setTemplateId(e.target.value)} className={`${field} mt-1`}>
              <option value="">Choose a template…</option>
              {templates.map(t => <option key={t.id} value={t.id}>{t.name} ({t.items.length})</option>)}
            </select>
          </label>
          <button type="button" disabled={!templateId} onClick={() => loadTemplate(true)} className="rounded-md border border-navy/20 bg-white px-3 py-2 text-xs font-semibold text-navy-ink disabled:opacity-50">Replace the list</button>
          <button type="button" disabled={!templateId} onClick={() => loadTemplate(false)} className="rounded-md border border-navy/20 bg-white px-3 py-2 text-xs font-semibold text-navy-ink disabled:opacity-50">Add to the list</button>
          <p className="w-full text-xs text-muted">Templates are starting points. Check each item and tailor the years and wording for this client before publishing.</p>
        </div>
      ) : null}

      {mode === 'requests' ? (
        <div className="mt-4 flex flex-wrap items-end gap-4">
          <label className="text-xs font-semibold text-navy-ink">Common due date
            <input type="date" name="commonDue" value={commonDue} onChange={e => setCommonDue(e.target.value)} className={`${field} mt-1 w-auto`} />
          </label>
          <label className="flex items-center gap-2 pb-2 text-sm text-ink">
            <input type="checkbox" checked={ownDates} onChange={e => setOwnDates(e.target.checked)} />
            Give some requests their own due date (overrides the common date)
          </label>
        </div>
      ) : null}

      <ol className="mt-4 space-y-3">
        {rows.map((r, i) => (
          <li key={r.key} className="rounded-md border border-mist bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-gold-antique">Request {i + 1}</span>
              <div className="flex gap-1">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move request ${i + 1} up`} className="rounded border border-mist px-2 py-1 text-xs text-navy-ink disabled:opacity-40">↑</button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === rows.length - 1} aria-label={`Move request ${i + 1} down`} className="rounded border border-mist px-2 py-1 text-xs text-navy-ink disabled:opacity-40">↓</button>
                <button type="button" onClick={() => duplicate(i)} className="rounded border border-mist px-2 py-1 text-xs text-navy-ink">Duplicate</button>
                <button type="button" onClick={() => remove(i)} className="rounded border border-mist px-2 py-1 text-xs text-crimson">Remove</button>
              </div>
            </div>
            <div className={`mt-2 grid gap-2 ${ownDates && mode === 'requests' ? 'md:grid-cols-[1fr_auto]' : ''}`}>
              <label className="sr-only" htmlFor={`t-${r.key}`}>Document title</label>
              <input id={`t-${r.key}`} value={r.title} maxLength={200} onChange={e => set(i, { title: e.target.value })} placeholder="Document title, e.g. P60 for 2024/25" className={field} />
              {ownDates && mode === 'requests' ? (
                <input type="date" aria-label={`Due date for request ${i + 1}`} value={r.deadline} onChange={e => set(i, { deadline: e.target.value })} className={`${field} md:w-44`} />
              ) : null}
            </div>
            <label className="sr-only" htmlFor={`i-${r.key}`}>Instructions</label>
            <textarea id={`i-${r.key}`} value={r.instructions} maxLength={2000} rows={2} onChange={e => set(i, { instructions: e.target.value })} placeholder="Clear instructions for the client: what to upload and for which years" className={`${field} mt-2`} />
          </li>
        ))}
      </ol>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={add} disabled={rows.length >= MAX} className="rounded-md border border-dashed border-navy/30 px-4 py-2 text-sm font-semibold text-navy-ink disabled:opacity-50">+ Add another request</button>
        <span className="text-xs text-muted">{filled.length} with a title · up to {MAX} per batch</span>
      </div>

      {mode === 'requests' ? (
        <div className="sticky bottom-0 mt-8 rounded-md border border-mist bg-white/95 p-4 shadow-e2 backdrop-blur">
          <p className="text-sm font-semibold text-navy-ink">What should happen to these {filled.length} request{filled.length === 1 ? '' : 's'}?</p>
          <div className="mt-3 grid gap-2 md:grid-cols-3">
            <div>
              <SubmitButton name="mode" value="draft" disabled={!filled.length} className="w-full rounded-md border border-navy/20 bg-white px-4 py-2 text-sm font-semibold text-navy-ink disabled:opacity-50">Save all as drafts</SubmitButton>
              <p className="mt-1 text-xs text-muted">Private to staff. The client sees nothing.</p>
            </div>
            <div>
              <SubmitButton name="mode" value="silent" disabled={!filled.length} confirm={`Publish ${filled.length} request(s) to the client's portal without sending an email?`} className="w-full rounded-md border border-navy/20 bg-white px-4 py-2 text-sm font-semibold text-navy-ink disabled:opacity-50">Publish all without email</SubmitButton>
              <p className="mt-1 text-xs text-muted">Visible in the portal. No email.</p>
            </div>
            <div>
              <SubmitButton name="mode" value="email" disabled={!filled.length} className="w-full rounded-md bg-navy-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">Preview one checklist email…</SubmitButton>
              <p className="mt-1 text-xs text-muted">Saves as drafts, then shows the email. Nothing is sent until you confirm.</p>
            </div>
          </div>
        </div>
      ) : footer}
    </form>
  );
}
