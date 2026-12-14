/**
 * Enquiry attribution: which page a visitor arrived on and which page they were on
 * before the form. Held in memory only for the life of the open tab. Nothing is
 * written to cookies, localStorage or sessionStorage, and nothing is sent anywhere
 * until the visitor submits a form to our own server.
 *
 * Only clean internal page paths are kept. Query strings, fragments, portal and API
 * paths are dropped, so no personal data can travel in an attribution value.
 */

export type Channel = 'direct' | 'organic_search' | 'ai_assistant' | 'social' | 'referral' | 'paid' | 'unknown';

export interface Attribution {
  /** First page viewed in this tab. */
  landing?: string;
  /** Page viewed immediately before the one the form was sent from. */
  previous?: string;
  channel?: Channel;
  /** utm_source / utm_medium / utm_campaign, if present on arrival and well formed. */
  campaign?: string;
}

const PATH_RE = /^\/[a-z0-9\-/]{0,119}$/;
const BLOCKED_PREFIXES = ['/portal', '/api', '/_next'];

/** Returns a safe internal path, or undefined if the value is not one. */
export function cleanPath(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const path = value.split('?')[0].split('#')[0].toLowerCase();
  if (!PATH_RE.test(path)) return undefined;
  if (BLOCKED_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`))) return undefined;
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

const CHANNELS: Channel[] = ['direct', 'organic_search', 'ai_assistant', 'social', 'referral', 'paid', 'unknown'];
export function cleanChannel(value: unknown): Channel | undefined {
  return typeof value === 'string' && (CHANNELS as string[]).includes(value) ? (value as Channel) : undefined;
}

const UTM_RE = /^[a-z0-9_.\-]{1,40}$/i;
/** Builds "source / medium / campaign" from well-formed utm parameters only. */
export function cleanCampaign(search: string): string | undefined {
  let params: URLSearchParams;
  try { params = new URLSearchParams(search); } catch { return undefined; }
  const parts = ['utm_source', 'utm_medium', 'utm_campaign']
    .map((k) => params.get(k))
    .filter((v): v is string => !!v && UTM_RE.test(v));
  return parts.length ? parts.join(' / ').toLowerCase() : undefined;
}
/** Re-validates a campaign string received by the server. */
export function cleanCampaignValue(value: unknown): string | undefined {
  if (typeof value !== 'string' || value.length > 130) return undefined;
  const parts = value.split(' / ');
  return parts.length >= 1 && parts.length <= 3 && parts.every((p) => UTM_RE.test(p)) ? value.toLowerCase() : undefined;
}

const SEARCH = /(^|\.)(google|bing|duckduckgo|yahoo|ecosia|yandex|baidu)\.[a-z.]+$|(^|\.)search\.brave\.com$/;
const AI = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|copilot\.microsoft\.com|gemini\.google\.com)$/;
const SOCIAL = /(^|\.)(linkedin\.com|lnkd\.in|facebook\.com|instagram\.com|x\.com|t\.co|twitter\.com|reddit\.com|pinterest\.[a-z.]+|youtube\.com)$/;

/** Classifies where the visit came from. Only the referrer's host name is read. */
export function channelFor(referrer: string, siteHost: string, search = ''): Channel {
  try {
    const medium = new URLSearchParams(search).get('utm_medium')?.toLowerCase();
    if (medium && /^(cpc|ppc|paid|paidsearch|paid_social|display)$/.test(medium)) return 'paid';
  } catch { /* ignore */ }
  if (!referrer) return 'direct';
  let host: string;
  try { host = new URL(referrer).hostname.toLowerCase(); } catch { return 'unknown'; }
  if (host === siteHost.toLowerCase().split(':')[0]) return 'unknown'; // reload or same-site arrival: origin not known
  if (AI.test(host)) return 'ai_assistant';
  if (SEARCH.test(host)) return 'organic_search';
  if (SOCIAL.test(host)) return 'social';
  return 'referral';
}

const state: { started: boolean; landing?: string; channel?: Channel; campaign?: string; current?: string; previous?: string } = { started: false };

/** Called on every client-side page view. */
export function recordPageView(pathname: string, referrer: string, search: string, siteHost: string): void {
  const path = cleanPath(pathname);
  if (!state.started) {
    state.started = true;
    state.channel = channelFor(referrer, siteHost, search);
    state.campaign = cleanCampaign(search);
    let internalFrom: string | undefined;
    try {
      const ref = referrer ? new URL(referrer) : null;
      if (ref && ref.hostname.toLowerCase() === siteHost.toLowerCase().split(':')[0]) internalFrom = cleanPath(ref.pathname);
    } catch { /* ignore */ }
    if (internalFrom !== undefined || state.channel === 'unknown') {
      // Arrived by a full page load from another page of this site (or a reload). The true
      // first page of the visit is not known, so it is left blank instead of guessed. The
      // page the visitor has just come from is known, and is kept.
      state.landing = undefined;
      state.current = internalFrom;
    } else {
      state.landing = path;
    }
  }
  if (path && path !== state.current) {
    state.previous = state.current;
    state.current = path;
  }
}

export function getAttribution(): Attribution {
  return { landing: state.landing, previous: state.previous, channel: state.channel, campaign: state.campaign };
}

/** Test helper. */
export function resetAttribution(): void {
  state.started = false; state.landing = undefined; state.channel = undefined; state.campaign = undefined; state.current = undefined; state.previous = undefined;
}

const CHANNEL_LABELS: Record<Channel, string> = {
  direct: 'Direct (typed, bookmark or email)', organic_search: 'Search engine', ai_assistant: 'AI assistant',
  social: 'Social media', referral: 'Another website', paid: 'Paid campaign', unknown: 'Not known',
};
export function channelLabel(c: Channel | undefined): string { return c ? CHANNEL_LABELS[c] : 'Not known'; }
