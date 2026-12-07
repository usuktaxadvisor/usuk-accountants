import { and, eq, sql } from 'drizzle-orm';
import { db, tables } from './db';

export class ClientCreateError extends Error {
  constructor(public code: 'EMAIL_IN_USE') { super(code); }
}

/** "CL-0016" from the highest number in use. Never from a row count: deleting a client must not hand its number to the next one. */
export function nextClientRef(existingRefs: string[]): string {
  let max = 0;
  for (const r of existingRefs) { const m = /^CL-(\d+)$/.exec(r); if (m) max = Math.max(max, Number(m[1])); }
  return `CL-${String(max + 1).padStart(4, '0')}`;
}

/**
 * Creates the login, the client record and the primary membership together, or nothing at all.
 *
 * If a client login with this email already exists but belongs to no client (left behind by an earlier
 * attempt that failed part way), it is reused. An email that already belongs to a client or to staff is refused.
 */
export async function createClientRecord(input: { firstName: string; lastName: string | null; email: string; staffId: string }): Promise<{ clientId: string; clientRef: string; userId: string }> {
  const email = input.email.trim().toLowerCase();
  return db.transaction(async (tx) => {
    // One new client at a time, so two staff creating clients together cannot pick the same number.
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext('portal:new-client'))`);

    const refs = await tx.select({ r: tables.clients.clientRef }).from(tables.clients);
    const clientRef = nextClientRef(refs.map(x => x.r));

    const [existing] = await tx.select().from(tables.users).where(eq(tables.users.email, email)).limit(1);
    let userId: string;
    if (existing) {
      if (existing.role !== 'CLIENT') throw new ClientCreateError('EMAIL_IN_USE');
      const [owned] = await tx.select({ id: tables.clients.id }).from(tables.clients).where(eq(tables.clients.userId, existing.id)).limit(1);
      const [member] = await tx.select({ id: tables.clientMembers.id }).from(tables.clientMembers).where(and(eq(tables.clientMembers.userId, existing.id), eq(tables.clientMembers.status, 'ACTIVE'))).limit(1);
      if (owned || member) throw new ClientCreateError('EMAIL_IN_USE');
      await tx.update(tables.users).set({ firstName: input.firstName, lastName: input.lastName, updatedAt: new Date() }).where(eq(tables.users.id, existing.id));
      userId = existing.id;
    } else {
      const [user] = await tx.insert(tables.users).values({ email, role: 'CLIENT', status: 'INVITED', firstName: input.firstName, lastName: input.lastName }).returning({ id: tables.users.id });
      userId = user.id;
    }

    const [client] = await tx.insert(tables.clients).values({ clientRef, displayName: [input.firstName, input.lastName].filter(Boolean).join(' '), userId }).returning({ id: tables.clients.id });
    await tx.insert(tables.clientMembers).values({ clientId: client.id, userId, role: 'PRIMARY', canSign: 1, status: 'ACTIVE', addedById: input.staffId }).onConflictDoNothing();
    return { clientId: client.id, clientRef, userId };
  });
}
