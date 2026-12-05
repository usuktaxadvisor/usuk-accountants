/**
 * Pure rules for the staff "Require client action" form, kept out of the
 * component so they can be unit-tested without a browser.
 */
export type SigFormField = 'title' | 'documents' | 'signers';
export type SigFormProblem = { field: SigFormField; message: string };

export const SIG_FORM_MESSAGES: Record<SigFormField, string> = {
  title: 'Please add a request title.',
  documents: 'Please tick at least one document.',
  signers: 'Please choose at least one signer.',
};

/** Returns only the problems that actually apply, in the order the boxes appear on the form. */
export function validateSignatureForm(input: { title: string; documentIds: string[]; signerIds: string[] }): SigFormProblem[] {
  const problems: SigFormProblem[] = [];
  if (!input.title.trim()) problems.push({ field: 'title', message: SIG_FORM_MESSAGES.title });
  if (input.signerIds.length === 0) problems.push({ field: 'signers', message: SIG_FORM_MESSAGES.signers });
  if (input.documentIds.length === 0) problems.push({ field: 'documents', message: SIG_FORM_MESSAGES.documents });
  return problems;
}

const TITLE_MAX = 160;

/**
 * Title to pre-fill when staff tick documents: the first ticked document's
 * title (in list order), cut to the title limit. Empty when nothing is ticked.
 */
export function suggestedRequestTitle(documents: Array<{ id: string; title: string }>, tickedIds: string[]): string {
  const first = documents.find(d => tickedIds.includes(d.id));
  return first ? first.title.trim().slice(0, TITLE_MAX) : '';
}

/**
 * The title box follows the ticked document until staff type their own title.
 * Once edited by hand it is never overwritten.
 */
export function nextTitle(args: { current: string; editedByStaff: boolean; suggestion: string }): string {
  return args.editedByStaff ? args.current : args.suggestion;
}
