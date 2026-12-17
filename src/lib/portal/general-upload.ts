import { and, asc, eq, sql } from 'drizzle-orm';
import { db, tables } from './db';
import { audit } from './audit';

/**
 * Every client always has somewhere to upload. Besides the numbered checklist, each client has one
 * standing "Other documents" request that never closes: it takes anything that is not on the list,
 * or that we asked for by email after the matching checklist item was accepted.
 *
 * It is an ordinary document request marked by its category, so uploads, the review queue, staff
 * notifications, Drive filing and the audit trail all work exactly as they do for any other request.
 * It is created the first time the client uses it, and is left out of the checklist progress count.
 */
export const GENERAL_CATEGORY = 'GENERAL_UPLOAD';
/** What the client's browser sends instead of a request id. Never a real id, so it cannot be guessed into another client's record. */
export const GENERAL_REQUEST_KEY = 'general';
export const GENERAL_TITLE = 'Other documents';
export const GENERAL_DESCRIPTION = 'Anything sent to us that was not on the document list.';

export const isGeneralRequest = (r: { category?: string | null }) => r.category === GENERAL_CATEGORY;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Turns what an upload names into the request row it belongs to, for THIS client only.
 * - a request id: returned only if that request is the client's own (any status), otherwise null;
 * - the general key: the client's standing request, created on first use.
 * A lock per client means two uploads started at the same moment still share one standing request.
 */
export async function resolveUploadRequest(clientId: string, requestKey: string, actorUid: string | null = null): Promise<{ id: string } | null> {
  if (requestKey !== GENERAL_REQUEST_KEY) {
    if (!UUID.test(requestKey)) return null;
    const [own] = await db.select({ id: tables.documentRequests.id }).from(tables.documentRequests)
      .where(and(eq(tables.documentRequests.id, requestKey), eq(tables.documentRequests.clientId, clientId))).limit(1);
    return own ?? null;
  }
  const { row, created } = await db.transaction(async tx => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`general-upload:${clientId}`}))`);
    const [found] = await tx.select({ id: tables.documentRequests.id }).from(tables.documentRequests)
      .where(and(eq(tables.documentRequests.clientId, clientId), eq(tables.documentRequests.category, GENERAL_CATEGORY)))
      .orderBy(asc(tables.documentRequests.requestedAt)).limit(1);
    if (found) return { row: found, created: false };
    // Starts as "not applicable": nothing is being asked of the client, so it never shows as outstanding
    // and is never included in a reminder. The first completed upload moves it to "submitted, to check".
    const [made] = await tx.insert(tables.documentRequests).values({
      clientId, title: GENERAL_TITLE, description: GENERAL_DESCRIPTION, category: GENERAL_CATEGORY, status: 'NOT_APPLICABLE',
    }).returning({ id: tables.documentRequests.id });
    return { row: made, created: true };
  });
  if (created) await audit(actorUid, 'GENERAL_UPLOAD_OPENED', { targetType: 'request', targetId: row.id, meta: { clientId } });
  return row;
}
