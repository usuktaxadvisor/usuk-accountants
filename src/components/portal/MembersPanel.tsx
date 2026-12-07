'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Member = { id: string; userId: string; fullName: string; legalName: string | null; signingName: string; email: string; role: string; canSign: boolean; status: string; userStatus: string; isPrimary: boolean };
const ROLES = [['JOINT', 'Joint client (e.g. spouse)'], ['DIRECTOR', 'Director / officer'], ['CONTACT', 'Authorised contact'], ['MEMBER', 'Member']] as const;

/** Staff: the people who can log in for this client (household or company). Each gets their own login, OTP and signature. */
export default function MembersPanel({ clientId, members }: { clientId: string; members: Member[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [first, setFirst] = useState(''); const [last, setLast] = useState(''); const [email, setEmail] = useState('');
  const [role, setRole] = useState('JOINT'); const [canSign, setCanSign] = useState(true);
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  // Legal name editor: one person at a time.
  const [editing, setEditing] = useState<string | null>(null);
  const [legal, setLegal] = useState(''); const [legalBusy, setLegalBusy] = useState(false);
  const [legalMsg, setLegalMsg] = useState<{ memberId: string; tone: 'ok' | 'bad'; text: string; replace: Array<{ id: string; title: string }> } | null>(null);

  function startEdit(m: Member) { setEditing(m.id); setLegal(m.legalName ?? ''); setLegalMsg(null); }
  async function saveLegal(m: Member) {
    setLegalBusy(true); setLegalMsg(null);
    const res = await fetch(`/api/portal/clients/${clientId}/members`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberId: m.id, legalName: legal.trim() || null }) });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; signingName?: string; unchanged?: boolean; outdatedRequests?: Array<{ id: string; title: string }> };
    setLegalBusy(false);
    if (!res.ok || !data.ok) { setLegalMsg({ memberId: m.id, tone: 'bad', text: data.error ?? 'Could not save the legal name.', replace: [] }); return; }
    setEditing(null);
    setLegalMsg({ memberId: m.id, tone: 'ok', text: data.unchanged ? `No change. ${m.fullName} signs as ${data.signingName}.` : `Saved. ${m.fullName} now signs as ${data.signingName}.`, replace: data.outdatedRequests ?? [] });
    router.refresh();
  }

  async function add() {
    if (!first.trim() || !email.includes('@')) { setMsg('First name and email are required.'); return; }
    setBusy(true); setMsg('');
    const res = await fetch(`/api/portal/clients/${clientId}/members`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ firstName: first.trim(), lastName: last.trim() || null, email: email.trim(), role, canSign }) });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; emailed?: boolean };
    setBusy(false);
    if (res.ok && data.ok) { setMsg(data.emailed ? 'Added — activation email sent.' : 'Added. The activation email could not be sent; use “Send password-reset link” for them.'); setFirst(''); setLast(''); setEmail(''); router.refresh(); }
    else setMsg(data.error ?? 'Could not add.');
  }
  async function remove(id: string) {
    if (!confirm('Remove this person’s access to the client? Their past signatures are kept.')) return;
    const res = await fetch(`/api/portal/clients/${clientId}/members?member=${id}`, { method: 'DELETE' });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) setMsg(data.error ?? 'Could not remove.'); else router.refresh();
  }

  return (
    <section>
      <span aria-hidden className="mb-3 block h-px w-10 bg-gold" />
      <h2 className="font-brand text-xl font-normal text-navy-ink">People on this client</h2>
      <p className="mt-1 max-w-prose text-sm text-muted">Joint clients, company directors and authorised contacts each get their own login. Only people marked “can sign” can be chosen as signers.</p>
      <div className="mt-3 space-y-2">
        {members.map(m => (
          <div key={m.id} className={`flex flex-wrap items-center justify-between gap-2 rounded-md border border-mist bg-white px-5 py-3 text-sm ${m.status !== 'ACTIVE' ? 'opacity-60' : ''}`}>
            <div>
              <p className="font-semibold text-navy-ink">{m.fullName} <span className="text-xs font-normal text-muted">· {m.email}</span></p>
              <p className="text-xs text-muted">{m.isPrimary ? 'Primary contact' : m.role.toLowerCase().replace(/_/g, ' ')} · {m.canSign ? 'can sign' : 'view only'} · login {m.userStatus.toLowerCase()}{m.status !== 'ACTIVE' ? ' · removed' : ''}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {m.status === 'ACTIVE' ? <button type="button" onClick={() => (editing === m.id ? setEditing(null) : startEdit(m))} className="rounded-lg border border-mist px-3 py-1.5 text-xs font-semibold text-ink hover:border-navy-ink" aria-expanded={editing === m.id}>Edit legal name</button> : null}
              {!m.isPrimary && m.status === 'ACTIVE' ? <button type="button" onClick={() => remove(m.id)} className="rounded-lg border border-mist px-3 py-1.5 text-xs font-semibold text-ink hover:border-red-400">Remove</button> : null}
            </div>
            <p className="w-full text-xs text-ink">Signs as <strong>{m.signingName}</strong>{m.legalName ? ' (legal name recorded)' : ' (no legal name recorded, so the name above is used)'}</p>
            {editing === m.id ? (
              <div className="w-full rounded-md border border-mist bg-porcelain p-4">
                <label htmlFor={`legal-${m.id}`} className="text-xs font-semibold text-navy-ink">Legal name for signing</label>
                <p className="mt-1 max-w-prose text-xs text-muted">The full name on their official documents. It is the name their signature is made in. Their login, email and the name shown above do not change. Leave it empty to go back to the name above.</p>
                <input id={`legal-${m.id}`} value={legal} onChange={e => setLegal(e.target.value)} maxLength={120} placeholder="e.g. Katherine Anne Smith" className="mt-2 w-full rounded-md border border-mist bg-white px-3 py-2 text-sm" />
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button type="button" disabled={legalBusy} onClick={() => saveLegal(m)} className="rounded-md bg-navy-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{legalBusy ? 'Saving…' : 'Save legal name'}</button>
                  <button type="button" onClick={() => setEditing(null)} className="rounded-md border border-mist px-4 py-2 text-sm font-semibold text-ink">Cancel</button>
                </div>
              </div>
            ) : null}
            {legalMsg && legalMsg.memberId === m.id ? (
              <div className={`w-full rounded-md border px-4 py-3 text-xs ${legalMsg.tone === 'ok' ? 'border-mist bg-porcelain text-ink' : 'border-red-600 text-red-700'}`} role={legalMsg.tone === 'ok' ? 'status' : 'alert'}>
                <p>{legalMsg.text}</p>
                {legalMsg.replace.length ? (
                  <p className="mt-2 font-semibold text-red-700">{legalMsg.replace.length === 1 ? 'One open signature request still carries the old name and can no longer be signed' : `${legalMsg.replace.length} open signature requests still carry the old name and can no longer be signed`}: {legalMsg.replace.map(r => r.title).join('; ')}. <a className="underline" href={`/portal/admin/clients/${clientId}/signatures`}>Withdraw and send again</a>.</p>
                ) : null}
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-md border border-mist bg-white p-4 text-sm">
        <button type="button" onClick={() => setOpen(v => !v)} className="font-semibold text-navy-ink">{open ? '− ' : '+ '}Add a person (joint client, director, contact)</button>
        {open ? (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <input value={first} onChange={e => setFirst(e.target.value)} placeholder="First name" className="rounded-md border border-mist px-3 py-2" />
            <input value={last} onChange={e => setLast(e.target.value)} placeholder="Last name" className="rounded-md border border-mist px-3 py-2" />
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Their own email address" className="rounded-md border border-mist px-3 py-2 sm:col-span-2" />
            <select value={role} onChange={e => setRole(e.target.value)} className="rounded-md border border-mist px-3 py-2">{ROLES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            <label className="flex items-center gap-2 text-xs text-muted"><input type="checkbox" checked={canSign} onChange={e => setCanSign(e.target.checked)} /> Can approve and sign documents</label>
            <div className="flex items-center gap-3 sm:col-span-2">
              <button type="button" disabled={busy} onClick={add} className="rounded-md bg-navy-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{busy ? 'Adding…' : 'Add & send activation email'}</button>
              {msg ? <span className="text-xs text-ink" role="status">{msg}</span> : null}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
