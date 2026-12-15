/**
 * Portal transactional email via Resend (same service the marketing
 * lead-forms already use — no new provider). Fails soft: an email
 * problem is reported to the caller but never crashes a flow.
 */
export async function sendPortalEmail(to: string, subject: string, html: string): Promise<boolean> {
  return (await sendPortalEmailDetailed(to, subject, html)).ok;
}

export type SendResult = { ok: boolean; id: string | null; error: string | null };

/**
 * Same as sendPortalEmail, but also returns the provider's message id (the delivery reference) or the
 * reason it failed, for the notification history. Outside production, PORTAL_EMAIL_OUTBOX writes the email
 * to a local file instead of sending it, so tests can count emails without contacting anyone.
 */
export async function sendPortalEmailDetailed(to: string, subject: string, html: string): Promise<SendResult> {
  if (process.env.NODE_ENV !== 'production' && process.env.PORTAL_EMAIL_OUTBOX) {
    if (process.env.PORTAL_EMAIL_FAIL === '1') return { ok: false, id: null, error: 'simulated failure' };
    const { appendFileSync } = await import('node:fs');
    const id = `test-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    appendFileSync(process.env.PORTAL_EMAIL_OUTBOX, JSON.stringify({ id, to, subject, html }) + '\n');
    return { ok: true, id, error: null };
  }
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) { console.error('[portal:email] RESEND_API_KEY missing'); return { ok: false, id: null, error: 'Email service not configured' }; }
  let lastError = 'Email could not be sent';
  // Portal sender first, then the sender the marketing site already uses (known-verified).
  const senders = [process.env.PORTAL_FROM_EMAIL, process.env.LEAD_NOTIFY_FROM].filter((v): v is string => !!v);
  for (const from of senders) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: `US UK Accountants <${from}>`, to: [to], subject, html }),
      });
      if (res.ok) {
        const body = (await res.json().catch(() => ({}))) as { id?: string };
        return { ok: true, id: body.id ?? null, error: null };
      }
      const detail = await res.text().catch(() => '');
      lastError = `Provider refused the email (${res.status})`;
      console.error(`[portal:email] Resend ${res.status} using sender ${from}: ${detail.slice(0, 300)}`); // server logs only
    } catch (e) {
      lastError = 'Network error while sending';
      console.error('[portal:email] network error', e instanceof Error ? e.message : e);
    }
  }
  return { ok: false, id: null, error: lastError };
}

/**
 * One consolidated document checklist email. Lists titles and due dates only: the detailed instructions
 * stay inside the secure portal. Every value is escaped; line breaks in the intro and closing become paragraphs.
 */
export function checklistEmailHtml(p: {
  firstName: string; intro: string; closing: string; link: string;
  items: Array<{ title: string; due: string | null }>; commonDue: string | null; reminder?: boolean;
}): string {
  const paras = (t: string) => t.split(/\n\s*\n|\n/).map(x => x.trim()).filter(Boolean)
    .map(x => `<p style="margin:0 0 14px">${escapeHtml(x)}</p>`).join('');
  const rows = p.items.map((it, i) => `<tr>
      <td style="padding:9px 10px 9px 0;vertical-align:top;color:#8A6D1F;font-weight:600;width:26px">${i + 1}.</td>
      <td style="padding:9px 0;vertical-align:top;border-bottom:1px solid #ECE7DA">${escapeHtml(it.title)}${!p.commonDue && it.due ? `<div style="font-size:13px;color:#555;margin-top:2px">Requested by ${escapeHtml(it.due)}</div>` : ''}</td>
    </tr>`).join('');
  return `<div style="background:#F7F5EF;padding:24px 12px">
  <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;background:#ffffff;color:#111;border:1px solid #E6E1D3;border-radius:12px;overflow:hidden">
    <div style="background:#0A1330;padding:20px 28px;border-bottom:3px solid #C9A84C">
      <div style="color:#ffffff;font-size:20px;letter-spacing:0.5px">US UK Accountants</div>
      <div style="color:#C9A84C;font-size:12px;letter-spacing:1px;margin-top:4px">SECURE CLIENT PORTAL</div>
    </div>
    <div style="padding:28px">
      <p style="margin:0 0 14px">Dear ${escapeHtml(p.firstName)},</p>
      ${paras(p.intro)}
      <h3 style="font-size:16px;font-weight:600;margin:22px 0 6px;color:#0A1330">${p.reminder ? 'Documents still outstanding' : 'Documents requested'}</h3>
      <table role="presentation" style="width:100%;border-collapse:collapse;font-size:15px">${rows}</table>
      ${p.commonDue ? `<p style="margin:16px 0 0;font-size:15px"><b>Requested by:</b> ${escapeHtml(p.commonDue)}</p>` : ''}
      <div style="margin-top:20px">${paras(p.closing)}</div>
      <p style="margin:26px 0"><a href="${escapeHtml(p.link)}" style="background:#0A1330;color:#ffffff;padding:13px 24px;border-radius:10px;text-decoration:none;display:inline-block">Access your secure client portal</a></p>
      <p style="font-size:13px;color:#555;margin:0 0 18px">For your security, please upload sensitive documents through the portal rather than by email.</p>
      <p style="margin:0">Kind regards,<br/>US UK Accountants</p>
    </div>
  </div>
</div>`;
}

export function inviteEmailHtml(firstName: string, link: string): string {
  return `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#111">
  <h2 style="font-weight:600">Your secure client portal</h2>
  <p>Dear ${firstName},</p>
  <p>We've set up your private area on the US UK Accountants client portal, where you can
  securely upload the documents we request and see their status at any time.</p>
  <p style="margin:28px 0"><a href="${link}" style="background:#0A1330;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none">Activate your account</a></p>
  <p style="font-size:13px;color:#555">This link is personal to you and expires in 7 days. If it expires,
  just reply to this email and we'll send a fresh one. If you weren't expecting this invitation,
  you can safely ignore it.</p>
  <p>Kind regards,<br/>US UK Accountants</p></div>`;
}

export function requestEmailHtml(firstName: string, title: string, link: string): string {
  return `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#111">
  <h2 style="font-weight:600">We need a document from you</h2>
  <p>Dear ${firstName},</p>
  <p>We've added a new request to your client portal:</p>
  <p style="font-size:17px;font-weight:600;margin:18px 0">${title}</p>
  <p>Please sign in and upload it when convenient — it takes under a minute, and works from your phone too.</p>
  <p style="margin:28px 0"><a href="${link}" style="background:#0A1330;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none">Open your portal</a></p>
  <p style="font-size:13px;color:#555">If you've forgotten your password, use “Forgotten your password?” on the login page and we'll send you a fresh link.</p>
  <p>Kind regards,<br/>US UK Accountants</p></div>`;
}

/** Reminder for one or more outstanding document requests. Every value is escaped. */
export function reminderEmailHtml(firstName: string, titles: string[], link: string): string {
  const items = titles.map(t => `<li style="margin:6px 0">${escapeHtml(t)}</li>`).join('');
  return `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#111">
  <h2 style="font-weight:600">A reminder about your documents</h2>
  <p>Dear ${escapeHtml(firstName)},</p>
  <p>We are still waiting for ${titles.length === 1 ? 'this item' : 'these items'} in your client portal:</p>
  <ul style="font-size:16px;font-weight:600;padding-left:20px">${items}</ul>
  <p>Please sign in and upload ${titles.length === 1 ? 'it' : 'them'} when you can. If something does not exist, just say so in the portal so we can update the request.</p>
  <p style="margin:28px 0"><a href="${link}" style="background:#0A1330;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none">Open your portal</a></p>
  <p>Kind regards,<br/>US UK Accountants</p></div>`;
}

export function resetEmailHtml(firstName: string, link: string): string {
  return `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#111">
  <h2 style="font-weight:600">Reset your portal password</h2>
  <p>Dear ${firstName},</p>
  <p>Use the button below to choose a new password for the US UK Accountants client portal.</p>
  <p style="margin:28px 0"><a href="${link}" style="background:#0A1330;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none">Set a new password</a></p>
  <p style="font-size:13px;color:#555">This link is personal to you and expires in 24 hours. If you didn't ask for a reset, you can ignore this email — your password stays as it is.</p>
  <p>Kind regards,<br/>US UK Accountants</p></div>`;
}

export function uploadNotifyHtml(clientName: string, clientRef: string, title: string, filename: string): string {
  return `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;color:#111">
  <h3 style="font-weight:600">Portal upload received</h3>
  <p><b>${clientName}</b> (${clientRef}) uploaded <b>${filename}</b> for the request “${title}”.</p>
  <p>It's in their Incoming Documents folder in Drive and marked UPLOADED in the staff area.</p></div>`;
}

/** Staff alert: a client says a requested document is unavailable. The note itself stays in the portal. */
export function clientNoteNotifyHtml(clientName: string, clientRef: string, title: string): string {
  return `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;color:#111">
  <h3 style="font-weight:600">Client note received</h3>
  <p><b>${escapeHtml(clientName)}</b> (${escapeHtml(clientRef)}) says the document requested as “${escapeHtml(title)}” is unavailable, and left a note.</p>
  <p>Read it on the client's Document requests page, then mark the request not applicable or tell the client what to send instead.</p></div>`;
}

export function deliveryReadyHtml(firstName: string, title: string, note: string | null, link: string): string {
  const noteHtml = note ? `<p style="margin:14px 0;padding:12px 14px;background:#f6f7fa;border-radius:10px;font-size:14px">${escapeHtml(note)}</p>` : '';
  return `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#111">
  <h2 style="font-weight:600">A document is ready for your review</h2>
  <p>Dear ${escapeHtml(firstName)},</p>
  <p>We've placed a document in your client portal for you to review:</p>
  <p style="font-size:17px;font-weight:600;margin:18px 0">${escapeHtml(title)}</p>
  ${noteHtml}
  <p>Please sign in to view or download it, then let us know whether it's correct or if anything needs changing. It takes a couple of minutes and works from your phone too.</p>
  <p style="margin:28px 0"><a href="${link}" style="background:#0A1330;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none">Review in your portal</a></p>
  <p style="font-size:13px;color:#555">For your security the document is only available inside the portal — it is not attached to this email.</p>
  <p>Kind regards,<br/>US UK Accountants</p></div>`;
}

/** Information-only document (e.g. a filing receipt): nothing to approve. */
export function deliveryRecordsHtml(firstName: string, title: string, note: string | null, link: string): string {
  const noteHtml = note ? `<p style="margin:14px 0;padding:12px 14px;background:#f6f7fa;border-radius:10px;font-size:14px">${escapeHtml(note)}</p>` : '';
  return `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#111">
  <h2 style="font-weight:600">A document has been added to your portal</h2>
  <p>Dear ${escapeHtml(firstName)},</p>
  <p>We've placed a document in your client portal for your records:</p>
  <p style="font-size:17px;font-weight:600;margin:18px 0">${escapeHtml(title)}</p>
  ${noteHtml}
  <p>There is nothing to approve. Please sign in to view or download it and keep a copy with your records.</p>
  <p style="margin:28px 0"><a href="${link}" style="background:#0A1330;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none">Open your portal</a></p>
  <p style="font-size:13px;color:#555">For your security the document is only available inside the portal — it is not attached to this email.</p>
  <p>Kind regards,<br/>US UK Accountants</p></div>`;
}

export function deliveryResponseHtml(clientName: string, clientRef: string, title: string, decision: 'APPROVED' | 'CHANGES_REQUESTED', comment: string | null): string {
  const verdict = decision === 'APPROVED' ? 'APPROVED' : 'REQUESTED CHANGES';
  const commentHtml = comment ? `<p style="margin:12px 0;padding:12px 14px;background:#f6f7fa;border-radius:10px;white-space:pre-wrap">${escapeHtml(comment)}</p>` : '<p style="color:#555">No comment left.</p>';
  return `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;color:#111">
  <h3 style="font-weight:600">Client response: ${verdict}</h3>
  <p><b>${escapeHtml(clientName)}</b> (${escapeHtml(clientRef)}) responded to “${escapeHtml(title)}”.</p>
  ${commentHtml}
  <p>Open the client's page in the staff area to continue.</p></div>`;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}
