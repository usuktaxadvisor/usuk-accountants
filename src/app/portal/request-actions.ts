'use server';

import { redirect } from 'next/navigation';
import { portalSession } from '@/lib/portal/auth';
import { setClientNote } from '@/lib/portal/request-checklist-store';
import { notifyStaffOfClientNote } from '@/lib/portal/notify';

/**
 * Client tells us a requested document is unavailable. The request must be this client's own and still
 * outstanding; the note is shown to staff, who decide whether to mark it not applicable or ask for something else.
 */
export async function clientNoteAction(f: FormData) {
  const s = await portalSession();
  if (!s || s.role !== 'CLIENT' || !s.clientId) redirect('/portal/login');
  const requestId = String(f.get('requestId') ?? '').slice(0, 64);
  const ok = await setClientNote(s.uid, s.clientId, requestId, String(f.get('note') ?? ''));
  if (ok) await notifyStaffOfClientNote(s.clientId, requestId);
  redirect(`/portal?note=${ok ? 'saved' : 'failed'}#r-${requestId}`);
}
