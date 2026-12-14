import { beforeEach, describe, expect, it } from 'vitest';
import { channelFor, cleanCampaign, cleanCampaignValue, cleanChannel, cleanPath, getAttribution, recordPageView, resetAttribution } from '../src/lib/attribution';
import { buildLeadEmail, sanitiseAttribution } from '../src/lib/lead';
import { softNavigationTarget } from '../src/lib/soft-nav';

const HOST = 'www.usukaccountants.com';

describe('cleanPath', () => {
  it('keeps clean internal paths and strips query and fragment', () => {
    expect(cleanPath('/services/us-expat-tax/fbar-filing')).toBe('/services/us-expat-tax/fbar-filing');
    expect(cleanPath('/contact?email=a@b.com&name=Jo#top')).toBe('/contact');
    expect(cleanPath('/pricing/')).toBe('/pricing');
    expect(cleanPath('/')).toBe('/');
  });
  it('rejects portal, api, external and malformed values', () => {
    for (const v of ['/portal/admin/clients/123', '/api/lead', 'https://evil.example/x', '//evil.example', '/a b', '/x<script>', 'javascript:alert(1)', '', null, 42, '/' + 'a'.repeat(200)]) {
      expect(cleanPath(v)).toBeUndefined();
    }
  });
});

describe('channelFor', () => {
  it('classifies the referrer by host only', () => {
    expect(channelFor('', HOST)).toBe('direct');
    expect(channelFor('https://www.google.co.uk/search?q=secret+words', HOST)).toBe('organic_search');
    expect(channelFor('https://www.bing.com/', HOST)).toBe('organic_search');
    expect(channelFor('https://chatgpt.com/', HOST)).toBe('ai_assistant');
    expect(channelFor('https://www.perplexity.ai/', HOST)).toBe('ai_assistant');
    expect(channelFor('https://www.linkedin.com/feed', HOST)).toBe('social');
    expect(channelFor('https://www.theamerican.co.uk/', HOST)).toBe('referral');
    expect(channelFor('https://www.usukaccountants.com/pricing', HOST)).toBe('unknown');
    expect(channelFor('not a url', HOST)).toBe('unknown');
    expect(channelFor('https://www.google.com/', HOST, '?utm_medium=cpc')).toBe('paid');
  });
});

describe('campaign parameters', () => {
  it('keeps only well-formed utm values', () => {
    expect(cleanCampaign('?utm_source=newsletter&utm_medium=email&utm_campaign=jan-2027')).toBe('newsletter / email / jan-2027');
    expect(cleanCampaign('?utm_source=jo@example.com&email=jo@example.com')).toBeUndefined();
    expect(cleanCampaign('?gclid=abc&name=Jo')).toBeUndefined();
    expect(cleanCampaignValue('newsletter / email')).toBe('newsletter / email');
    expect(cleanCampaignValue('jo@example.com')).toBeUndefined();
    expect(cleanChannel('organic_search')).toBe('organic_search');
    expect(cleanChannel('<b>x</b>')).toBeUndefined();
  });
});

describe('in-memory journey', () => {
  beforeEach(() => resetAttribution());
  it('direct visit to the contact page', () => {
    recordPageView('/contact', '', '', HOST);
    expect(getAttribution()).toEqual({ landing: '/contact', previous: undefined, channel: 'direct', campaign: undefined });
  });
  it('service page then contact', () => {
    recordPageView('/services/us-expat-tax/fbar-filing', 'https://www.google.com/', '', HOST);
    recordPageView('/contact', 'https://www.google.com/', '', HOST);
    expect(getAttribution()).toEqual({ landing: '/services/us-expat-tax/fbar-filing', previous: '/services/us-expat-tax/fbar-filing', channel: 'organic_search', campaign: undefined });
  });
  it('blog, then service, then contact keeps the first landing page and the latest previous page', () => {
    recordPageView('/resources/blog/streamlined-filing-explained', 'https://chatgpt.com/', '', HOST);
    recordPageView('/services/us-expat-tax/streamlined-filing', '', '', HOST);
    recordPageView('/contact', '', '', HOST);
    recordPageView('/contact', '', '', HOST); // re-render must not shift the journey
    const a = getAttribution();
    expect(a.landing).toBe('/resources/blog/streamlined-filing-explained');
    expect(a.previous).toBe('/services/us-expat-tax/streamlined-filing');
    expect(a.channel).toBe('ai_assistant');
  });
  it('full page load from a blog post: landing is left unknown, the page before is kept', () => {
    recordPageView('/contact', 'https://www.usukaccountants.com/resources/blog/streamlined-filing-explained?x=1', '', HOST);
    const a = getAttribution();
    expect(a.landing).toBeUndefined();
    expect(a.previous).toBe('/resources/blog/streamlined-filing-explained');
    expect(a.channel).toBe('unknown');
  });
  it('reload of the contact page does not invent a previous page', () => {
    recordPageView('/contact', 'https://www.usukaccountants.com/contact', '', HOST);
    const a = getAttribution();
    expect(a.landing).toBeUndefined();
    expect(a.previous).toBeUndefined();
  });
  it('never records a portal path', () => {
    recordPageView('/portal/admin', '', '', HOST);
    recordPageView('/contact', '', '', HOST);
    const a = getAttribution();
    expect(a.landing).toBeUndefined();
    expect(a.previous).toBeUndefined();
  });
});

