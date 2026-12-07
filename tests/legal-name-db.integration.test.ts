/**
 * Legal signing name, end to end against real PostgreSQL, through the real route handlers.
 *
 * Runs only with ESIGN_TEST_DATABASE_URL pointing at a DISPOSABLE database with migrations 0000–0006 applied.
 * The session, Google Drive and outgoing email are replaced; the database, the routes and the rules are real.
 * Everything created is synthetic (TEST CLIENT — Kaitie Tester).
 *
 *   ESIGN_TEST_DATABASE_URL=postgres://... npx vitest run tests/legal-name-db.integration.test.ts
 */
import { describe, it, expect, beforeAll, vi } from 'vitest';
import { PDFDocument, StandardFonts } from 'pdf-lib';

const TEST_URL = process.env.ESIGN_TEST_DATABASE_URL;
if (TEST_URL) process.env.DATABASE_URL = TEST_URL;

type Session = { uid: string; role: 'CLIENT' | 'STAFF' | 'ADMIN'; clientId: string | null } | null;
let session: Session = null;
vi.mock('@/lib/portal/auth', () => {
  class PortalAuthError extends Error { constructor(public status: 401 | 403 | 404) { super(String(status)); } }
  const rank = { CLIENT: 1, STAFF: 2, ADMIN: 3 } as const;
  return {
    PortalAuthError,
    portalSession: async () => session,
    requireRole: async (min: keyof typeof rank) => { if (!session || rank[session.role] < rank[min]) throw new PortalAuthError(session ? 403 : 401); return session; },
  };
});
// The activity feed reads one label table from a UI file; the test runner does not compile markup, so supply the table.
vi.mock('@/components/portal/classic/ui', () => ({ REQUEST_STATUS: {} }));
vi.mock('next/headers', () => ({ headers: async () => new Headers({ 'x-forwarded-for': '203.0.113.10', 'user-agent': 'integration-test' }) }));
const fakeDrive = new Map<string, Buffer>();
vi.mock('@/lib/portal/drive', () => ({
  openDriveFileStream: async (fileId: string) => { const bytes = fakeDrive.get(fileId); if (!bytes) throw new Error('fake drive: no such file ' + fileId); return { body: new Blob([bytes]).stream() as ReadableStream<Uint8Array>, size: bytes.length }; },
  uploadToProcessedFolder: async (_c: string, name: string, _m: string, bytes: Buffer) => { const id = `fake-${name}-${fakeDrive.size + 1}`; fakeDrive.set(id, Buffer.from(bytes)); return id; },
}));
vi.mock('@/lib/portal/esign-notify', () => ({
  notifyStaffOfSignatureEvent: async () => {}, notifySignersOfCompletion: async () => {}, notifyNextSigners: async () => [],
  notifySignersOfSignatureRequest: async () => [], sendSigningCode: async () => true,
}));

const run = TEST_URL ? describe : describe.skip;

