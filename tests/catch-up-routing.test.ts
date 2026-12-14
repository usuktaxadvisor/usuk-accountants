import { describe, it, expect } from 'vitest';
import { streamlinedOutcome, fbarRoute, type StreamlinedAnswers } from '../src/lib/catch-up-routing';

const base: StreamlinedAnswers = { usPerson: true, contacted: false, willfulConcern: false, metNonResidency: true };

describe('Streamlined eligibility checker routing', () => {
  it('routes a non-wilful US person abroad to the foreign procedures', () => {
    expect(streamlinedOutcome(base)).toEqual({ kind: 'sfop' });
  });
  it('routes to the domestic procedures when the 330-day test is not met', () => {
    expect(streamlinedOutcome({ ...base, metNonResidency: false })).toEqual({ kind: 'sdop' });
  });
  it('treats an unanswered residence question as not met, never as the foreign route', () => {
    expect(streamlinedOutcome({ ...base, metNonResidency: null })).toEqual({ kind: 'sdop' });
  });
  it('stops at the first gate for someone who is not a US person', () => {
    expect(streamlinedOutcome({ usPerson: false, contacted: true, willfulConcern: true, metNonResidency: true })).toEqual({ kind: 'not-us-person' });
  });
  it('never shows a positive result once the IRS has made contact', () => {
    expect(streamlinedOutcome({ ...base, contacted: true })).toEqual({ kind: 'contacted' });
    expect(streamlinedOutcome({ ...base, contacted: true, willfulConcern: true })).toEqual({ kind: 'contacted' });
  });
  it('never shows a positive result where there is a wilfulness concern', () => {
    expect(streamlinedOutcome({ ...base, willfulConcern: true })).toEqual({ kind: 'willful' });
    expect(streamlinedOutcome({ ...base, willfulConcern: true, metNonResidency: false })).toEqual({ kind: 'willful' });
  });
  it('gives a positive result only when every gate is passed', () => {
    const bools = [true, false];
    for (const usPerson of bools) for (const contacted of bools) for (const willfulConcern of bools) for (const metNonResidency of bools) {
      const kind = streamlinedOutcome({ usPerson, contacted, willfulConcern, metNonResidency }).kind;
      const positive = kind === 'sfop' || kind === 'sdop';
      expect(positive).toBe(usPerson && !contacted && !willfulConcern);
      if (kind === 'sfop') expect(metNonResidency).toBe(true);
    }
  });
});

describe('Delinquent FBAR estimator routing', () => {
  it('shows nothing until the first question is answered', () => {
    expect(fbarRoute(null, null)).toBeNull();
    expect(fbarRoute(null, 'non-willful')).toBeNull();
  });
  it('routes reported income to late FBARs with reasonable cause, whatever the second answer', () => {
    expect(fbarRoute('yes', null)).toBe('late-fbar-reasonable-cause');
    expect(fbarRoute('yes', 'willful')).toBe('late-fbar-reasonable-cause');
  });
  it('waits for the second answer when income was not reported', () => {
    expect(fbarRoute('no', null)).toBeNull();
  });
  it('routes unreported income with non-wilful conduct to Streamlined', () => {
    expect(fbarRoute('no', 'non-willful')).toBe('streamlined');
  });
  it('routes wilful or unsure answers to a specialist, never to Streamlined', () => {
    expect(fbarRoute('no', 'willful')).toBe('specialist');
    expect(fbarRoute('no', 'unsure')).toBe('specialist');
  });
});

describe('catch-up routing invariants across every answer combination', () => {
  const tri = [true, false, null] as const;
  it('never shows a Streamlined route when a gate fails', () => {
    for (const usPerson of tri) for (const contacted of tri) for (const willfulConcern of tri) for (const metNonResidency of tri) {
      const o = streamlinedOutcome({ usPerson, contacted, willfulConcern, metNonResidency });
      if (usPerson === false) expect(o.kind).toBe('not-us-person');
      if (usPerson !== false && contacted === true) expect(o.kind).toBe('contacted');
      if (usPerson !== false && contacted !== true && willfulConcern === true) expect(o.kind).toBe('willful');
      if (o.kind === 'sfop') {
        expect(usPerson).not.toBe(false);
        expect(contacted).not.toBe(true);
        expect(willfulConcern).not.toBe(true);
        expect(metNonResidency).toBe(true);
      }
      if (o.kind === 'sdop') expect(metNonResidency).not.toBe(true);
    }
  });
  it('never routes a possibly willful or unsure case to self-filing', () => {
    for (const income of ['yes', 'no', null] as const) for (const willful of ['non-willful', 'unsure', 'willful', null] as const) {
      const r = fbarRoute(income, willful);
      if (income === null) expect(r).toBeNull();
      if (income === 'yes') expect(r).toBe('late-fbar-reasonable-cause');
      if (income === 'no' && willful === null) expect(r).toBeNull();
      if (income === 'no' && (willful === 'unsure' || willful === 'willful')) expect(r).toBe('specialist');
      if (income === 'no' && willful === 'non-willful') expect(r).toBe('streamlined');
    }
  });
});
