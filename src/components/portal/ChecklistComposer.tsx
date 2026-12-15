'use client';

import { useActionState, useState } from 'react';
import SubmitButton from './SubmitButton';
import type { PreviewState } from '@/app/portal/admin/clients/[id]/checklist-actions';

type Item = { id: string; title: string; due: string | null; kind: 'draft' | 'live'; status?: string };
const field = 'w-full rounded-md border border-mist bg-white px-3 py-2 text-sm text-ink outline-none focus:border-navy-ink';

/**
 * Choose exactly which requests go in ONE email, edit the wording, preview the real email, then send.
 * The preview renders on the server with the same template that is sent, and sends nothing.
 * The send key is fixed when the page loads, so pressing Send twice can only ever send once.
 */
export default function ChecklistComposer({ clientId, recipient, items, preselected, defaults, sendKey, previewAction, sendAction }: {
  clientId: string; recipient: string; items: Item[]; preselected: string[];
  defaults: { subject: string; intro: string; closing: string }; sendKey: string;
  previewAction: (prev: PreviewState, f: FormData) => Promise<PreviewState>; sendAction: (f: FormData) => Promise<void>;
}) {
  const [chosen, setChosen] = useState<Set<string>>(new Set(preselected));
  const [subject, setSubject] = useState(defaults.subject);
  const [intro, setIntro] = useState(defaults.intro);
  const [closing, setClosing] = useState(defaults.closing);
  const [preview, runPreview, previewing] = useActionState(previewAction, { html: null, count: 0, error: null });

  const toggle = (id: string) => setChosen(s => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const drafts = items.filter(i => i.kind === 'draft');
  const live = items.filter(i => i.kind === 'live');
  const chosenDrafts = drafts.filter(d => chosen.has(d.id)).length;
  const total = chosen.size;

  const hidden = (
    <>
      <input type="hidden" name="clientId" value={clientId} />
      {drafts.filter(d => chosen.has(d.id)).map(d => <input key={d.id} type="hidden" name="draftId" value={d.id} />)}
      {live.filter(d => chosen.has(d.id)).map(d => <input key={d.id} type="hidden" name="requestId" value={d.id} />)}
      <input type="hidden" name="subject" value={subject} />
      <input type="hidden" name="intro" value={intro} />
      <input type="hidden" name="closing" value={closing} />
    </>
  );

  const list = (title: string, rows: Item[], note: string) => rows.length ? (
    <fieldset className="mt-5">
      <legend className="text-sm font-semibold text-navy-ink">{title} <span className="font-normal text-muted">({rows.length})</span></legend>
      <p className="text-xs text-muted">{note}</p>
      <div className="mt-2 flex gap-3 text-xs">
        <button type="button" className="font-semibold text-navy-ink underline" onClick={() => setChosen(s => new Set([...s, ...rows.map(r => r.id)]))}>Select all</button>
        <button type="button" className="font-semibold text-navy-ink underline" onClick={() => setChosen(s => new Set([...s].filter(id => !rows.some(r => r.id === id))))}>Clear</button>
      </div>
      <ul className="mt-2 divide-y divide-mist rounded-md border border-mist bg-white">
        {rows.map(r => (
          <li key={r.id}>
            <label className="flex cursor-pointer items-start gap-3 px-4 py-2.5 text-sm">
              <input type="checkbox" className="mt-1" checked={chosen.has(r.id)} onChange={() => toggle(r.id)} />
              <span className="min-w-0 flex-1"><span className="text-ink">{r.title}</span>{r.due ? <span className="block text-xs text-muted">Due {r.due}</span> : <span className="block text-xs text-muted">No due date</span>}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  ) : null;

  return (
    <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        {list('Drafts (not yet visible to the client)', drafts, 'Ticked drafts are published when the email is sent.')}
        {list('Already published and still outstanding', live, 'Include these if you want the email to list them too.')}

        <div className="mt-6 space-y-3">
          <label className="block text-xs font-semibold text-navy-ink">Subject
            <input value={subject} maxLength={200} onChange={e => setSubject(e.target.value)} className={`${field} mt-1`} />
          </label>
          <label className="block text-xs font-semibold text-navy-ink">Introduction
            <textarea value={intro} rows={4} maxLength={3000} onChange={e => setIntro(e.target.value)} className={`${field} mt-1`} />
          </label>
          <label className="block text-xs font-semibold text-navy-ink">Closing message
            <textarea value={closing} rows={3} maxLength={3000} onChange={e => setClosing(e.target.value)} className={`${field} mt-1`} />
          </label>
          <p className="text-xs text-muted">The email lists document titles and due dates only. Detailed instructions stay inside the secure portal.</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <form action={runPreview}>
            {hidden}
            <SubmitButton disabled={!total} pendingText="Building preview…" className="rounded-md border border-navy/20 bg-white px-4 py-2 text-sm font-semibold text-navy-ink disabled:opacity-50">Preview email</SubmitButton>
          </form>
          <form action={sendAction}>
            {hidden}
            <input type="hidden" name="key" value={sendKey} />
            <SubmitButton disabled={!total} pendingText="Sending…"
              confirm={`Send ONE email to ${recipient} listing ${total} document${total === 1 ? '' : 's'}?${chosenDrafts ? `\n\n${chosenDrafts} draft${chosenDrafts === 1 ? '' : 's'} will be published to the client's portal.` : ''}`}
              className="rounded-md bg-navy-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
              Publish and send one email ({total})
            </SubmitButton>
          </form>
        </div>
        <p className="mt-2 text-xs text-muted">Sends to {recipient}. One email, however many documents are ticked.</p>
      </div>

      <div>
        <p className="text-sm font-semibold text-navy-ink">Email preview</p>
        {preview.error ? <p role="alert" className="mt-2 text-sm text-crimson">{preview.error}</p> : null}
        {preview.html ? (
          <>
            <p className="mt-1 text-xs text-muted">Subject: <span className="text-ink">{subject}</span> · {preview.count} document{preview.count === 1 ? '' : 's'}{previewing ? ' · updating…' : ''}</p>
            <iframe title="Email preview" sandbox="" srcDoc={preview.html} className="mt-2 h-[44rem] w-full rounded-md border border-mist bg-white" />
          </>
        ) : <p className="mt-2 rounded-md border border-dashed border-mist p-6 text-sm text-muted">Press Preview email to see exactly what the client will receive.</p>}
      </div>
    </div>
  );
}