run('legal signing name against real PostgreSQL', () => {
  let db: typeof import('@/lib/portal/db').db; let tables: typeof import('@/lib/portal/db').tables;
  let store: typeof import('@/lib/portal/esign-store'); let rules: typeof import('@/lib/portal/esign'); let members: typeof import('@/lib/portal/members');
  let orm: typeof import('drizzle-orm'); let activity: typeof import('@/lib/portal/activity');
  let membersRoute: typeof import('@/app/api/portal/clients/[id]/members/route');
  let signRoute: typeof import('@/app/api/portal/esign/requests/[id]/sign/route');
  let bundleRoute: typeof import('@/app/api/portal/esign/requests/[id]/route');
  let staffId: string; let userId: string; let clientId: string; let memberId: string; let otherClientId: string; let otherMemberId: string;
  const stamp = Date.now();
  const LEGAL = 'Kaitlyn Marie Tester';

  const asStaff = () => { session = { uid: staffId, role: 'STAFF', clientId: null }; };
  const asClient = () => { session = { uid: userId, role: 'CLIENT', clientId }; };
  const patch = async (cid: string, body: unknown): Promise<Response> => (await membersRoute.PATCH(new Request('http://test/x', { method: 'PATCH', body: JSON.stringify(body) }), { params: Promise.resolve({ id: cid }) }))!;
  const sign = (rid: string, body: unknown) => signRoute.POST(new Request('http://test/x', { method: 'POST', body: JSON.stringify(body) }), { params: Promise.resolve({ id: rid }) });
  const userRow = async () => (await db.select().from(tables.users).where(orm.eq(tables.users.id, userId)))[0];
  const signerRow = async (rid: string) => (await store.getSignerForUser(rid, userId))!;
  const requestRow = async (rid: string) => (await db.select().from(tables.signatureRequests).where(orm.eq(tables.signatureRequests.id, rid)))[0];

  async function makeRequest(title: string) {
    const doc = await PDFDocument.create(); const page = doc.addPage([595, 842]);
    page.drawText(`${title} — TEST ONLY`, { x: 60, y: 760, size: 16, font: await doc.embedFont(StandardFonts.Helvetica) });
    const bytes = Buffer.from(await doc.save()); const fileId = `fake-original-${title}-${Date.now()}`; fakeDrive.set(fileId, bytes);
    const [d] = await db.insert(tables.deliveries).values({ clientId, title, driveFileId: fileId, originalName: `${title}.pdf`, storedName: `${title}.pdf`, mimeType: 'application/pdf', sizeBytes: bytes.length, version: 1, uploadedById: staffId }).returning();
    // Exactly what the staff "send for signature" route does: the name frozen on the request is the current signing name.
    const fullName = await members.currentSigningName(userId);
    const req = await store.createRequest({
      clientId, title, action: 'SIGNATURE', docKind: 'DECLARATION', signingOrder: 'PARALLEL', message: null, dueAt: null, expiresAt: new Date(Date.now() + 30 * 86_400_000),
      consentVersion: rules.ESIGN_CONSENT_VERSION, createdById: staffId, documents: [{ deliveryId: d.id, requiresSignature: true }],
      signers: [{ userId, fullName, email: (await userRow()).email, role: 'PRIMARY', sequence: 1, identityVerificationId: null }],
      fields: [{ deliveryId: d.id, signerUserId: userId, type: 'SIGNATURE' as const, page: 0, xPct: 6000, yPct: 9000, wPct: 3000, hPct: 600, label: null, required: true }],
      ip: '203.0.113.10', userAgent: 'integration-test',
    });
    return { req, delivery: d };
  }
  /** Opens, consents and passes the one-time code, leaving the signer at the signing step. */
  async function walkToSigningStep(rid: string) {
    let s = await signerRow(rid);
    await store.setSignerStatus(s, 'VIEWED', { viewedAt: new Date() }); s = await signerRow(rid);
    await db.insert(tables.esignConsents).values({ userId, version: rules.ESIGN_CONSENT_VERSION, textSha256: rules.consentTextSha256(), requestId: rid, ip: '203.0.113.10' });
    await store.setSignerStatus(s, 'CONSENTED', { consentedAt: new Date(), consentVersion: rules.ESIGN_CONSENT_VERSION }); s = await signerRow(rid);
    await db.update(tables.signatureSigners).set({ otpVerifiedAt: new Date(), authMethod: 'PASSWORD_SESSION+EMAIL_OTP' }).where(orm.eq(tables.signatureSigners.id, s.id));
  }

  let oldCompleted: { id: string }; let oldOpen: { id: string }; let approvalResponseId: string;

  beforeAll(async () => {
    ({ db, tables } = await import('@/lib/portal/db')); store = await import('@/lib/portal/esign-store'); rules = await import('@/lib/portal/esign');
    members = await import('@/lib/portal/members'); orm = await import('drizzle-orm'); activity = await import('@/lib/portal/activity');
    membersRoute = await import('@/app/api/portal/clients/[id]/members/route');
    signRoute = await import('@/app/api/portal/esign/requests/[id]/sign/route'); bundleRoute = await import('@/app/api/portal/esign/requests/[id]/route');
    const [staff] = await db.insert(tables.users).values({ email: `staff.ln.${stamp}@example.com`, role: 'STAFF', status: 'ACTIVE', firstName: 'Test', lastName: 'Staff' }).returning(); staffId = staff.id;
    const [u] = await db.insert(tables.users).values({ email: `kaitie.${stamp}@example.com`, role: 'CLIENT', status: 'ACTIVE', firstName: 'Kaitie', lastName: 'Tester', passwordHash: 'hash-before' }).returning(); userId = u.id;
    const [c] = await db.insert(tables.clients).values({ clientRef: `TEST-LN-${stamp}`, displayName: 'TEST CLIENT — Kaitie Tester', userId: u.id }).returning(); clientId = c.id;
    await members.ensurePrimaryMembership(c.id, u.id, staff.id);
    memberId = (await members.listMembers(c.id))[0].id;
    const [o] = await db.insert(tables.users).values({ email: `other.ln.${stamp}@example.com`, role: 'CLIENT', status: 'ACTIVE', firstName: 'Other', lastName: 'Person' }).returning();
    const [oc] = await db.insert(tables.clients).values({ clientRef: `TEST-LN-${stamp}-B`, displayName: 'TEST CLIENT — Other', userId: o.id }).returning(); otherClientId = oc.id;
    await members.ensurePrimaryMembership(oc.id, o.id, staff.id); otherMemberId = (await members.listMembers(oc.id))[0].id;
  });

  it('before any legal name is recorded, signing behaves exactly as it always did', async () => {
    expect(await members.currentSigningName(userId)).toBe('Kaitie Tester');
    const m = (await members.listMembers(clientId))[0];
    expect(m.legalName).toBeNull(); expect(m.signingName).toBe('Kaitie Tester'); expect(m.fullName).toBe('Kaitie Tester');

    // A request completed in the old name, plus a document approval: the history that must survive the correction.
    const first = await makeRequest('Old name completed'); oldCompleted = first.req;
    await walkToSigningStep(first.req.id); asClient();
    const ok = await sign(first.req.id, { method: 'TYPED', typedName: 'Kaitie Tester', intent: true });
    expect(ok.status).toBe(200); expect((await requestRow(first.req.id)).status).toBe('COMPLETED');
    const [resp] = await db.insert(tables.deliveryResponses).values({ deliveryId: first.delivery.id, clientId, respondedById: userId, decision: 'APPROVED' }).returning(); approvalResponseId = resp.id;
  });

  it('reproduces the reported problem: she cannot sign in her legal first name', async () => {
    const r = await makeRequest('FBAR schedule (old name)'); oldOpen = r.req;
    expect((await signerRow(r.req.id)).fullName).toBe('Kaitie Tester');
    await walkToSigningStep(r.req.id); asClient();
    const res = await sign(r.req.id, { method: 'TYPED', typedName: 'Kaitlyn Tester', intent: true });
    expect(res.status).toBe(400); expect((await res.json()).code).toBe('NAME_MISMATCH');
    expect((await signerRow(r.req.id)).status).toBe('CONSENTED');
  });

  it('a client cannot edit a legal name, and nobody can without a session', async () => {
    asClient(); expect((await patch(clientId, { memberId, legalName: LEGAL })).status).toBe(403);
    session = null; expect((await patch(clientId, { memberId, legalName: LEGAL })).status).toBe(401);
    expect((await userRow()).legalName).toBeNull();
  });

  it('staff cannot reach a person on a different client through this client, and bad names are refused', async () => {
    asStaff();
    expect((await patch(clientId, { memberId: otherMemberId, legalName: LEGAL })).status).toBe(404);
    expect((await patch(otherClientId, { memberId, legalName: LEGAL })).status).toBe(404);
    const bad = await patch(clientId, { memberId, legalName: 'Kaitlyn' }); expect(bad.status).toBe(400);
    expect((await patch(clientId, { memberId, legalName: 'Kaitlyn Tester 2' })).status).toBe(400);
    expect((await userRow()).legalName).toBeNull();
  });

  it('staff record the legal name in place: login, email, display name and membership are untouched', async () => {
    const before = await userRow(); asStaff();
    const res = await patch(clientId, { memberId, legalName: `  ${LEGAL} ` });
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toMatchObject({ ok: true, legalName: LEGAL, signingName: LEGAL });
    expect(data.outdatedRequests.map((r: { id: string }) => r.id)).toEqual([oldOpen.id]); // only the still-open one
    const after = await userRow();
    expect(after.legalName).toBe(LEGAL);
    expect({ id: after.id, email: after.email, firstName: after.firstName, lastName: after.lastName, passwordHash: after.passwordHash, role: after.role, status: after.status })
      .toEqual({ id: before.id, email: before.email, firstName: 'Kaitie', lastName: 'Tester', passwordHash: 'hash-before', role: 'CLIENT', status: 'ACTIVE' });
    const m = (await members.listMembers(clientId))[0];
    expect(m.id).toBe(memberId); expect(m.fullName).toBe('Kaitie Tester'); expect(m.signingName).toBe(LEGAL);
    expect(await members.clientIdForUser(userId)).toBe(clientId);
  });

  it('the change is in the audit log and the client activity feed: who, when, previous and new values', async () => {
    const logs = await db.select().from(tables.auditLogs).where(orm.and(orm.eq(tables.auditLogs.action, 'LEGAL_NAME_CHANGED'), orm.eq(tables.auditLogs.targetId, clientId)));
    expect(logs).toHaveLength(1);
    expect(logs[0].actorUserId).toBe(staffId); expect(logs[0].createdAt).toBeInstanceOf(Date);
    expect(logs[0].meta).toMatchObject({ clientId, userId, memberId, previousLegalName: null, newLegalName: LEGAL, previousSigningName: 'Kaitie Tester', newSigningName: LEGAL, openRequestsToReplace: [oldOpen.id] });
    const feed = await activity.clientActivity(clientId, `/portal/admin/clients/${clientId}`);
    const item = feed.find(i => i.text.startsWith('Legal signing name changed'));
    expect(item?.text).toBe('Legal signing name changed from “Kaitie Tester” to “Kaitlyn Marie Tester”');
    expect(item?.who).toBe('Test Staff');
  });

  it('the open request in the old name can no longer be signed, by typing or drawing, and says so', async () => {
    asClient();
    const typed = await sign(oldOpen.id, { method: 'TYPED', typedName: 'Kaitie Tester', intent: true });
    expect(typed.status).toBe(409); expect((await typed.json()).code).toBe('NAME_OUTDATED');
    const drawn = await sign(oldOpen.id, { method: 'DRAWN', png: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', intent: true });
    expect(drawn.status).toBe(409); expect((await drawn.json()).code).toBe('NAME_OUTDATED');
    expect((await signerRow(oldOpen.id)).status).toBe('CONSENTED'); expect((await signerRow(oldOpen.id)).signedAt).toBeNull();
    const bundle = await (await bundleRoute.GET(new Request('http://test/x'), { params: Promise.resolve({ id: oldOpen.id }) })).json();
    expect(bundle.signer.nameOutdated).toBe(true); expect(bundle.signer.fullName).toBe('Kaitie Tester');
    expect((await members.outdatedOpenRequestsFor(clientId, userId)).map(r => r.id)).toEqual([oldOpen.id]);
  });

  it('history is intact: the completed signature, its evidence and the document approval keep their original name', async () => {
    const r = await requestRow(oldCompleted.id);
    expect(r.status).toBe('COMPLETED'); expect(r.sealedDriveFileId).toBeTruthy();
    const s = await signerRow(oldCompleted.id);
    expect(s.fullName).toBe('Kaitie Tester'); expect(s.signatureText).toBe('Kaitie Tester'); expect(s.status).toBe('SIGNED');
    expect((await db.select().from(tables.signatureEvidence).where(orm.eq(tables.signatureEvidence.requestId, oldCompleted.id))).length).toBe(1);
    expect(rules.verifyChain((await store.listEvents(oldCompleted.id)).map(e => ({ requestId: e.requestId, signerId: e.signerId, actorUserId: e.actorUserId, type: e.type, at: e.at.toISOString(), ip: e.ip, userAgent: e.userAgent, meta: (e.meta as Record<string, unknown> | null) ?? null, prevHash: e.prevHash, hash: e.hash })))).toEqual({ ok: true });
    expect((await db.select().from(tables.deliveryResponses).where(orm.eq(tables.deliveryResponses.id, approvalResponseId)))[0].decision).toBe('APPROVED');
    expect((await requestRow(oldOpen.id)).status).not.toBe('COMPLETED');
  });

  it('a fresh request carries the legal name and accepts it, with or without the middle name', async () => {
    const r = await makeRequest('FBAR schedule (reissued)');
    expect((await signerRow(r.req.id)).fullName).toBe(LEGAL);
    await walkToSigningStep(r.req.id); asClient();
    const bundle = await (await bundleRoute.GET(new Request('http://test/x'), { params: Promise.resolve({ id: r.req.id }) })).json();
    expect(bundle.signer.fullName).toBe(LEGAL); expect(bundle.signer.nameOutdated).toBe(false);
    const wrong = await sign(r.req.id, { method: 'TYPED', typedName: 'Kaitie Tester', intent: true });
    expect(wrong.status).toBe(400); expect((await wrong.json()).code).toBe('NAME_MISMATCH');
    const ok = await sign(r.req.id, { method: 'TYPED', typedName: 'Kaitlyn Tester', intent: true });
    expect(ok.status).toBe(200); expect((await ok.json()).requestStatus).toBe('COMPLETED');
    const s = await signerRow(r.req.id);
    expect(s.status).toBe('SIGNED'); expect(s.signatureText).toBe('Kaitlyn Tester'); expect(s.fullName).toBe(LEGAL);
    expect((await members.outdatedOpenRequestsFor(clientId, userId)).map(x => x.id)).toEqual([oldOpen.id]);
  });

  it('saving the same name again changes nothing and writes no second audit record', async () => {
    asStaff();
    const res = await patch(clientId, { memberId, legalName: LEGAL });
    expect((await res.json()).unchanged).toBe(true);
    expect((await db.select().from(tables.auditLogs).where(orm.and(orm.eq(tables.auditLogs.action, 'LEGAL_NAME_CHANGED'), orm.eq(tables.auditLogs.targetId, clientId)))).length).toBe(1);
  });

  it('clearing the legal name returns the person to first + last name, and that is audited too', async () => {
    asStaff();
    const res = await patch(clientId, { memberId, legalName: '' });
    expect(await res.json()).toMatchObject({ ok: true, legalName: null, signingName: 'Kaitie Tester' });
    expect(await members.currentSigningName(userId)).toBe('Kaitie Tester');
    const logs = await db.select().from(tables.auditLogs).where(orm.and(orm.eq(tables.auditLogs.action, 'LEGAL_NAME_CHANGED'), orm.eq(tables.auditLogs.targetId, clientId)));
    expect(logs.length).toBe(2);
    expect(logs.some(l => (l.meta as Record<string, unknown>).newLegalName === null && (l.meta as Record<string, unknown>).previousLegalName === LEGAL)).toBe(true);
  });

  it('an archived client cannot be changed', async () => {
    asStaff();
    await db.update(tables.clients).set({ archivedAt: new Date() }).where(orm.eq(tables.clients.id, otherClientId));
    expect((await patch(otherClientId, { memberId: otherMemberId, legalName: 'Other Legal Person' })).status).toBe(409);
  });
});