describe('enquiry email', () => {
  const base = { type: 'contact' as const, name: 'Test Person', email: 'person@example.test', message: 'Hello', page: '/contact' };
  it('shows the journey when known', () => {
    const { text, html } = buildLeadEmail({ ...base, landing: '/resources/blog/streamlined-filing-explained', previous: '/services/us-expat-tax/streamlined-filing', channel: 'organic_search' });
    expect(text).toContain('Landing page: /resources/blog/streamlined-filing-explained');
    expect(text).toContain('Page before the form: /services/us-expat-tax/streamlined-filing');
    expect(text).toContain('Traffic source: Search engine');
    expect(html).toContain('Page before the form');
  });
  it('says Not known honestly and drops unsafe values', () => {
    const { text } = buildLeadEmail({ ...base, landing: '/portal/admin', previous: 'https://evil.example/?email=x@y.z', channel: 'made-up', campaign: 'jo@example.com' });
    expect(text).toContain('Landing page: Not known');
    expect(text).toContain('Page before the form: Not known');
    expect(text).toContain('Traffic source: Not known');
    expect(text).not.toContain('evil.example');
    expect(text).not.toContain('Campaign');
  });
  it('does not add journey lines to newsletter sign-ups', () => {
    const { text } = buildLeadEmail({ type: 'newsletter', email: 'person@example.test', landing: '/pricing' });
    expect(text).not.toContain('Landing page');
  });
  it('sanitiseAttribution leaves the enquiry fields untouched', () => {
    const s = sanitiseAttribution({ ...base, landing: '/pricing?x=1', channel: 'direct' });
    expect(s.name).toBe('Test Person'); expect(s.message).toBe('Hello'); expect(s.landing).toBe('/pricing'); expect(s.channel).toBe('direct');
  });
});

describe('softNavigationTarget', () => {
  const here = 'https://www.usukaccountants.com/resources/blog/streamlined-filing-explained';
  const L = (href: string | null, extra: Partial<{ target: string; download: boolean; rel: string }> = {}) =>
    softNavigationTarget({ href, target: extra.target ?? null, download: extra.download ?? false, rel: extra.rel ?? null }, here);
  it('takes ordinary internal page links', () => {
    expect(L('/services/us-expat-tax/streamlined-filing')).toBe('/services/us-expat-tax/streamlined-filing');
    expect(L('https://www.usukaccountants.com/contact?enquiry=private-client')).toBe('/contact?enquiry=private-client');
    expect(L('/pricing#fees')).toBe('/pricing#fees');
  });
  it('leaves everything else to the browser', () => {
    for (const v of [null, '', 'https://www.irs.gov/', 'mailto:hello@usukaccountants.com', 'tel:03330904030', '/portal/login', '/api/lead', '/llms.txt', '/files/guide.pdf', '#section', '/resources/blog/streamlined-filing-explained#faq']) {
      expect(L(v)).toBeNull();
    }
    expect(L('/contact', { target: '_blank' })).toBeNull();
    expect(L('/contact', { download: true })).toBeNull();
  });
});
