/**
 * Real-PostgreSQL tests for document checklists: drafts, batches, one consolidated email, duplicate
 * protection, failed-send retry, reminders and client isolation. Runs only with ESIGN_TEST_DATABASE_URL
 * pointing at a DISPOSABLE database with migrations 0000–0007 applied. Emails go to a local file
 * (PORTAL_EMAIL_OUTBOX), never to a real address. All data synthetic.
 *
 *   ESIGN_TEST_DATABASE_URL=postgres://... npx vitest run tests/request-checklist-db.integration.test.ts
 */
import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';

const TEST_URL = process.env.ESIGN_TEST_DATABASE_URL;
if (TEST_URL) process.env.DATABASE_URL = TEST_URL;
const OUTBOX = join(mkdtempSync(join(tmpdir(), 'outbox-')), 'mail.jsonl');
process.env.PORTAL_EMAIL_OUTBOX = OUTBOX;
const run = TEST_URL ? describe : describe.skip;

const sent = () => existsSync(OUTBOX) ? readFileSync(OUTBOX, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l) as { to: string; subject: string; html: string }) : [];

run('document checklists against real PostgreSQL', () => {
  let db: typeof import('@/lib/portal/db').db; let tables: typeof import('@/lib/portal/db').tables;
  let store: typeof import('@/lib/portal/request-checklist-store'); let orm: typeof import('drizzle-orm');
  let rules: typeof import('@/lib/portal/request-checklist');
  let staffId: string; const stamp = Date.now();
  const LINK = 'https://example.test/portal';

  async function makeClient(tag: string) {
    const [u] = await db.insert(tables.users).values({ email: `client.${tag}.${stamp}@example.test`, role: 'CLIENT', status: 'ACTIVE', firstName: 'Synthetic', lastName: tag, passwordHash: 'x' }).returning();
    const [c] = await db.insert(tables.clients).values({ clientRef: `TEST-CK-${tag}-${stamp}`, displayName: `TEST CLIENT ${tag}`, userId: u.id }).returning();
    return { clientId: c.id, userId: u.id, email: u.email };
  }
  const batch = (n: number, due = '2027-01-08') => {
    const p = rules.parseBatch(JSON.stringify(Array.from({ length: n }, (_, i) => ({ title: `Synthetic document ${i + 1}`, instructions: `Upload item ${i + 1}` }))), due);
    if (!p.ok) throw new Error(p.error);
    return p.rows;
  };
  const requestsOf = (clientId: string) => db.select().from(tables.documentRequests).where(orm.eq(tables.documentRequests.clientId, clientId));
  const notesOf = (clientId: string) => db.select().from(tables.requestNotifications).where(orm.eq(tables.requestNotifications.clientId, clientId));

  beforeAll(async () => {
    ({ db, tables } = await import('@/lib/portal/db'));
    store = await import('@/lib/portal/request-checklist-store'); orm = await import('drizzle-orm'); rules = await import('@/lib/portal/request-checklist');
    const [s] = await db.insert(tables.users).values({ email: `staff.ck.${stamp}@example.test`, role: 'STAFF', status: 'ACTIVE', firstName: 'Test', lastName: 'Staff' }).returning(); staffId = s.id;
  });
  beforeEach(() => { writeFileSync(OUTBOX, ''); delete process.env.PORTAL_EMAIL_FAIL; });

  it('saves nine requests as drafts: nothing visible to the client and zero emails', async () => {
    const c = await makeClient('drafts');
    const ids = await store.saveDrafts(staffId, c.clientId, batch(9), randomUUID());
    expect(ids).toHaveLength(9);
    expect(await requestsOf(c.clientId)).toHaveLength(0);
    expect(sent()).toHaveLength(0);
  });

  it('publishes nine requests without email: nine live requests, zero emails', async () => {
    const c = await makeClient('silent');
    const ids = await store.publishRowsSilently(staffId, c.clientId, batch(9), randomUUID());
    expect(ids).toHaveLength(9);
    expect(await requestsOf(c.clientId)).toHaveLength(9);
    expect(sent()).toHaveLength(0);
    expect(await notesOf(c.clientId)).toHaveLength(0);
  });

  it('publishes nine drafts with exactly ONE email that lists all nine', async () => {
    const c = await makeClient('nine');
    const draftIds = await store.saveDrafts(staffId, c.clientId, batch(9), randomUUID());
    const r = await store.sendChecklist({ staffUid: staffId, clientId: c.clientId, key: randomUUID(), draftIds, requestIds: [], subject: 'Documents required – test', intro: 'Hello', closing: 'Thanks', link: LINK });
    expect(r).toMatchObject({ result: 'sent', count: 9, published: 9 });
    const mails = sent();
    expect(mails).toHaveLength(1);
    expect(mails[0].to).toBe(c.email);
    for (let i = 1; i <= 9; i++) expect(mails[0].html).toContain(`Synthetic document ${i}<`);
    expect(mails[0].html).not.toContain('Upload item 1'); // instructions stay in the portal
    expect(await requestsOf(c.clientId)).toHaveLength(9);
    expect(await store.listDrafts(c.clientId)).toHaveLength(0);
    const [n] = await notesOf(c.clientId);
    expect(n).toMatchObject({ status: 'SENT', kind: 'CHECKLIST' });
    expect(n.requestIds).toHaveLength(9);
    expect((await requestsOf(c.clientId)).every(q => q.lastNotifiedAt)).toBe(true);
  });

  it('creates fifty requests in one batch and still sends one email', async () => {
    const c = await makeClient('fifty');
    const draftIds = await store.saveDrafts(staffId, c.clientId, batch(50), randomUUID());
    const r = await store.sendChecklist({ staffUid: staffId, clientId: c.clientId, key: randomUUID(), draftIds, requestIds: [], subject: 'Fifty', intro: 'Hi', closing: 'Bye', link: LINK });
    expect(r).toMatchObject({ result: 'sent', count: 50 });
    expect(sent()).toHaveLength(1);
    expect(await requestsOf(c.clientId)).toHaveLength(50);
  });

  it('ignores a double click or refresh: the same key sends nothing the second time', async () => {
    const c = await makeClient('dupe');
    const draftIds = await store.saveDrafts(staffId, c.clientId, batch(3), randomUUID());
    const key = randomUUID();
    const args = { staffUid: staffId, clientId: c.clientId, key, draftIds, requestIds: [], subject: 'Once', intro: 'Hi', closing: 'Bye', link: LINK };
    const [a, b] = await Promise.all([store.sendChecklist(args), store.sendChecklist(args)]);
    expect([a.result, b.result].sort()).toEqual(['duplicate', 'sent']);
    expect(sent()).toHaveLength(1);
    expect(await requestsOf(c.clientId)).toHaveLength(3);
    expect(await notesOf(c.clientId)).toHaveLength(1);
  });

  it('records a failed send, publishes nothing twice, and a retry sends the same email once', async () => {
    const c = await makeClient('fail');
    const draftIds = await store.saveDrafts(staffId, c.clientId, batch(4), randomUUID());
    process.env.PORTAL_EMAIL_FAIL = '1';
    const r = await store.sendChecklist({ staffUid: staffId, clientId: c.clientId, key: randomUUID(), draftIds, requestIds: [], subject: 'Will fail', intro: 'Hi', closing: 'Bye', link: LINK });
    expect(r.result).toBe('failed');
    expect(sent()).toHaveLength(0);
    const [n] = await notesOf(c.clientId);
    expect(n.status).toBe('FAILED');
    delete process.env.PORTAL_EMAIL_FAIL;
    const [x, y] = await Promise.all([store.retryNotification(staffId, c.clientId, n.id), store.retryNotification(staffId, c.clientId, n.id)]);
    expect([x, y].sort()).toEqual(['not-retryable', 'sent']);
    expect(sent()).toHaveLength(1);
    expect(sent()[0].subject).toBe('Will fail');
    expect(await store.retryNotification(staffId, c.clientId, n.id)).toBe('not-retryable'); // already sent
    expect(await requestsOf(c.clientId)).toHaveLength(4);
  });

  it('is all or nothing: a draft from another client aborts the whole send', async () => {
    const a = await makeClient('iso-a'); const b = await makeClient('iso-b');
    const mine = await store.saveDrafts(staffId, a.clientId, batch(2), randomUUID());
    const theirs = await store.saveDrafts(staffId, b.clientId, batch(1), randomUUID());
    const r = await store.sendChecklist({ staffUid: staffId, clientId: a.clientId, key: randomUUID(), draftIds: [...mine, ...theirs], requestIds: [], subject: 'Mixed', intro: 'Hi', closing: 'Bye', link: LINK });
    expect(r.result).toBe('invalid');
    expect(sent()).toHaveLength(0);
    expect(await requestsOf(a.clientId)).toHaveLength(0);
    expect(await store.listDrafts(a.clientId)).toHaveLength(2);
    expect(await store.listDrafts(b.clientId)).toHaveLength(1);
    expect(await notesOf(a.clientId)).toHaveLength(0);
    expect(await store.deleteDrafts(staffId, a.clientId, theirs)).toBe(0); // cannot delete another client's draft
    expect(await store.publishDraftsSilently(staffId, a.clientId, theirs)).toBeNull();
  });

  it('can include already-published outstanding requests, but never another client\'s', async () => {
    const a = await makeClient('pub-a'); const b = await makeClient('pub-b');
    const live = await store.publishRowsSilently(staffId, a.clientId, batch(2), randomUUID());
    const other = await store.publishRowsSilently(staffId, b.clientId, batch(1), randomUUID());
    expect((await store.sendChecklist({ staffUid: staffId, clientId: a.clientId, key: randomUUID(), draftIds: [], requestIds: other, subject: 'x', intro: 'x', closing: 'x', link: LINK })).result).toBe('invalid');
    const ok = await store.sendChecklist({ staffUid: staffId, clientId: a.clientId, key: randomUUID(), draftIds: [], requestIds: live, subject: 'Reminder', intro: 'x', closing: 'x', link: LINK, kind: 'REMINDER' });
    expect(ok).toMatchObject({ result: 'sent', count: 2, published: 0 });
    expect(sent()).toHaveLength(1);
  });

  it('automatic reminders do nothing while the firm-wide switch is off', async () => {
    const c = await makeClient('auto-off');
    await store.publishRowsSilently(staffId, c.clientId, batch(2, '2027-01-08'), randomUUID());
    await store.setReminderSettings(staffId, c.clientId, true, [7]);
    delete process.env.REQUEST_REMINDERS_ENABLED;
    expect(await store.runAutoReminders(new Date('2027-01-01T08:00:00Z'), LINK)).toEqual({ skipped: true, sent: 0 });
    expect(sent()).toHaveLength(0);
  });

  it('when switched on, reminds once a day about outstanding items only', async () => {
    const c = await makeClient('auto-on');
    const ids = await store.publishRowsSilently(staffId, c.clientId, batch(3, '2027-01-08'), randomUUID());
    await db.update(tables.documentRequests).set({ status: 'UPLOADED' }).where(orm.eq(tables.documentRequests.id, ids[0]));
    await store.setReminderSettings(staffId, c.clientId, true, [7]);
    process.env.REQUEST_REMINDERS_ENABLED = 'true';
    try {
      const day = new Date('2027-01-01T08:00:00Z');
      const first = await store.runAutoReminders(day, LINK);
      expect(first.sent).toBeGreaterThanOrEqual(1);
      const mine = sent().filter(m => m.to === c.email);
      expect(mine).toHaveLength(1);
      expect(mine[0].html).toContain('Synthetic document 2');
      expect(mine[0].html).not.toContain('Synthetic document 1<'); // already sent in
      await store.runAutoReminders(day, LINK);
      expect(sent().filter(m => m.to === c.email)).toHaveLength(1); // same day: nothing more
    } finally { delete process.env.REQUEST_REMINDERS_ENABLED; await store.setReminderSettings(staffId, c.clientId, false, [7]); }
  });

  it('lets the client leave a note only on their own outstanding request', async () => {
    const a = await makeClient('note-a'); const b = await makeClient('note-b');
    const [mine] = await store.publishRowsSilently(staffId, a.clientId, batch(1), randomUUID());
    expect(await store.setClientNote(a.userId, b.clientId, mine, 'not mine')).toBe(false);
    expect(await store.setClientNote(a.userId, a.clientId, mine, 'I never had this account.')).toBe(true);
    const [r] = await requestsOf(a.clientId);
    expect(r.clientNote).toBe('I never had this account.');
  });

  it('manages templates: create, duplicate with a new name, archive and restore', async () => {
    const r = await store.saveTemplate(staffId, { name: `Synthetic template ${stamp}`, service: null, description: null, items: [{ title: 'A', instructions: 'a' }] });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect((await store.saveTemplate(staffId, { name: `Synthetic template ${stamp}`, service: null, description: null, items: [{ title: 'B', instructions: '' }] })).ok).toBe(false);
    const copy = await store.duplicateTemplate(staffId, r.id);
    expect((await store.getTemplate(copy!))?.name).toBe(`Synthetic template ${stamp} (copy)`);
    expect(await store.setTemplateArchived(staffId, r.id, true)).toBe(true);
    expect((await store.listTemplates()).some(t => t.id === r.id)).toBe(false);
    expect((await store.listTemplates(true)).some(t => t.id === r.id)).toBe(true);
    expect(await store.setTemplateArchived(staffId, r.id, false)).toBe(true);
  });

  it('ships the twelve starter templates from the migration', async () => {
    const names = (await store.listTemplates(true)).map(t => t.name);
    for (const n of ['IRS Streamlined Filing', 'US Individual Tax Return', 'UK Self Assessment', 'Combined US and UK Tax Returns', 'FBAR', 'FATCA (Form 8938)', 'Form 5471', 'Form 5472', 'Form 3520', 'Form 8621', 'UK Limited Company Accounts', 'Corporation Tax']) {
      expect(names).toContain(n);
    }
  });
});
