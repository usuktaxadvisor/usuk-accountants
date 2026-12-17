import { describe, it, expect, vi } from 'vitest';

// The module under test imports the database client; these tests only use its pure parts.
vi.mock('@/lib/portal/db', () => ({ db: {}, tables: {} }));

import { GENERAL_CATEGORY, GENERAL_REQUEST_KEY, isGeneralRequest } from '@/lib/portal/general-upload';

describe('the standing "Other documents" request', () => {
  it('is recognised by its category only', () => {
    expect(isGeneralRequest({ category: GENERAL_CATEGORY })).toBe(true);
    expect(isGeneralRequest({ category: null })).toBe(false);
    expect(isGeneralRequest({ category: 'other' })).toBe(false);
    expect(isGeneralRequest({})).toBe(false);
  });
  it('uses a browser key that can never be a real request id', () => {
    expect(GENERAL_REQUEST_KEY).not.toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
  });
});
