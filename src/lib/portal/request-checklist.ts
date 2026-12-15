/**
 * Pure rules for document checklists: statuses, batch validation, progress, reminder timing and the
 * default email wording. No database or network access, so every rule here is unit-tested directly.
 */

export type ChecklistStatus =
  | 'REQUESTED' | 'PARTIAL' | 'UPLOADED' | 'RECEIVED' | 'UNDER_REVIEW' | 'COMPLETED' | 'NOT_APPLICABLE';

/** Still needs something from the client. */
export const OUTSTANDING: ChecklistStatus[] = ['REQUESTED', 'PARTIAL', 'UNDER_REVIEW'];
/** Sent in by the client and waiting for, or with, our team. */
export const WITH_TEAM: ChecklistStatus[] = ['UPLOADED', 'RECEIVED'];
/** Finished: accepted, or agreed not to be needed. */
export const DONE: ChecklistStatus[] = ['COMPLETED', 'NOT_APPLICABLE'];

export const isOutstanding = (s: string) => (OUTSTANDING as string[]).includes(s);
export const isDone = (s: string) => (DONE as string[]).includes(s);

export const MAX_BATCH = 100;
export const MAX_TITLE = 200;
export const MAX_INSTRUCTIONS = 2000;

export type BatchRow = { title: string; instructions: string | null; deadline: Date | null };
export type ParsedBatch = { ok: true; rows: BatchRow[] } | { ok: false; error: string };

/** 'YYYY-MM-DD' → noon UTC on that day (so the date never shifts with time zones), else null. */
export function parseDay(v: unknown): Date | null {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return null;
  const d = new Date(`${v}T12:00:00Z`);
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v ? null : d;
}

/**
 * Validates a batch sent from the staff editor. Every row needs a title. A row without its own due date
 * takes the common date, if one is given. Rejects the whole batch on any bad row, so nothing is half-created.
 */
export function parseBatch(raw: string, commonDue?: string): ParsedBatch {
  let data: unknown;
  try { data = JSON.parse(raw); } catch { return { ok: false, error: 'The list could not be read. Please try again.' }; }
  if (!Array.isArray(data)) return { ok: false, error: 'The list could not be read. Please try again.' };
  const rows = data.filter(r => r && typeof r === 'object' && String((r as { title?: unknown }).title ?? '').trim() !== '');
  if (rows.length === 0) return { ok: false, error: 'Add at least one document with a title.' };
  if (rows.length > MAX_BATCH) return { ok: false, error: `A batch can hold up to ${MAX_BATCH} requests.` };
  const common = commonDue ? parseDay(commonDue) : null;
  if (commonDue && !common) return { ok: false, error: 'The common due date is not a valid date.' };
  const out: BatchRow[] = [];
  for (const [i, r] of rows.entries()) {
    const row = r as { title?: unknown; instructions?: unknown; deadline?: unknown };
    const title = String(row.title ?? '').trim();
    if (title.length > MAX_TITLE) return { ok: false, error: `Request ${i + 1}: the title is longer than ${MAX_TITLE} characters.` };
    const instructions = String(row.instructions ?? '').trim();
    if (instructions.length > MAX_INSTRUCTIONS) return { ok: false, error: `Request ${i + 1}: the instructions are longer than ${MAX_INSTRUCTIONS} characters.` };
    const own = typeof row.deadline === 'string' && row.deadline ? parseDay(row.deadline) : null;
    if (typeof row.deadline === 'string' && row.deadline && !own) return { ok: false, error: `Request ${i + 1}: the due date is not a valid date.` };
    out.push({ title, instructions: instructions || null, deadline: own ?? common });
  }
  return { ok: true, rows: out };
}

/** Client progress: requirements finished out of all requirements. */
export function progress(statuses: string[]) {
  const total = statuses.length;
  const completed = statuses.filter(isDone).length;
  return { total, completed, pct: total ? Math.round((completed / total) * 100) : 0 };
}

/** A key from the staff form that marks one intended send. Same key twice → the second is ignored. */
export const isIdempotencyKey = (k: unknown): k is string => typeof k === 'string' && /^[A-Za-z0-9:_-]{8,120}$/.test(k);

/** Whole days from `today` to `due`, both taken as calendar dates in UTC. */
export function daysUntil(due: Date, today: Date): number {
  const a = Date.UTC(due.getUTCFullYear(), due.getUTCMonth(), due.getUTCDate());
  const b = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  return Math.round((a - b) / 86_400_000);
}

export const REMINDER_OFFSETS = [7, 3, 0, -3] as const;
export const REMINDER_OFFSET_LABEL: Record<number, string> = { 7: '7 days before', 3: '3 days before', 0: 'On the due date', [-3]: '3 days after' };

/** Outstanding items whose due date is exactly one of the chosen offsets away today. */
export function remindersDue<T extends { status: string; deadline: Date | null }>(items: T[], offsets: number[], today: Date): T[] {
  return items.filter(i => isOutstanding(i.status) && i.deadline && offsets.includes(daysUntil(i.deadline, today)));
}

/** If every item shares one due date, that date; otherwise null (the email then shows a date per item). */
export function commonDueDate(items: Array<{ deadline: Date | null }>): Date | null {
  if (items.length === 0 || items.some(i => !i.deadline)) return null;
  const day = items[0].deadline!.toISOString().slice(0, 10);
  return items.every(i => i.deadline!.toISOString().slice(0, 10) === day) ? items[0].deadline : null;
}

export function defaultChecklistText(engagementTitle: string | null) {
  const what = engagementTitle ? `the ${engagementTitle} engagement` : 'your tax work with us';
  return {
    subject: engagementTitle ? `Documents required – ${engagementTitle}` : 'Documents required for your tax work',
    intro: `We have prepared your document checklist for ${what}.\n\nPlease log in to your secure client portal to review the requested information and upload your documents.`,
    closing: 'You can upload your documents individually as they become available. If anything is unavailable or you are unsure what to provide, please let us know.',
  };
}

export const longDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
