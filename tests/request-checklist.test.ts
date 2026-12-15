import { describe, it, expect } from 'vitest';
import {
  parseBatch, progress, isIdempotencyKey, daysUntil, remindersDue, commonDueDate, defaultChecklistText, parseDay, MAX_BATCH,
} from '@/lib/portal/request-checklist';
import { checklistEmailHtml } from '@/lib/portal/email';

const rows = (n: number, extra: Record<string, unknown> = {}) => JSON.stringify(Array.from({ length: n }, (_, i) => ({ title: `Document ${i + 1}`, instructions: `Instructions ${i + 1}`, ...extra })));

describe('parseBatch', () => {
  it('accepts nine requests and keeps their order', () => {
    const r = parseBatch(rows(9));
    expect(r.ok).toBe(true);
    if (r.ok) { expect(r.rows).toHaveLength(9); expect(r.rows[8].title).toBe('Document 9'); }
  });
  it('accepts fifty requests, and up to the limit, but no more', () => {
    expect(parseBatch(rows(50)).ok).toBe(true);
    expect(parseBatch(rows(MAX_BATCH)).ok).toBe(true);
    expect(parseBatch(rows(MAX_BATCH + 1)).ok).toBe(false);
  });
  it('applies the common due date only where a row has none of its own', () => {
    const r = parseBatch(JSON.stringify([{ title: 'A' }, { title: 'B', deadline: '2027-02-01' }]), '2027-01-08');
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.rows[0].deadline?.toISOString().slice(0, 10)).toBe('2027-01-08');
      expect(r.rows[1].deadline?.toISOString().slice(0, 10)).toBe('2027-02-01');
    }
  });
  it('drops blank rows and rejects bad dates or bad input as a whole', () => {
    const r = parseBatch(JSON.stringify([{ title: '  ' }, { title: 'Real' }]));
    expect(r.ok && r.rows.length).toBe(1);
    expect(parseBatch(JSON.stringify([{ title: 'A', deadline: '2027-02-30' }])).ok).toBe(false);
    expect(parseBatch('not json').ok).toBe(false);
    expect(parseBatch(JSON.stringify([])).ok).toBe(false);
    expect(parseBatch(rows(2), 'nonsense').ok).toBe(false);
    expect(parseBatch(JSON.stringify([{ title: 'x'.repeat(201) }])).ok).toBe(false);
  });
});

describe('statuses, progress and reminder timing', () => {
  it('counts accepted and not-applicable items as complete', () => {
    expect(progress(['REQUESTED', 'COMPLETED', 'NOT_APPLICABLE', 'UPLOADED', 'PARTIAL', 'RECEIVED', 'UNDER_REVIEW', 'COMPLETED', 'REQUESTED']))
      .toEqual({ total: 9, completed: 3, pct: 33 });
  });
  it('picks only outstanding items whose due date is exactly a chosen offset away', () => {
    const today = new Date('2027-01-01T09:00:00Z');
    const at = (d: string) => new Date(`${d}T12:00:00Z`);
    const items = [
      { id: 1, status: 'REQUESTED', deadline: at('2027-01-08') },   // 7 days before
      { id: 2, status: 'PARTIAL', deadline: at('2027-01-04') },     // 3 days before
      { id: 3, status: 'UNDER_REVIEW', deadline: at('2027-01-01') },// on the day
      { id: 4, status: 'REQUESTED', deadline: at('2026-12-29') },   // 3 days after
      { id: 5, status: 'UPLOADED', deadline: at('2027-01-08') },    // sent in: never reminded
      { id: 6, status: 'COMPLETED', deadline: at('2027-01-01') },   // done: never reminded
      { id: 7, status: 'REQUESTED', deadline: at('2027-01-05') },   // 4 days: not an offset
      { id: 8, status: 'REQUESTED', deadline: null },
    ];
    expect(remindersDue(items, [7, 3, 0, -3], today).map(i => i.id)).toEqual([1, 2, 3, 4]);
    expect(remindersDue(items, [0], today).map(i => i.id)).toEqual([3]);
    expect(daysUntil(at('2027-01-08'), today)).toBe(7);
  });
  it('finds a shared due date only when every item has the same one', () => {
    const a = parseDay('2027-01-08')!; const b = parseDay('2027-01-09')!;
    expect(commonDueDate([{ deadline: a }, { deadline: a }])?.toISOString().slice(0, 10)).toBe('2027-01-08');
    expect(commonDueDate([{ deadline: a }, { deadline: b }])).toBeNull();
    expect(commonDueDate([{ deadline: a }, { deadline: null }])).toBeNull();
  });
  it('accepts only well-formed idempotency keys', () => {
    expect(isIdempotencyKey('2f6c1c8e-7a4b-4c2d-9a51-0d6f2b1e3a77')).toBe(true);
    expect(isIdempotencyKey("x' or 1=1")).toBe(false);
    expect(isIdempotencyKey('short')).toBe(false);
  });
});

describe('the consolidated checklist email', () => {
  const html = checklistEmailHtml({
    firstName: 'Alex', intro: 'Intro line one.\n\nIntro two.', closing: 'Closing words.', link: 'https://example.com/portal',
    items: Array.from({ length: 9 }, (_, i) => ({ title: `Item ${i + 1}`, due: '8 January 2027' })), commonDue: '8 January 2027',
  });
  it('lists every item once, with the shared due date shown once', () => {
    for (let i = 1; i <= 9; i++) expect(html).toContain(`Item ${i}<`);
    expect(html.match(/Requested by/g)).toHaveLength(1);
    expect(html).toContain('Access your secure client portal');
  });
  it('escapes anything typed by staff, so it cannot inject markup', () => {
    const h = checklistEmailHtml({ firstName: '<b>x</b>', intro: '<script>alert(1)</script>', closing: 'ok', link: 'https://e.com', items: [{ title: 'A & B <i>', due: null }], commonDue: null });
    expect(h).not.toContain('<script>');
    expect(h).toContain('&lt;script&gt;');
    expect(h).toContain('A &amp; B &lt;i&gt;');
  });
  it('has sensible default wording that names the engagement', () => {
    const t = defaultChecklistText('IRS Streamlined filing 2023–2025');
    expect(t.subject).toBe('Documents required – IRS Streamlined filing 2023–2025');
    expect(t.intro).toContain('secure client portal');
  });
});
