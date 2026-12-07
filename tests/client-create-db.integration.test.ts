/**
 * Creating a client, against real PostgreSQL. Runs only with ESIGN_TEST_DATABASE_URL pointing at a DISPOSABLE database.
 * Reproduces the fault where a client number freed by a deleted client was handed out again and the page crashed.
 */
import { describe, it, expect, beforeAll } from 'vitest';

const TEST_URL = process.env.ESIGN_TEST_DATABASE_URL;
if (TEST_URL) process.env.DATABASE_URL = TEST_URL;
const { nextClientRef } = await import('@/lib/portal/client-create');

describe('nextClientRef', () => {
  it('counts on from the highest number in use, ignoring gaps and other formats', () => {
    expect(nextClientRef([])).toBe('CL-0001');
    expect(nextClientRef(['CL-0002', 'CL-0015', 'CL-0009', 'TEST-LN-1', 'CL-0003'])).toBe('CL-0016');
    expect(nextClientRef(['CL-9999'])).toBe('CL-10000');
  });
});

const run = TEST_URL ? describe : describe.skip;
run('createClientRecord against real PostgreSQL', () => {
  let db: typeof import('@/lib/portal/db').db; let tables: typeof import('@/lib/portal/db').tables;
  let orm: typeof import('drizzle-orm'); let mod: typeof import('@/lib/portal/client-create');
  let staffId: string; const stamp = Date.now();
  const highest = async () => nextClientRef((await db.select({ r: tables.clients.clientRef }).from(tables.clients)).map(x => x.r));

  beforeAll(async () => {
    ({ db, tables } = await import('@/lib/portal/db')); orm = await import('drizzle-orm'); mod = await import('@/lib/portal/client-create');
    const [s] = await db.insert(tables.users).values({ email: `staff.cc.${stamp}@example.com`, role: 'STAFF', status: 'ACTIVE', firstName: 'Test', lastName: 'Staff' }).returning(); staffId = s.id;
    // The production shape: numbers up to CL-0015 in use, but fewer rows than that because clients were deleted.
    for (const n of [2, 3, 15]) {
      const ref = `CL-${String(n).padStart(4, '0')}`;
      const [exists] = await db.select().from(tables.clients).where(orm.eq(tables.clients.clientRef, ref));
      if (exists) continue;
      const [u] = await db.insert(tables.users).values({ email: `seed.${n}.${stamp}@example.com`, role: 'CLIENT', status: 'ACTIVE', firstName: 'Seed', lastName: String(n) }).returning();
      await db.insert(tables.clients).values({ clientRef: ref, displayName: `TEST Seed ${n}`, userId: u.id });
    }
  });

  it('gives the next number after the highest, creates login, client and membership together', async () => {
    const expected = await highest();
    const r = await mod.createClientRecord({ firstName: 'Nora', lastName: 'Tester', email: ` Nora.${stamp}@Example.com `, staffId });
    expect(r.clientRef).toBe(expected);
    const [c] = await db.select().from(tables.clients).where(orm.eq(tables.clients.id, r.clientId));
    expect(c.displayName).toBe('Nora Tester'); expect(c.userId).toBe(r.userId);
    const [u] = await db.select().from(tables.users).where(orm.eq(tables.users.id, r.userId));
    expect(u.email).toBe(`nora.${stamp}@example.com`); expect(u.status).toBe('INVITED'); expect(u.role).toBe('CLIENT');
    const m = await db.select().from(tables.clientMembers).where(orm.eq(tables.clientMembers.clientId, r.clientId));
    expect(m).toHaveLength(1); expect(m[0].role).toBe('PRIMARY'); expect(m[0].status).toBe('ACTIVE');
  });

  it('reuses a login left behind by an earlier failed attempt, instead of crashing', async () => {
    const email = `orphan.${stamp}@example.com`;
    const [orphan] = await db.insert(tables.users).values({ email, role: 'CLIENT', status: 'INVITED', firstName: 'Old', lastName: 'Name' }).returning();
    const r = await mod.createClientRecord({ firstName: 'Nazneen', lastName: 'Tester', email, staffId });
    expect(r.userId).toBe(orphan.id);
    const [u] = await db.select().from(tables.users).where(orm.eq(tables.users.id, orphan.id));
    expect(u.firstName).toBe('Nazneen'); expect(u.lastName).toBe('Tester');
    expect((await db.select().from(tables.users).where(orm.eq(tables.users.email, email))).length).toBe(1);
  });

  it('refuses an email that already belongs to a client or to staff, and creates nothing', async () => {
    const before = (await db.select().from(tables.clients)).length;
    await expect(mod.createClientRecord({ firstName: 'Dup', lastName: 'One', email: `nora.${stamp}@example.com`, staffId })).rejects.toMatchObject({ code: 'EMAIL_IN_USE' });
    await expect(mod.createClientRecord({ firstName: 'Dup', lastName: 'Two', email: `staff.cc.${stamp}@example.com`, staffId })).rejects.toMatchObject({ code: 'EMAIL_IN_USE' });
    expect((await db.select().from(tables.clients)).length).toBe(before);
  });

  it('two clients created at the same moment get different numbers', async () => {
    const [a, b] = await Promise.all([
      mod.createClientRecord({ firstName: 'Race', lastName: 'A', email: `race.a.${stamp}@example.com`, staffId }),
      mod.createClientRecord({ firstName: 'Race', lastName: 'B', email: `race.b.${stamp}@example.com`, staffId }),
    ]);
    expect(a.clientRef).not.toBe(b.clientRef);
  });
});
