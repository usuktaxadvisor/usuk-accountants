import { describe, it, expect } from 'vitest';
import { signingNameOf, validateLegalName, signingNameChanged, typedNameMismatch } from '@/lib/portal/esign';

describe('legal signing name', () => {
  it('keeps the old behaviour until a legal name is recorded', () => {
    expect(signingNameOf({ firstName: 'Kaitie', lastName: 'Howard', legalName: null })).toBe('Kaitie Howard');
    expect(signingNameOf({ firstName: 'Kaitie', lastName: 'Howard' })).toBe('Kaitie Howard');
    expect(signingNameOf({ firstName: 'Kaitie', lastName: 'Howard', legalName: '   ' })).toBe('Kaitie Howard');
  });

  it('uses the legal name once staff record one, and leaves the display name alone', () => {
    const u = { firstName: 'Kaitie', lastName: 'Howard', legalName: 'Kaitlyn Marie Howard' };
    expect(signingNameOf(u)).toBe('Kaitlyn Marie Howard');
    expect([u.firstName, u.lastName].join(' ')).toBe('Kaitie Howard');
  });

  it('accepts the legal name with or without the middle name, and rejects the old first name', () => {
    const legal = 'Kaitlyn Marie Howard';
    expect(typedNameMismatch('Kaitlyn Marie Howard', legal)).toBeNull();
    expect(typedNameMismatch('Kaitlyn Howard', legal)).toBeNull();
    expect(typedNameMismatch('kaitlyn m howard', legal)).toBeNull();
    expect(typedNameMismatch('Kaitie Howard', legal)).not.toBeNull();
    expect(typedNameMismatch('Kaitlyn Hanaway', legal)).not.toBeNull();
    // Before the correction, the reverse was true: this is the case that blocked the client.
    expect(typedNameMismatch('Kaitlyn Howard', 'Kaitie Howard')).not.toBeNull();
  });

  it('validates what staff type', () => {
    expect(validateLegalName('  Kaitlyn   Marie  Howard ')).toEqual({ ok: true, value: 'Kaitlyn Marie Howard' });
    expect(validateLegalName("Seán O'Brien-Smith")).toEqual({ ok: true, value: "Seán O'Brien-Smith" });
    expect(validateLegalName('')).toEqual({ ok: true, value: null });
    expect(validateLegalName(null)).toEqual({ ok: true, value: null });
    expect(validateLegalName('Kaitlyn').ok).toBe(false);
    expect(validateLegalName('Kaitlyn Howard 2').ok).toBe(false);
    expect(validateLegalName('<b>Kaitlyn Howard</b>').ok).toBe(false);
    expect(validateLegalName('x'.repeat(60) + ' ' + 'y'.repeat(70)).ok).toBe(false);
    expect(validateLegalName(42).ok).toBe(false);
  });

  it('spots a request frozen in an old name, ignoring case, spacing and accents', () => {
    expect(signingNameChanged('Kaitie Howard', 'Kaitlyn Marie Howard')).toBe(true);
    expect(signingNameChanged('Kaitlyn Marie Howard', 'kaitlyn  marie howard')).toBe(false);
    expect(signingNameChanged('Sean OBrien', 'Seán OBrien')).toBe(false);
    expect(signingNameChanged('Jane Smith', 'Jane Smith')).toBe(false);
  });
});
