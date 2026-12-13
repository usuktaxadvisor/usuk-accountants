// Pure decision logic behind the two catch-up screening tools, kept free of React so it can be tested.
// Wording shown to visitors lives in the components. Neither function decides eligibility or a penalty:
// they only route a set of answers to the result panel that is shown.

export interface StreamlinedAnswers {
  usPerson: boolean | null;
  contacted: boolean | null; // under examination, criminal investigation, or already contacted by the IRS
  willfulConcern: boolean | null; // any willfulness red flag present
  metNonResidency: boolean | null; // 330+ full days abroad and no US abode in one of the last three years
}

export type StreamlinedOutcome =
  | { kind: 'sfop' }
  | { kind: 'sdop' }
  | { kind: 'not-us-person' }
  | { kind: 'contacted' }
  | { kind: 'willful' };

export function streamlinedOutcome(s: StreamlinedAnswers): StreamlinedOutcome {
  if (s.usPerson === false) return { kind: 'not-us-person' };
  if (s.contacted === true) return { kind: 'contacted' };
  if (s.willfulConcern === true) return { kind: 'willful' };
  return s.metNonResidency ? { kind: 'sfop' } : { kind: 'sdop' };
}

export type FbarIncomeReported = 'yes' | 'no' | null;
export type FbarWillful = 'non-willful' | 'unsure' | 'willful' | null;
export type FbarRoute = 'late-fbar-reasonable-cause' | 'streamlined' | 'specialist';

export function fbarRoute(income: FbarIncomeReported, willful: FbarWillful): FbarRoute | null {
  if (!income) return null;
  if (income === 'yes') return 'late-fbar-reasonable-cause';
  if (!willful) return null;
  if (willful === 'non-willful') return 'streamlined';
  return 'specialist';
}
