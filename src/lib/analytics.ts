/**
 * Analytics helper. Wraps GA4 (gtag) with typed conversion events so the
 * conversion funnel is measurable end-to-end. Safe to call on the server or
 * before gtag loads — calls are no-ops until GA is ready.
 */

import { getAttribution, type Attribution } from '@/lib/attribution';

type GtagArgs =
  | ['event', string, Record<string, unknown>?]
  | ['config', string, Record<string, unknown>?]
  | ['js', Date];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagArgs) => void;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';

/** True only when the visitor has accepted analytics in the cookie banner. */
export function analyticsAllowed(): boolean {
  try { return window.localStorage.getItem('usuk-consent-v1') === 'granted'; } catch { return false; }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  // Without consent nothing is recorded at all, not even queued in the page, so an
  // event can never be sent later if the visitor changes their mind mid-visit.
  if (!analyticsAllowed()) return;
  if (typeof window.gtag !== 'function') {
    // Queue into dataLayer if gtag hasn't initialised yet.
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
    return;
  }
  window.gtag('event', event, params);
}

/* ---- Named conversion events (one place, consistent naming) ---- */

export const analytics = {
  bookingStarted: (source: string) =>
    track('booking_started', { source }),

  bookingStep: (step: number, label: string) =>
    track('booking_step', { step, label }),

  bookingOutboundClick: (tier: 'individual' | 'business', source: string) =>
    track('booking_outbound_click', { consultation_type: tier, source }),

  bookingEmbedLoaded: (tier: 'individual' | 'business') =>
    track('booking_embed_loaded', { consultation_type: tier }),

  bookingCompleted: (situation?: string, tier: 'individual' | 'business' = 'individual') =>
    track('generate_lead', {
      lead_type: 'booking',
      consultation_type: tier,
      situation,
      value: tier === 'business' ? 550 : 350,
      currency: 'GBP',
    }),

  // Attribution values are page paths and a fixed channel name only. No name, email,
  // phone number or message text is ever passed to analytics.
  contactSubmitted: (situation?: string, source?: string, attr?: Attribution) =>
    track('generate_lead', {
      lead_type: 'contact', situation, source, value: 1, currency: 'GBP',
      landing_page: attr?.landing ?? 'unknown',
      previous_page: attr?.previous ?? 'unknown',
      traffic_channel: attr?.channel ?? 'unknown',
    }),

  leadCaptured: (source: string) =>
    track('generate_lead', { lead_type: 'lead_magnet', source }),

  newsletterSubscribed: (source: string) =>
    track('newsletter_subscribe', { source }),

  ctaClicked: (label: string, location: string) =>
    track('cta_click', { cta_label: label, cta_location: location }),

  calculatorUsed: (calculator: string) =>
    track('calculator_used', { calculator }),

  phoneClicked: (region: 'uk' | 'us') =>
    track('phone_click', { region }),
};

/**
 * POST a lead to the API and fire the matching conversion event.
 * Returns { ok } — callers update UI to the success state on ok.
 */
export async function submitLead(payload: {
  type: 'contact' | 'booking' | 'lead' | 'newsletter';
  name?: string;
  email?: string;
  phone?: string;
  situation?: string;
  message?: string;
  source?: string;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    const page = typeof window !== 'undefined' ? window.location.pathname.slice(0, 200) : undefined;
    const attr = typeof window !== 'undefined' ? getAttribution() : {};
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, page, landing: attr.landing, previous: attr.previous, channel: attr.channel, campaign: attr.campaign }),
    });
    const data = await res.json().catch(() => ({ ok: false }));

    if (data.ok) {
      if (payload.type === 'booking') {
        const tier = payload.source?.includes('business') ? 'business' : 'individual';
        analytics.bookingCompleted(payload.situation, tier);
      }
      else if (payload.type === 'contact') analytics.contactSubmitted(payload.situation, payload.source, attr);
      else if (payload.type === 'lead') analytics.leadCaptured(payload.source ?? 'unknown');
      else if (payload.type === 'newsletter') analytics.newsletterSubscribed(payload.source ?? 'footer');
    }
    return { ok: !!data.ok, error: data.error };
  } catch {
    return { ok: false, error: 'Network error. Please try again.' };
  }
}
