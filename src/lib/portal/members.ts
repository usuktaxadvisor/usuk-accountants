import { and, asc, eq } from 'drizzle-orm';
import { db, tables } from './db';
import { signingNameOf, signingNameChanged } from './esign';

/**
 * Client membership helpers — the ONLY way code should answer "does user U belong to client C?".
 * Backward compatible: a client whose membership rows are missing (should not happen after migration 0003's
 * backfill) still resolves through clients.user_id, so no existing login can break.
 */
export type MemberRole = 'PRIMARY' | 'JOINT' | 'DIRECTOR' | 'CONTACT' | 'MEMBER';
export const MEMBER_ROLES: MemberRole[] = ['PRIMARY', 'JOINT', 'DIRECTOR', 'CONTACT', 'MEMBER'];
export const MEMBER_ROLE_LABEL: Record<MemberRole, string> = { PRIMARY: 'Primary contact', JOINT: 'Joint client (e.g. spouse)', DIRECTOR: 'Director / officer', CONTACT: 'Authorised contact', MEMBER: 'Member' };

export type MemberRow = typeof tables.clientMembers.$inferSelect;
export type MemberWithUser = MemberRow & { email: string; firstName: string | null; lastName: string | null; userStatus: string; fullName: string; legalName: string | null; signingName: string };

/** The client this user may act for (ACTIVE membership first, then the legacy clients.user_id link). */
export async function clientIdForUser(userId: string): Promise<string | null> {
  const [m] = await db.select({ clientId: tables.clientMembers.clientId }).from(tables.clientMembers)
    .where(and(eq(tables.clientMembers.userId, userId), eq(tables.clientMembers.status, 'ACTIVE'))).limit(1);
  if (m) return m.clientId;
  const [c] = await db.select({ id: tables.clients.id }).from(tables.clients).where(eq(tables.clients.userId, userId)).limit(1);
  return c?.id ?? null;
}

/** ACTIVE membership of this user on this client, or null (legacy primary link counts as PRIMARY). */
export async function getMembership(clientId: string, userId: string): Promise<{ role: MemberRole; canSign: boolean } | null> {
  const [m] = await db.select().from(tables.clientMembers)
    .where(and(eq(tables.clientMembers.clientId, clientId), eq(tables.clientMembers.userId, userId), eq(tables.clientMembers.status, 'ACTIVE'))).limit(1);
  if (m) return { role: m.role as MemberRole, canSign: m.canSign === 1 };
  const [c] = await db.select({ id: tables.clients.id }).from(tables.clients).where(and(eq(tables.clients.id, clientId), eq(tables.clients.userId, userId))).limit(1);
  return c ? { role: 'PRIMARY', canSign: true } : null;
}

/**
 * May this portal user create client approval/signature evidence for this client?
 * Requires an ACTIVE membership with can_sign (the legacy primary link counts). View-only contacts
 * (can_sign = false) may see status and documents but can never approve, acknowledge or sign —
 * in the e-sign flow AND in the older document-review response (owner decision, 28 Sep 2026).
 */
export async function canClientApprove(clientId: string, userId: string): Promise<boolean> {
  const m = await getMembership(clientId, userId);
  return !!m && m.canSign;
}

export async function listMembers(clientId: string): Promise<MemberWithUser[]> {
  const rows = await db.select({ m: tables.clientMembers, email: tables.users.email, firstName: tables.users.firstName, lastName: tables.users.lastName, legalName: tables.users.legalName, userStatus: tables.users.status })
    .from(tables.clientMembers).innerJoin(tables.users, eq(tables.users.id, tables.clientMembers.userId))
    .where(eq(tables.clientMembers.clientId, clientId)).orderBy(asc(tables.clientMembers.createdAt));
  return rows.map(r => ({ ...r.m, email: r.email, firstName: r.firstName, lastName: r.lastName, userStatus: r.userStatus, fullName: [r.firstName, r.lastName].filter(Boolean).join(' ') || r.email, legalName: r.legalName, signingName: signingNameOf(r) }));
}

/** Members who may be signers: ACTIVE membership, can_sign, and a CLIENT user that is not suspended/deactivated. */
export async function listSigningMembers(clientId: string): Promise<MemberWithUser[]> {
  return (await listMembers(clientId)).filter(m => m.status === 'ACTIVE' && m.canSign === 1 && (m.userStatus === 'ACTIVE' || m.userStatus === 'INVITED'));
}

/** Creates the PRIMARY membership for a freshly created client (used by the new-client flow). */
export async function ensurePrimaryMembership(clientId: string, userId: string, addedById: string | null): Promise<void> {
  await db.insert(tables.clientMembers).values({ clientId, userId, role: 'PRIMARY', canSign: 1, status: 'ACTIVE', addedById }).onConflictDoNothing();
}

/** The name this user signs in right now (legal name if staff recorded one, otherwise first + last name). */
export async function currentSigningName(userId: string): Promise<string> {
  const [u] = await db.select({ legalName: tables.users.legalName, firstName: tables.users.firstName, lastName: tables.users.lastName }).from(tables.users).where(eq(tables.users.id, userId)).limit(1);
  return u ? signingNameOf(u) : '';
}

const OPEN_SIGNATURE_STATUSES = ['DRAFT', 'AWAITING_CLIENT', 'VIEWED', 'PARTIALLY_SIGNED'] as const;

/**
 * Open signature requests on this client where this person has not finished and the name frozen on the
 * request is no longer the name they sign in. These cannot be signed; staff must withdraw and reissue them.
 */
export async function outdatedOpenRequestsFor(clientId: string, userId: string): Promise<Array<{ id: string; title: string; nameOnRequest: string }>> {
  const current = await currentSigningName(userId);
  const rows = await db.select({ id: tables.signatureRequests.id, title: tables.signatureRequests.title, status: tables.signatureRequests.status, action: tables.signatureRequests.action, name: tables.signatureSigners.fullName, signerStatus: tables.signatureSigners.status })
    .from(tables.signatureSigners).innerJoin(tables.signatureRequests, eq(tables.signatureRequests.id, tables.signatureSigners.requestId))
    .where(and(eq(tables.signatureSigners.userId, userId), eq(tables.signatureSigners.clientId, clientId)));
  return rows.filter(r => (OPEN_SIGNATURE_STATUSES as readonly string[]).includes(r.status) && r.action !== 'APPROVAL' && !['SIGNED', 'DECLINED'].includes(r.signerStatus) && signingNameChanged(r.name, current))
    .map(r => ({ id: r.id, title: r.title, nameOnRequest: r.name }));
}
