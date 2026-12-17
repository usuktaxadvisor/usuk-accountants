/**
 * Real-PostgreSQL tests for the standing "Other documents" request, which gives every client somewhere
 * to upload even when all of their checklist items have been accepted.
 * Runs only with ESIGN_TEST_DATABASE_URL pointing at a DISPOSABLE database with the migrations applied.
 * All data synthetic.
 *
 *   ESIGN_TEST_DATABASE_URL=postgres://... npx vitest run tests/general-upload-db.integration.test.ts
 */
import { describe, it, expect, beforeAll } from 'vitest';

const TEST_URL = process.env.ESIGN_TEST_DATABASE_URL;
if (TEST_URL) process.env.DATABASE_URL = TEST_URL;
const run = TEST_URL ? describe : describe.skip;

run('the standing "Other documents" request against real PostgreSQL', () => {
  let db: typeof import('@/lib/portal/db').db; let tables: typeof import('@/lib/portal/db').tables;
  let gu: typeof import('@/lib/portal/general-upload'); let rv: typeof import('@/lib/portal/request-view');
  let rc: typeof import('@/lib/portal/request-checklist'); let orm: typeof import('drizzle-orm');
  const stamp = Date.now();

  async function makeClient(tag: string) {
    const [u] = await db.insert(tables.users).values({ email: `${tag}.gu.${stamp}@example.com`, role: 'CLIENT', status: 'ACTIVE', firstName: 'Test', lastName: tag, passwordHash: 'x' }).returning();
    const [c] = await db.insert(tables.clients).values({ clientRef: `TEST-GU-${tag}-${stamp}`, displayName: `TEST CLIENT — ${tag}`, userId: u.id }).returning();
    return { clientId: c.id, userId: u.id };
  }
  const generalRows = (clientId: string) => db.select().from(tables.documentRequests)
    .where(orm.and(orm.eq(tables.documentRequests.clientId, clientId), orm.eq(tables.documentRequests.category, gu.GENERAL_CATEGORY)));

  beforeAll(async () => {
    ({ db, tables } = await import('@/lib/portal/db')); gu = await import('@/lib/portal/general-upload');
    rv = await import('@/lib/portal/request-view'); rc = await import('@/lib/portal/request-checklist'); orm = await import('drizzle-orm');
  });

  it('creates the standing request on first use, not outstanding, and records it in the audit log', async () => {
    const { clientId, userId } = await makeClient('a');
    expect(await generalRows(clientId)).toHaveLength(0);
    const r = await gu.resolveUploadRequest(clientId, gu.GENERAL_REQUEST_KEY, userId);
    expect(r).not.toBeNull();
    const rows = await generalRows(clientId);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ id: r!.id, title: gu.GENERAL_TITLE, status: 'NOT_APPLICABLE', deadline: null });
    expect(rc.isOutstanding(rows[0].status)).toBe(false); // never asked for, so never chased or reminded
    const logs = await db.select().from(tables.auditLogs).where(orm.and(orm.eq(tables.auditLogs.action, 'GENERAL_UPLOAD_OPENED'), orm.eq(tables.auditLogs.targetId, r!.id)));
    expect(logs).toHaveLength(1);
    expect(logs[0].actorUserId).toBe(userId);
  });

  it('returns the same request every time, and only one even when many uploads start at once', async () => {
    const { clientId, userId } = await makeClient('b');
    const many = await Promise.all(Array.from({ length: 8 }, () => gu.resolveUploadRequest(clientId, gu.GENERAL_REQUEST_KEY, userId)));
    expect(new Set(many.map(m => m!.id)).size).toBe(1);
    expect(await generalRows(clientId)).toHaveLength(1);
    const again = await gu.resolveUploadRequest(clientId, gu.GENERAL_REQUEST_KEY, userId);
    expect(again!.id).toBe(many[0]!.id);
  });

  it('keeps each client to their own: one client can never resolve another client\'s request', async () => {
    const a = await makeClient('c'); const b = await makeClient('d');
    const ga = await gu.resolveUploadRequest(a.clientId, gu.GENERAL_REQUEST_KEY, a.userId);
    const gb = await gu.resolveUploadRequest(b.clientId, gu.GENERAL_REQUEST_KEY, b.userId);
    expect(ga!.id).not.toBe(gb!.id);
    expect(await gu.resolveUploadRequest(b.clientId, ga!.id, b.userId)).toBeNull();
    const [own] = await db.insert(tables.documentRequests).values({ clientId: a.clientId, title: 'P60', status: 'COMPLETED' }).returning();
    expect(await gu.resolveUploadRequest(b.clientId, own.id, b.userId)).toBeNull();
    expect((await gu.resolveUploadRequest(a.clientId, own.id, a.userId))!.id).toBe(own.id); // own request, any status
  });

  it('rejects anything that is neither a request id nor the general key, without touching the database', async () => {
    const { clientId, userId } = await makeClient('e');
    for (const bad of ['', 'GENERAL', 'general ', "x' or '1'='1", '123', 'not-a-uuid-at-all-but-36-characters!!'])
      expect(await gu.resolveUploadRequest(clientId, bad, userId)).toBeNull();
    expect(await generalRows(clientId)).toHaveLength(0);
  });

  it('is flagged for the screens and left out of the checklist progress', async () => {
    const { clientId, userId } = await makeClient('f');
    await db.insert(tables.documentRequests).values([
      { clientId, title: '1-Passport', status: 'COMPLETED' }, { clientId, title: '2-Proof of address', status: 'COMPLETED' },
    ]);
    const g = await gu.resolveUploadRequest(clientId, gu.GENERAL_REQUEST_KEY, userId);
    // what a completed upload does to any request
    await db.update(tables.documentRequests).set({ status: 'UPLOADED' }).where(orm.eq(tables.documentRequests.id, g!.id));
    const items = await rv.requestItemsForClient(clientId);
    expect(items).toHaveLength(3);
    expect(items.filter(i => i.general).map(i => i.id)).toEqual([g!.id]);
    const checklist = items.filter(i => !i.general);
    expect(rc.progress(checklist.map(i => i.status))).toEqual({ total: 2, completed: 2, pct: 100 });
    // staff still see the new upload in the review queue
    const queue = await rv.reviewQueue(['UPLOADED']);
    expect(queue.find(q => q.clientId === clientId)?.items.map(i => i.id)).toEqual([g!.id]);
  });
});
