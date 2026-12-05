import { describe, it, expect } from 'vitest';
import { validateSignatureForm, suggestedRequestTitle, nextTitle, SIG_FORM_MESSAGES } from '@/lib/portal/signature-form';

const docs = [{ id: 'a', title: 'Draft pack for your approval' }, { id: 'b', title: '  FBAR schedule 2020 to 2025  ' }];

describe('signature request form: validation shows only the problem that applies', () => {
  it('no title, document ticked: only the title message', () => {
    const p = validateSignatureForm({ title: '   ', documentIds: ['a'], signerIds: ['u1'] });
    expect(p).toEqual([{ field: 'title', message: 'Please add a request title.' }]);
  });
  it('title present, no document ticked: only the document message', () => {
    const p = validateSignatureForm({ title: 'FBAR', documentIds: [], signerIds: ['u1'] });
    expect(p).toEqual([{ field: 'documents', message: 'Please tick at least one document.' }]);
  });
  it('both missing: both lines, title first', () => {
    const p = validateSignatureForm({ title: '', documentIds: [], signerIds: ['u1'] });
    expect(p.map(x => x.field)).toEqual(['title', 'documents']);
    expect(p.map(x => x.message)).toEqual([SIG_FORM_MESSAGES.title, SIG_FORM_MESSAGES.documents]);
  });
  it('no signer is reported on its own, not as a title or document problem', () => {
    const p = validateSignatureForm({ title: 'FBAR', documentIds: ['a'], signerIds: [] });
    expect(p).toEqual([{ field: 'signers', message: SIG_FORM_MESSAGES.signers }]);
  });
  it('a complete form has no problems', () => {
    expect(validateSignatureForm({ title: 'FBAR', documentIds: ['b'], signerIds: ['u1'] })).toEqual([]);
  });
});

describe('signature request form: title follows the ticked document', () => {
  it('uses the first ticked document in list order, trimmed', () => {
    expect(suggestedRequestTitle(docs, ['b'])).toBe('FBAR schedule 2020 to 2025');
    expect(suggestedRequestTitle(docs, ['b', 'a'])).toBe('Draft pack for your approval');
  });
  it('is empty when nothing is ticked', () => {
    expect(suggestedRequestTitle(docs, [])).toBe('');
  });
  it('is cut to the 160 character title limit', () => {
    expect(suggestedRequestTitle([{ id: 'x', title: 'T'.repeat(300) }], ['x'])).toHaveLength(160);
  });
  it('fills the box until staff type their own title, then never overwrites it', () => {
    expect(nextTitle({ current: '', editedByStaff: false, suggestion: 'FBAR schedule' })).toBe('FBAR schedule');
    expect(nextTitle({ current: 'My own title', editedByStaff: true, suggestion: 'FBAR schedule' })).toBe('My own title');
    expect(nextTitle({ current: 'FBAR schedule', editedByStaff: false, suggestion: '' })).toBe('');
  });
});
