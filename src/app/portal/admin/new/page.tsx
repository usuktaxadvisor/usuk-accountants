import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { requireRole } from '@/lib/portal/auth';
import { createInvitation } from '@/lib/portal/invite';
import { createClientRecord, ClientCreateError } from '@/lib/portal/client-create';
import { sendPortalEmail, inviteEmailHtml } from '@/lib/portal/email';
import { audit } from '@/lib/portal/audit';

export const dynamic = 'force-dynamic';

export default async function NewClientPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  await requireRole('STAFF');
  const { e } = await searchParams;

  async function createClient(formData: FormData) {
    'use server';
    const s = await requireRole('STAFF');
    const firstName = String(formData.get('firstName') ?? '').trim();
    const lastName = String(formData.get('lastName') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim().toLowerCase();
    if (!firstName || !email.includes('@')) redirect('/portal/admin/new?e=1');

    let created: { clientId: string; clientRef: string; userId: string };
    try { created = await createClientRecord({ firstName, lastName: lastName || null, email, staffId: s.uid }); }
    catch (e) { if (e instanceof ClientCreateError) redirect('/portal/admin/new?e=2'); throw e; }
    const client = { id: created.clientId }; const clientRef = created.clientRef;
    const raw = await createInvitation(created.userId);
    const h = await headers();
    const host = h.get('x-forwarded-host') ?? h.get('host');
    const proto = h.get('x-forwarded-proto') ?? 'https';
    const base = host ? `${proto}://${host}` : (process.env.AUTH_URL ?? 'https://www.usukaccountants.com');
    const sent = await sendPortalEmail(email, 'Your secure client portal — US UK Accountants', inviteEmailHtml(firstName, `${base}/portal/invite/${raw}`));

    await audit(s.uid, 'CLIENT_CREATED', { targetType: 'client', targetId: client.id, meta: { clientRef, inviteEmailSent: sent } });
    redirect(`/portal/admin/clients/${client.id}${sent ? '' : '?email=failed'}`);
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="font-brand text-[2rem] font-normal leading-tight text-navy-ink sm:text-[2.4rem]">New client</h1>
      <p className="mt-2 text-sm text-muted">Creates the client record and emails their activation link.</p>
      {e === '2' ? <p role="alert" className="mt-4 rounded-md border border-red-600 px-4 py-3 text-sm text-red-700">That email address already belongs to a client or a member of staff. Open the existing record, or use a different email.</p> : null}
      {e === '1' ? <p role="alert" className="mt-4 rounded-md border border-red-600 px-4 py-3 text-sm text-red-700">Enter a first name and a valid email address.</p> : null}
      <form action={createClient} className="mt-6 space-y-4 rounded-md border border-mist bg-white p-7 shadow-e2">
        <label className="block"><span className="text-sm font-semibold text-ink">First name</span>
          <input name="firstName" required className="mt-1.5 w-full rounded-md border border-mist px-4 py-2.5 text-ink outline-none focus:border-navy-ink" /></label>
        <label className="block"><span className="text-sm font-semibold text-ink">Last name</span>
          <input name="lastName" className="mt-1.5 w-full rounded-md border border-mist px-4 py-2.5 text-ink outline-none focus:border-navy-ink" /></label>
        <label className="block"><span className="text-sm font-semibold text-ink">Email</span>
          <input name="email" type="email" required className="mt-1.5 w-full rounded-md border border-mist px-4 py-2.5 text-ink outline-none focus:border-navy-ink" /></label>
        <button className="w-full rounded-md bg-navy-ink px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink">Create &amp; send invitation</button>
      </form>
    </div>
  );
}
