import type { MetadataRoute } from 'next';
import { authors, caseStudies } from '@/lib/authority-data';
import { getAllPostsMeta } from '@/lib/blog';
import { getListedGlossarySlugs } from '@/lib/glossary';

const base = 'https://www.usukaccountants.com';

// lastModified is only emitted where we hold a real date (blog front matter).
// Stamping every URL with the build time told Google the whole site changed on
// every deploy, so it stopped trusting lastmod and left pages un-recrawled for
// months. No date is better than a false one.
export default function sitemap(): MetadataRoute.Sitemap {

  const staticPages = [
    '', '/book', '/contact',
    '/services', '/services/uk-accounting',
    '/services/uk-accounting/company-accounts',
    '/services/uk-accounting/corporation-tax',
    '/services/uk-accounting/vat-returns',
    '/services/uk-accounting/payroll',
    '/services/uk-accounting/bookkeeping',
    '/services/uk-accounting/self-assessment',
    '/services/uk-accounting/tax-planning',
    '/services/uk-accounting/startup-accounting', '/services/us-expat-tax',
    '/services/us-expat-tax/streamlined-filing',
    '/services/us-expat-tax/late-unfiled-us-tax-returns',
    '/services/us-expat-tax/us-returns-for-uk-residents',
    '/services/us-expat-tax/final-us-return-form-8854',
    '/services/us-expat-tax/us-llc-uk-owners',
    '/services/us-expat-tax/w-8ben-e-uk-companies',
    '/who-we-help/accidental-americans',
    '/who-we-help/green-card-holders-in-uk',
    '/services/us-expat-tax/fbar-filing',
    '/services/us-expat-tax/w-8ben-us-withholding-forms',
    '/services/us-expat-tax/foreign-tax-credit',
    '/services/cross-border-advisory',
    '/services/cross-border-advisory/cross-border-tax-planning',
    '/services/cross-border-advisory/business-structuring',
    '/services/cross-border-advisory/pensions-401k-sipp',
    '/services/us-expat-tax/foreign-earned-income-exclusion',
    '/services/us-expat-tax/fatca-compliance',
    '/services/us-expat-tax/us-tax-returns',
  '/services/us-expat-tax/us-tax-returns/hub',
  '/resources/guides/delinquent-fbar',
  '/resources/guides/fbar-late-filing-explanation',
  '/resources/calculators/delinquent-fbar-penalty',
    '/services/us-expat-tax/form-5471',
    '/services/us-expat-tax/us-uk-tax-treaty',
    '/us-uk-tax-services', '/pricing',
    '/locations', '/locations/london', '/locations/manchester', '/locations/new-york',
    '/who-we-help', '/who-we-help/us-citizens-in-uk',
    '/who-we-help/uk-citizens-in-us', '/who-we-help/dual-citizens',
    '/who-we-help/startups-founders', '/who-we-help/digital-nomads',
    '/who-we-help/high-net-worth-individuals', '/who-we-help/landlords',
    '/resources', '/resources/calculators',
    '/resources/calculators/double-tax-estimator',
    '/resources/calculators/fbar-checker',
    '/resources/calculators/srt-residence',
    '/resources/calculators/us-expat-deadlines',
    '/resources/calculators/streamlined-eligibility',
    '/resources/calculators/self-assessment-deadline',
    '/resources/calculators/corporation-tax',
    '/resources/calculators/take-home-pay',
    '/resources/calculators/feie-vs-ftc',
    '/resources/calculators/fig-regime',
    '/resources/calculators/exit-tax',
    '/resources/calculators/late-filing-penalty',
    '/resources/calculators/paye-refund',
    '/resources/calculators/uk-us-cgt',
    '/resources/calculators/us-expat-refund',
    '/resources/blog', '/resources/glossary', '/resources/tax-data',
    '/resources/guides',
    '/resources/guides/tax-deadlines-calendar',
    '/resources/compare',
    '/resources/compare/fbar-vs-form-8938',
    '/resources/compare/streamlined-filing-vs-delinquent-fbar',
    '/resources/compare/us-tax-return-vs-uk-tax-return',
    '/resources/compare/foreign-tax-credit-vs-tax-treaty',
    '/resources/compare/feie-vs-foreign-tax-credit',
    '/resources/forms',
    '/resources/forms/form-8938',
    '/resources/forms/form-1116',
    '/resources/forms/form-2555',
    '/resources/forms/form-8621',
    '/resources/forms/form-3520',
    '/resources/forms/form-3520-a',
    '/about/team', '/about/case-studies', '/reviews',
    '/trust-center', '/security', '/credentials', '/compliance',
    '/editorial-policy', '/review-policy', '/privacy',
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'monthly' as const,
    priority:
      path === '' ? 1
      : path === '/book' || path === '/contact' || path === '/pricing' ? 0.9
      : path.startsWith('/services/') ? 0.9
      : 0.7,
  }));

  const authorPages = authors.map((a) => ({
    url: `${base}/about/team/${a.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const casePages = caseStudies.map((c) => ({
    url: `${base}/about/case-studies/${c.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const glossaryPages = getListedGlossarySlugs().map((slug) => ({
    url: `${base}/resources/glossary/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const blogPages = getAllPostsMeta().map((p) => ({
    url: `${base}/resources/blog/${p.slug}`,
    ...(p.updated || p.date ? { lastModified: new Date(p.updated || p.date) } : {}),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...authorPages, ...casePages, ...blogPages, ...glossaryPages];
}
