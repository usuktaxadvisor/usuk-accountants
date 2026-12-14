import type {
  MegaMenuPanel, MegaMenuFeature, NavColumn, LinkItem,
  ServiceItem, AudienceItem, ProcessStep, StatItem, FaqItem,
  Testimonial, TeamMember, PricingTier, ComparisonTableData,
} from '@/lib/types';
import {
  IconGlobeDoc, IconShield, IconPlanning, IconBank, IconCalculator, IconTreaty,
} from '@/components/ui/icons';

/** UK contact number, display (national) format. */
export const PHONE_UK = '0333 090 4030';
/** UK contact number, international format (schema.org / machine-readable). */
export const PHONE_UK_INTL = '+44 333 090 4030';
/** UK contact number, tel: link target. */
export const PHONE_UK_TEL = '+443330904030';
export const PHONE_US = '+1 914 953 7475';

export interface Office {
  id: 'london' | 'manchester' | 'new-york' | 'virginia';
  label: string;
  flag: string;
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  country: 'GB' | 'US';
  /** International format, used in schema.org telephone. */
  phone: string;
  tel: string;
  /** Optional on-page display format (e.g. UK national 0333 …); falls back to `phone`. */
  display?: string;
  email: string;
  /** Genuinely staffed & operational. Drives LocalBusiness schema + GBP eligibility. */
  staffed: boolean;
  /** Eligible for a Google Business Profile (requires genuine staffed presence). */
  gbpEligible: boolean;
  /** Verified GBP listing name where it differs from the site brand (NAP consistency). */
  gbpName?: string;
  /** Verified GBP/Maps URL, feeds schema sameAs/hasMap. Leave '' until verified. */
  gbpUrl?: string;
}

/** Four genuine offices, basis for NAP + LocalBusiness schema. */
export const OFFICES: Office[] = [
  {
    id: 'london',
    label: 'London',
    flag: '🇬🇧',
    street: '70 Queen Road',
    locality: 'London',
    region: 'England',
    postalCode: 'E17 8QP',
    country: 'GB',
    phone: PHONE_UK_INTL,
    tel: PHONE_UK_TEL,
    display: PHONE_UK,
    email: 'hello@usukaccountants.com',
    staffed: true,
    gbpEligible: true,
  },
  {
    id: 'manchester',
    label: 'Manchester',
    flag: '🇬🇧',
    street: 'Brown St',
    locality: 'Manchester',
    region: 'England',
    postalCode: 'M2 1DH',
    country: 'GB',
    phone: PHONE_UK_INTL,
    tel: PHONE_UK_TEL,
    display: PHONE_UK,
    email: 'hello@usukaccountants.com',
    staffed: true,
    gbpEligible: true,
    // Verified GBP listing name (branch of US UK Accountants Ltd): do not remove.
    gbpName: 'US UK Expats Tax Specialist',
    // ── PASTE THE VERIFIED MANCHESTER GBP/MAPS URL BELOW (leave '' until then) ──
    gbpUrl: 'https://maps.app.goo.gl/UoUMZFF34L9PKmFk7',
  },
  {
    id: 'new-york',
    label: 'New York',
    flag: '🇺🇸',
    street: '49 Mill Lane',
    locality: 'Briarcliff Manor',
    region: 'NY',
    postalCode: '10510',
    country: 'US',
    phone: '+1 914 953 7475',
    tel: '+19149537475',
    email: 'hello@usukaccountants.com',
    staffed: true,
    gbpEligible: true,
  },
  {
    id: 'virginia',
    label: 'Virginia',
    flag: '🇺🇸',
    street: '211 N Union St, Suite 100',
    locality: 'Alexandria',
    region: 'VA',
    postalCode: '22314',
    country: 'US',
    phone: '+1 914 408 5788',
    tel: '+19144085788',
    email: 'hello@usukaccountants.com',
    staffed: false,
    gbpEligible: false,
  },
];

/** Genuinely staffed, operational offices: use for NAP, schema, and "our offices" displays. */
export const staffedOffices = OFFICES.filter((o) => o.staffed);
/** Offices eligible for a Google Business Profile (staffed presence required). */
export const gbpEligibleOffices = OFFICES.filter((o) => o.gbpEligible);

/** Structured site contact/identity object for pages that prefer a single import. */
export const SITE = {
  name: 'US UK Accountants',
  legalName: 'US UK Accountants Ltd',
  url: 'https://www.usukaccountants.com',
  email: 'hello@usukaccountants.com',
  rating: null,
  /** sameAs profiles: REPLACE '#' with real URLs as accounts go live (critical for GEO entity). */
  sameAs: [
    { label: 'Instagram', href: 'https://www.instagram.com/usukaccountants/' },
    { label: 'Pinterest', href: 'https://uk.pinterest.com/usukaccountants/' },
    { label: 'Reddit', href: 'https://www.reddit.com/user/USUkaccountants/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/usukaccountants/' },
    { label: 'Google Business Profile', href: '#' },
    { label: 'Trustpilot', href: '#' },
  ],
  offices: OFFICES,
  phones: {
    uk: { label: 'London', number: PHONE_UK, intl: PHONE_UK_INTL, tel: PHONE_UK_TEL, flag: '🇬🇧' },
    us: { label: 'New York', number: PHONE_US, intl: PHONE_US, tel: PHONE_US.replace(/[^+\d]/g, ''), flag: '🇺🇸' },
  },
} as const;

/**
 * Consultation model (single source of truth).
 * Free route: general questions answered by email at no charge.
 * Paid route: a private, pre-booked 30-minute consultation with a specialist,
 * £350 individual / £550 business, self-scheduled. Premium positioning. Authorised prices ONLY: £350 & £550.
 */
export const CONSULTATION = {
  price: '£350',
  priceValue: 350,
  currency: 'GBP',
  durationMins: 30,
  durationLabel: '30-minute',
  ctaLabel: 'Book a paid consultation',
  ctaTitle: 'Book a paid consultation',
  ctaIntro:
    'A focused 30-minute paid consultation with a US–UK specialist for £350. For tax return preparation, email us and we reply with a written quote.',
  blurb: 'A dedicated 30-minute private consultation with a cross-border specialist at £350, booked at a time that suits you.',
  freeEmailLine: 'To have your returns prepared, email hello@usukaccountants.com and we reply with the scope and a fixed fee in writing.',
} as const;

export interface ConsultationTier {
  id: 'individual' | 'business' | 'private';
  name: string;
  price: string;
  priceValue: number;
  durationLabel: string;
  tagline: string;
  idealFor: string[];
  credited: boolean;
  bookHref: string;
  bookingUrl?: string;
  ctaLabel: string;
  featured?: boolean;
}

export const CONSULTATION_TIERS: ConsultationTier[] = [
  {
    id: 'individual',
    name: 'Individual Tax Consultation',
    price: '£350',
    priceValue: 350,
    durationLabel: '30 minutes',
    tagline: 'A focused session on your personal US–UK tax position, with clear next steps. For personal tax matters only. Company, LLC and business structuring enquiries need the Business Strategy Session.',
    idealFor: [
      'US citizens & Green Card holders in the UK',
      'UK residents with US obligations',
      'FBAR, FATCA & tax returns',
      'FEIE vs Foreign Tax Credit decisions',
      'Not for company, LLC or business structuring (see Business Strategy Session)',
    ],
    credited: false,
    bookHref: '/book?tier=individual',
    bookingUrl: 'https://cal.com/usukaccountants/us-uk-tax-consultation',
    ctaLabel: 'Book individual consultation',
  },
  {
    id: 'business',
    name: 'Business & Cross-Border Strategy Session',
    price: '£550',
    priceValue: 550,
    durationLabel: '30 minutes',
    tagline: 'A working session on structure, exposure and strategy for owners and businesses operating across both systems.',
    idealFor: [
      'Business owners & entrepreneurs',
      'US owners of UK limited companies',
      'Form 5471, GILTI & Subpart F',
      'International structuring & expansion',
    ],
    credited: false,
    bookHref: '/book?tier=business',
    bookingUrl: 'https://cal.com/usukaccountants/business-cross-border-strategy-session',
    ctaLabel: 'Book strategy session',
    featured: true,
  },
  {
    id: 'private',
    name: 'Private Client Advisory',
    price: 'By arrangement',
    priceValue: 0,
    durationLabel: 'Bespoke engagement',
    tagline: 'Confidential, bespoke advisory for complex cross-border, estate, exit and restructuring matters. Handled privately, quoted to scope.',
    idealFor: [
      'High-net-worth individuals & families',
      'Estate & succession planning',
      'Business exit & pre-liquidity planning',
      'Complex multi-entity restructuring',
    ],
    credited: false,
    bookHref: '/contact?enquiry=private-client',
    ctaLabel: 'Request a private conversation',
  },
];

export const primaryNav: LinkItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'Who We Help', href: '/who-we-help' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about/team' },
  { label: 'Case Studies', href: '/about/case-studies' },
];

export const megaMenuPanels: MegaMenuPanel[] = [
  {
    heading: 'UK Accounting',
    links: [
      { label: 'Company Accounts', href: '/services/uk-accounting/company-accounts' },
      { label: 'Corporation Tax', href: '/services/uk-accounting/corporation-tax' },
      { label: 'VAT Returns', href: '/services/uk-accounting/vat-returns' },
      { label: 'Payroll', href: '/services/uk-accounting/payroll' },
      { label: 'Bookkeeping', href: '/services/uk-accounting/bookkeeping' },
      { label: 'Self Assessment', href: '/services/uk-accounting/self-assessment' },
      { label: 'Tax Year-End', href: '/services/uk-accounting/tax-planning' },
      { label: 'Startup Accounting', href: '/services/uk-accounting/startup-accounting' },
    ],
  },
  {
    heading: 'US & Cross-Border',
    links: [
      { label: 'US & UK Tax Services', href: '/us-uk-tax-services' },
      { label: 'US Tax Returns', href: '/services/us-expat-tax/us-tax-returns' },
      { label: 'FBAR Filing', href: '/services/us-expat-tax/fbar-filing' },
      { label: 'FATCA Compliance', href: '/services/us-expat-tax/fatca-compliance' },
      { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing' },
      { label: 'Late & Unfiled US Returns', href: '/services/us-expat-tax/late-unfiled-us-tax-returns' },
      { label: 'W-8BEN & US Forms', href: '/services/us-expat-tax/w-8ben-us-withholding-forms' },
      { label: 'FEIE', href: '/services/us-expat-tax/foreign-earned-income-exclusion' },
      { label: 'Foreign Tax Credit', href: '/services/us-expat-tax/foreign-tax-credit' },
      { label: 'US–UK Treaty', href: '/services/us-expat-tax/us-uk-tax-treaty' },
      { label: 'Form 5471', href: '/services/us-expat-tax/form-5471' },
    ],
  },
];

export const megaMenuFeature: MegaMenuFeature = {
  eyebrow: 'Most popular',
  title: 'IRS Streamlined Filing',
  description: 'Catch up on missed US returns under the IRS Streamlined procedures. The most common path for newly-aware filers.',
  href: '/services/us-expat-tax/streamlined-filing',
};

/** Professional-body memberships: EMPTY until verified. Do NOT list unverified bodies. */
export const credentials: string[] = [];

export const footerColumns: NavColumn[] = [
  {
    title: 'UK Services',
    links: [
      { label: 'Company Accounts', href: '/services/uk-accounting/company-accounts' },
      { label: 'Corporation Tax', href: '/services/uk-accounting/corporation-tax' },
      { label: 'VAT Returns', href: '/services/uk-accounting/vat-returns' },
      { label: 'Payroll', href: '/services/uk-accounting/payroll' },
      { label: 'Self Assessment', href: '/services/uk-accounting/self-assessment' },
      { label: 'Bookkeeping', href: '/services/uk-accounting/bookkeeping' },
    ],
  },
  {
    title: 'US & Cross-Border',
    links: [
      { label: 'US Tax Returns', href: '/services/us-expat-tax/us-tax-returns' },
      { label: 'FBAR Filing', href: '/services/us-expat-tax/fbar-filing' },
      { label: 'FATCA', href: '/services/us-expat-tax/fatca-compliance' },
      { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing' },
      { label: 'Late & Unfiled US Returns', href: '/services/us-expat-tax/late-unfiled-us-tax-returns' },
      { label: 'FEIE', href: '/services/us-expat-tax/foreign-earned-income-exclusion' },
      { label: 'US–UK Treaty', href: '/services/us-expat-tax/us-uk-tax-treaty' },
    ],
  },
  {
    title: 'Who We Help',
    links: [
      { label: 'US in UK', href: '/who-we-help/us-citizens-in-uk' },
      { label: 'UK in US', href: '/who-we-help/uk-citizens-in-us' },
      { label: 'Dual Citizens', href: '/who-we-help/dual-citizens' },
      { label: 'Founders', href: '/who-we-help/startups-founders' },
      { label: 'Landlords', href: '/who-we-help/landlords' },
      { label: 'HNW Individuals', href: '/who-we-help/high-net-worth-individuals' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Calculators', href: '/resources/calculators' },
      { label: 'Guides', href: '/resources/guides' },
      { label: 'Compare', href: '/resources/compare' },
      { label: 'Blog', href: '/resources/blog' },
      { label: 'Glossary', href: '/resources/glossary' },
      { label: 'Tax Deadlines', href: '/resources/guides/tax-deadlines-calendar' },
      { label: 'Case Studies', href: '/about/case-studies' },
    ],
  },
  {
    title: 'Firm',
    links: [
      { label: 'US & UK Tax Services', href: '/us-uk-tax-services' },
      { label: 'About', href: '/about/team' },
      { label: 'Team', href: '/about/team' },
      { label: 'Reviews', href: '/reviews' },
      { label: 'Locations', href: '/locations' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Trust Center', href: '/trust-center' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Locations',
    links: [
      { label: 'London', href: '/locations/london' },
      { label: 'Manchester', href: '/locations/manchester' },
      { label: 'New York', href: '/locations/new-york' },
      { label: 'All locations', href: '/locations' },
      ],
  },
];

export const legalLinks: LinkItem[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Security', href: '/security' },
  { label: 'Editorial Policy', href: '/editorial-policy' },
  { label: 'Review Policy', href: '/review-policy' },
  { label: 'Compliance', href: '/compliance' },
];

/* ============================================================
   Sample content data for library components.
   Pages import these or supply their own matching the same types.
   ============================================================ */
export const services: ServiceItem[] = [
  { icon: IconGlobeDoc, title: 'US Tax Returns', description: 'Federal and state filing for Americans abroad, done right and on time.', href: '/services/us-expat-tax/us-tax-returns' },
  { icon: IconGlobeDoc, title: 'W-8BEN & US Withholding Forms', description: 'W-8BEN, W-8BEN-E and W-9 completed correctly, with treaty rates applied where they apply.', href: '/services/us-expat-tax/w-8ben-us-withholding-forms' },
  { icon: IconShield, title: 'FBAR & Form 8938', description: 'FinCEN 114 and FATCA reporting for UK accounts, ISAs and pensions, prepared and filed each year.', href: '/services/us-expat-tax/fbar-filing' },
  { icon: IconPlanning, title: 'Streamlined Filing', description: 'Catch up on missed US returns and FBARs under the IRS Streamlined Foreign Offshore Procedures.', href: '/services/us-expat-tax/streamlined-filing' },
  { icon: IconBank, title: 'UK Self Assessment', description: 'HMRC returns for the self-employed, landlords, high earners and US citizens living in the UK.', href: '/services/uk-accounting/self-assessment' },
  { icon: IconCalculator, title: 'Company Accounts', description: 'Year-end accounts, Corporation Tax and Companies House filing.', href: '/services/uk-accounting/company-accounts' },
  { icon: IconTreaty, title: 'Treaty & Tax Planning', description: 'Structure income and assets to avoid double taxation.', href: '/services/us-expat-tax/us-uk-tax-treaty' },
  { icon: IconTreaty, title: 'Cross-Border Tax Planning', description: 'Coordinate income and reliefs across both systems before you file.', href: '/services/cross-border-advisory/cross-border-tax-planning' },
  { icon: IconPlanning, title: 'Business Structuring', description: 'Set up UK companies the right way for US owners.', href: '/services/cross-border-advisory/business-structuring' },
  { icon: IconBank, title: 'Pensions (401k / SIPP)', description: 'How pensions are taxed across the Atlantic.', href: '/services/cross-border-advisory/pensions-401k-sipp' },
];

export const audiences: AudienceItem[] = [
  { flag: '🇺🇸', title: 'US citizens in the UK', description: 'Stay IRS-compliant while living and working in Britain.', href: '/who-we-help/us-citizens-in-uk' },
  { flag: '🇬🇧', title: 'UK citizens in the US', description: 'Navigate US filing, visas and UK obligations together.', href: '/who-we-help/uk-citizens-in-us' },
  { flag: '🌐', title: 'Dual citizens', description: 'One coordinated strategy across both tax systems.', href: '/who-we-help/dual-citizens' },
  { flag: '💼', title: 'Founders & contractors', description: 'Structure your company the right way on both sides.', href: '/who-we-help/startups-founders' },
  { flag: '🏛️', title: 'High-net-worth individuals', description: 'Protect and plan complex cross-border wealth.', href: '/who-we-help/high-net-worth-individuals' },
  { flag: '✈️', title: 'Digital nomads', description: 'Sort residency, treaty relief and worldwide income.', href: '/who-we-help/digital-nomads' },
];

export const processSteps: ProcessStep[] = [
  { title: 'Email us your situation', description: 'Send a short outline by email or through the contact form. We reply in writing with the returns and forms that apply to you.' },
  { title: 'Fixed fee in writing', description: 'A clear written quote covering exactly what we will prepare and file, agreed before any work starts.' },
  { title: 'We prepare, you approve', description: 'You upload your documents to the secure portal. We prepare and review the returns, and you approve them before anything is filed.' },
  { title: 'Filed, with deadlines tracked', description: 'Your returns are filed and next year\'s dates are noted, so nothing is missed.' },
];

export const stats: StatItem[] = [
  { value: '3', label: 'Locations: London, Manchester & New York' },
  { value: 'US + UK', label: 'Both tax systems, one firm' },
  { value: '7', label: 'Qualified specialists (ACCA, ACA, CPA, CTA)' },
  { value: 'Worldwide', label: 'Cross-border clients supported' },
];

export const faqs: FaqItem[] = [
  { q: 'Do US citizens living in the UK have to file a US tax return?', a: 'Yes. US citizens and green card holders must file a US federal tax return every year regardless of where they live, reporting worldwide income. Living in the UK does not remove this obligation, but reliefs like the Foreign Earned Income Exclusion and Foreign Tax Credit usually prevent you from being taxed twice.' },
  { q: 'Can I be taxed twice on the same income in the US and the UK?', a: 'Generally no. The US–UK tax treaty, combined with the Foreign Tax Credit and Foreign Earned Income Exclusion, is designed to prevent double taxation. Most clients legally owe tax in only one jurisdiction on a given income source when their filings are structured correctly.' },
  { q: 'What is the IRS Streamlined Filing Procedure?', a: 'The Streamlined Foreign Offshore Procedures let US taxpayers living abroad who were unaware of their obligations catch up without the usual late-filing penalties, where they qualify. It typically requires three years of tax returns and six years of FBARs, plus a signed statement that the failure to file was non-wilful.' },
  { q: 'Do I need to file an FBAR if I live in the UK?', a: 'If you are a US person and the combined balance of your non-US financial accounts exceeds $10,000 at any point in the year, you must file an FBAR (FinCEN Form 114). This includes UK current accounts, ISAs, pensions and joint accounts.' },
  { q: 'Can one firm really handle both my US and UK taxes?', a: 'Yes, that is exactly what we specialise in. Rather than coordinating a UK accountant and a US preparer who never speak to each other, our team handles both sides together, so your treaty positions, credits and filings line up across jurisdictions.' },
  { q: 'Do I need Form 8938 as well as an FBAR?', a: 'Often, yes. They are separate reports with different thresholds. The FBAR (FinCEN Form 114) is required once your non-US accounts exceed $10,000 combined. Form 8938 is filed with your US tax return under FATCA and applies above higher thresholds: for an unmarried person living in the UK, $200,000 at year-end or $300,000 at any time. Filing one does not satisfy the other.' },
  { q: 'Do Americans living in the UK need a UK tax return?', a: 'Not always. Most UK employees are taxed through PAYE and need no return. A UK Self Assessment return is required where you are self-employed, a landlord, a higher earner with untaxed income, or need to claim reliefs such as split-year treatment or the Foreign Income and Gains regime. We check which applies and prepare the return alongside your US filing.' },
  { q: 'What is Form W-8BEN?', a: 'Form W-8BEN is the IRS form a non-US individual gives to a US payer (a broker, a client, a publisher) to confirm they are not a US person and to claim the reduced US withholding rate under the US–UK tax treaty. Companies use Form W-8BEN-E. US citizens cannot use it: they give Form W-9 instead. Which form applies depends on who you are and what the income is.' },
  { q: 'What happens if I have not filed US tax returns for several years?', a: 'You are not alone, and there is an orderly route back. If the failure was non-wilful and you live abroad, the IRS Streamlined Foreign Offshore Procedures typically require three years of returns and six years of FBARs. We confirm which years and forms apply before anything is prepared, so you know the full picture and the quoted fee before we start.' },
];

/** GENUINE testimonials only. Empty until real, attributable testimonials exist. Do NOT invent. */
export const testimonials: Testimonial[] = [];

export const team: TeamMember[] = [
  { name: 'Sam', role: 'Founder & Lead Advisor', credentials: [], jurisdictions: ['US', 'UK', 'Cross-Border'], initials: 'S', href: '/about/team/sam-h' },
  { name: 'Sal', role: 'Senior US \u0026 UK Tax Manager', credentials: [], jurisdictions: ['US Federal', 'US State', 'UK'], initials: 'S', href: '/about/team/sal-t' },
  { name: 'Junaid', role: 'Senior Taxation \u0026 Accounts Specialist', credentials: [], jurisdictions: ['US Federal', 'UK'], initials: 'J', href: '/about/team/junaid-r' },
  { name: 'Sarah', role: 'UK Accountant', credentials: [], jurisdictions: ['UK', 'HMRC'], initials: 'S', href: '/about/team/sarah-j' },
  { name: 'Kristina', role: 'UK Tax Accountant', credentials: [], jurisdictions: ['UK', 'HMRC'], initials: 'K', href: '/about/team/kristina' },
  { name: 'Shezi', role: 'Finance Manager', credentials: [], jurisdictions: ['US', 'UK'], initials: 'S', href: '/about/team/shezi-r' },
  { name: 'Olivia Smith', role: 'Business Development Manager', credentials: [], jurisdictions: [], initials: 'OS', href: '/about/team/olivia-s' },
];

/**
 * Pricing tiers: INTENTIONALLY EMPTY.
 *
 * The firm's pricing model is: free email queries → paid £350 30-minute
 * consultation (self-booked) → bespoke, complexity-based engagement
 * ("from £X", always premium). It deliberately
 * does NOT use fixed annual packages. Do not populate this with fixed-price
 * tiers, as that contradicts the positioning and creates binding price claims.
 * Build a /pricing page from the InvestmentBand model when ready.
 */
export const pricingTiers: PricingTier[] = [];

export const dueDiligenceComparison: ComparisonTableData = {
  columns: ['US UK Accountants', 'US-only firms', 'DIY software'],
  highlightColumn: 1,
  rows: [
    { label: 'US federal & state returns', values: [true, true, true] },
    { label: 'UK accounting & Self Assessment', values: [true, false, false] },
    { label: 'Coordinated US–UK treaty planning', values: [true, false, false] },
    { label: 'One team for both jurisdictions', values: [true, false, false] },
    { label: 'FBAR & FATCA included', values: [true, true, 'Add-on'] },
    { label: 'Named specialist review', values: [true, 'Sometimes', false] },
  ],
};

import type { PillarItem, HeroChip } from '@/lib/types';

export const heroChips: HeroChip[] = [
  { flag: '\u{1F1FA}\u{1F1F8}', label: 'US citizen in the UK', href: '/who-we-help/us-citizens-in-uk' },
  { flag: '\u{1F1EC}\u{1F1E7}', label: 'UK citizen in the US', href: '/who-we-help/uk-citizens-in-us' },
  { flag: '\u{1F310}', label: 'Dual citizen', href: '/who-we-help/dual-citizens' },
  { flag: '\u{1F3E2}', label: 'Business owner', href: '/who-we-help/startups-founders' },
];

export const pillars: PillarItem[] = [
  {
    iconKey: 'bank',
    title: 'UK Accounting',
    description: 'Full-service accounting for UK companies, contractors and the self-employed. Compliant, optimised and stress-free.',
    href: '/services/uk-accounting',
    links: [
      { label: 'Company Accounts', href: '/services/uk-accounting/company-accounts' },
      { label: 'Corporation Tax', href: '/services/uk-accounting/corporation-tax' },
      { label: 'VAT Returns', href: '/services/uk-accounting/vat-returns' },
      { label: 'Self Assessment', href: '/services/uk-accounting/self-assessment' },
    ],
  },
  {
    iconKey: 'globe',
    title: 'US Expat Tax',
    description: 'Specialist US tax for Americans abroad and cross-border families: FBAR, FATCA, Streamlined Filing and treaty planning.',
    href: '/services/us-expat-tax',
    links: [
      { label: 'US Tax Returns', href: '/services/us-expat-tax/us-tax-returns' },
      { label: 'FBAR Filing', href: '/services/us-expat-tax/fbar-filing' },
      { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing' },
      { label: 'US\u2013UK Treaty', href: '/services/us-expat-tax/us-uk-tax-treaty' },
    ],
    featured: true,
  },
  {
    iconKey: 'treaty',
    title: 'Cross-Border Tax Services',
    description: 'Treaty planning, pensions, structuring and the decisions that only matter when you file in both countries at once.',
    href: '/services/cross-border-advisory',
    links: [
      { label: 'Cross-Border Tax Planning', href: '/services/cross-border-advisory/cross-border-tax-planning' },
      { label: 'US\u2013UK Tax Treaty', href: '/services/us-expat-tax/us-uk-tax-treaty' },
      { label: 'Business Structuring', href: '/services/cross-border-advisory/business-structuring' },
      { label: 'Pensions (401k / SIPP)', href: '/services/cross-border-advisory/pensions-401k-sipp' },
    ],
  },
];

import type { CalculatorMeta } from '@/lib/types';

/** Calculator suite. Flagship is live; others ship over Phase 2–4. */
export const calculators: CalculatorMeta[] = [
  { slug: 'double-tax-estimator', title: 'US/UK Double-Tax Estimator', description: 'See whether your income is at risk of being taxed twice, and roughly how much relief the Foreign Tax Credit and treaty could provide.', iconKey: 'globe', status: 'live', sampleLabel: 'Typical relief identified', sampleValue: 'Most pay tax once' },
  { slug: 'fbar-checker', title: 'FBAR Requirement Checker', description: 'Answer three questions to find out whether you need to file an FBAR (FinCEN 114) this year.', iconKey: 'shield', status: 'live', sampleLabel: 'Takes under a minute', sampleValue: '3 quick questions' },
  { slug: 'streamlined-eligibility', title: 'Streamlined Filing Eligibility', description: 'Check whether you may qualify for the IRS Streamlined programme to catch up without the usual late-filing penalties.', iconKey: 'shield', status: 'live', sampleLabel: 'Indicative path', sampleValue: 'Foreign or domestic' },
  { slug: 'feie-vs-ftc', title: 'FEIE vs Foreign Tax Credit', description: 'See which relief is likely to leave you better off as an American in the UK.', iconKey: 'planning', status: 'live', sampleLabel: 'Indicative direction', sampleValue: 'FTC usually wins' },
  { slug: 'srt-residence', title: 'UK Statutory Residence Test', description: 'Work through the SRT to estimate your UK tax-residence status for the year.', iconKey: 'planning', status: 'live', sampleLabel: 'Indicative result', sampleValue: 'In about a minute' },
  { slug: 'self-assessment-deadline', title: 'Self Assessment Deadline & Penalty', description: 'Find your filing deadlines and estimate HMRC late penalties.', iconKey: 'calculator', status: 'live', sampleLabel: 'HMRC penalties', sampleValue: 'Estimated instantly' },
  { slug: 'us-expat-deadlines', title: 'US Expat Tax Deadlines', description: 'Your US filing dates as an American abroad, including the automatic extension.', iconKey: 'calculator', status: 'live', sampleLabel: 'Key dates', sampleValue: 'For your tax year' },
  { slug: 'fig-regime', title: '4-Year FIG Regime Checker', description: 'Check if you qualify for the Foreign Income & Gains regime that replaced the remittance basis in April 2025.', iconKey: 'treaty', status: 'live', sampleLabel: 'Eligibility check', sampleValue: '3 quick questions' },
  { slug: 'corporation-tax', title: 'UK Corporation Tax Estimator', description: 'Estimate your UK company\u2019s Corporation Tax, including marginal relief.', iconKey: 'bank', status: 'live', sampleLabel: 'With marginal relief', sampleValue: 'Current-year rates' },
  { slug: 'take-home-pay', title: 'US vs UK Take-Home Pay', description: 'Compare net pay across the two systems when considering a move.', iconKey: 'planning', status: 'live', sampleLabel: 'Side-by-side', sampleValue: 'Take-home %' },
  { slug: 'us-expat-refund', title: 'US Expat Tax Refund Estimator', description: 'Estimate whether you are owed a US federal tax refund after the Foreign Tax Credit.', iconKey: 'calculator', status: 'live', sampleLabel: 'Indicative refund', sampleValue: 'FTC-adjusted' },
  { slug: 'paye-refund', title: 'UK PAYE Tax Refund Estimator', description: 'Estimate whether you overpaid UK income tax through PAYE.', iconKey: 'calculator', status: 'live', sampleLabel: 'Possible overpayment', sampleValue: '2025/26 rates' },
  { slug: 'uk-us-cgt', title: 'UK vs US Capital Gains Tax Estimator', description: 'Compare UK CGT and US federal capital gains tax on the same disposal.', iconKey: 'planning', status: 'live', sampleLabel: 'Side-by-side', sampleValue: 'UK + US CGT' },
  { slug: 'exit-tax', title: 'Exit Tax / Covered Expatriate Estimator', description: 'Screen covered-expatriate status under IRC §877A before renouncing.', iconKey: 'shield', status: 'live', sampleLabel: 'Covered status', sampleValue: 'IRC §877A' },
  { slug: 'late-filing-penalty', title: 'US Late-Filing Penalty Estimator', description: 'Estimate failure-to-file and failure-to-pay penalties on a late US return, and see how catch-up routes can remove them.', iconKey: 'shield', status: 'live', sampleLabel: 'Indicative max', sampleValue: 'FTF + FTP' },
  { slug: 'delinquent-fbar-penalty', title: 'Delinquent FBAR Penalty Estimator', description: 'See which IRS catch-up procedure applies to missed FBARs.', iconKey: 'shield', status: 'live', sampleLabel: 'Scenario', sampleValue: 'Non-willful' },
];


export interface CalculatorLinks {
  services?: { label: string; href: string }[];
  glossary?: { label: string; href: string }[];
  calculators?: { label: string; href: string }[];
  articles?: { label: string; href: string }[];
}

export const calculatorLinks: Record<string, CalculatorLinks> = {
  'double-tax-estimator': {
    services: [
      { label: 'Foreign Tax Credit', href: '/services/us-expat-tax/foreign-tax-credit' },
      { label: 'US\u2013UK tax treaty', href: '/services/us-expat-tax/us-uk-tax-treaty' },
    ],
    glossary: [
      { label: 'Foreign Tax Credit', href: '/resources/glossary/foreign-tax-credit' },
      { label: 'US\u2013UK Income Tax Treaty', href: '/resources/glossary/us-uk-tax-treaty' },
      { label: 'Saving Clause', href: '/resources/glossary/saving-clause' },
    ],
    calculators: [
      { label: 'US vs UK Take-Home Pay', href: '/resources/calculators/take-home-pay' },
      { label: 'US Expat Tax Deadlines', href: '/resources/calculators/us-expat-deadlines' },
    ],
  },
  'fbar-checker': {
    services: [
      { label: 'FBAR filing', href: '/services/us-expat-tax/fbar-filing' },
      { label: 'FATCA compliance', href: '/services/us-expat-tax/fatca-compliance' },
    ],
    glossary: [
      { label: 'FBAR', href: '/resources/glossary/fbar' },
      { label: 'FATCA', href: '/resources/glossary/fatca' },
      { label: 'Form 8938', href: '/resources/glossary/form-8938' },
    ],
    calculators: [
      { label: 'Streamlined Filing Eligibility', href: '/resources/calculators/streamlined-eligibility' },
    ],
    articles: [
      { label: 'Do I need to file an FBAR?', href: '/resources/blog/do-i-need-to-file-an-fbar' },
    ],
  },
  'streamlined-eligibility': {
    services: [
      { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing' },
      { label: 'US tax returns', href: '/services/us-expat-tax/us-tax-returns' },
    ],
    glossary: [
      { label: 'Streamlined Filing Procedures', href: '/resources/glossary/streamlined-filing' },
      { label: 'Accidental American', href: '/resources/glossary/accidental-american' },
    ],
    calculators: [
      { label: 'FBAR Requirement Checker', href: '/resources/calculators/fbar-checker' },
    ],
    articles: [
      { label: 'Havent filed US taxes living in the UK?', href: '/resources/blog/havent-filed-us-taxes-living-in-uk' },
    ],
  },
  'srt-residence': {
    services: [
      { label: 'Year-end tax returns', href: '/services/uk-accounting/tax-planning' },
      { label: 'Self Assessment', href: '/services/uk-accounting/self-assessment' },
    ],
    glossary: [
      { label: 'Statutory Residence Test', href: '/resources/glossary/statutory-residence-test' },
      { label: 'Domicile', href: '/resources/glossary/domicile' },
      { label: 'Long-Term Resident (IHT)', href: '/resources/glossary/long-term-resident-iht' },
    ],
    calculators: [
      { label: '4-Year FIG Regime Checker', href: '/resources/calculators/fig-regime' },
    ],
  },
  'us-expat-deadlines': {
    services: [
      { label: 'US tax returns', href: '/services/us-expat-tax/us-tax-returns' },
      { label: 'FBAR filing', href: '/services/us-expat-tax/fbar-filing' },
    ],
    glossary: [
      { label: 'FBAR', href: '/resources/glossary/fbar' },
      { label: 'FEIE', href: '/resources/glossary/feie' },
    ],
    calculators: [
      { label: 'Self Assessment Deadline & Penalty', href: '/resources/calculators/self-assessment-deadline' },
    ],
  },
  'self-assessment-deadline': {
    services: [
      { label: 'Self Assessment', href: '/services/uk-accounting/self-assessment' },
    ],
    glossary: [
      { label: 'Self Assessment', href: '/resources/glossary/self-assessment' },
      { label: 'National Insurance', href: '/resources/glossary/national-insurance' },
    ],
    calculators: [
      { label: 'US Expat Tax Deadlines', href: '/resources/calculators/us-expat-deadlines' },
    ],
  },
  'corporation-tax': {
    services: [
      { label: 'Corporation Tax', href: '/services/uk-accounting/corporation-tax' },
      { label: 'Startup accounting', href: '/services/uk-accounting/startup-accounting' },
    ],
    glossary: [
      { label: 'Corporation Tax', href: '/resources/glossary/corporation-tax' },
      { label: 'GILTI', href: '/resources/glossary/gilti' },
      { label: 'Controlled Foreign Corporation', href: '/resources/glossary/cfc' },
    ],
    articles: [
      { label: 'How UK corporation tax and US tax interact', href: '/resources/blog/uk-corporation-tax-and-us-tax-interact' },
    ],
  },
  'feie-vs-ftc': {
    services: [
      { label: 'Foreign Earned Income Exclusion', href: '/services/us-expat-tax/foreign-earned-income-exclusion' },
      { label: 'Foreign Tax Credit', href: '/services/us-expat-tax/foreign-tax-credit' },
    ],
    glossary: [
      { label: 'FEIE', href: '/resources/glossary/feie' },
      { label: 'Foreign Tax Credit', href: '/resources/glossary/foreign-tax-credit' },
    ],
    calculators: [
      { label: 'US/UK Double-Tax Estimator', href: '/resources/calculators/double-tax-estimator' },
    ],
    articles: [
      { label: 'FEIE or Foreign Tax Credit?', href: '/resources/blog/feie-or-foreign-tax-credit-uk' },
    ],
  },
  'take-home-pay': {
    services: [
      { label: 'US tax returns', href: '/services/us-expat-tax/us-tax-returns' },
      { label: 'Year-end tax returns', href: '/services/uk-accounting/tax-planning' },
    ],
    glossary: [
      { label: 'National Insurance', href: '/resources/glossary/national-insurance' },
      { label: 'Totalization Agreement', href: '/resources/glossary/totalization-agreement' },
    ],
    calculators: [
      { label: 'US/UK Double-Tax Estimator', href: '/resources/calculators/double-tax-estimator' },
    ],
  },
  'fig-regime': {
    services: [
      { label: 'Year-end tax returns', href: '/services/uk-accounting/tax-planning' },
    ],
    glossary: [
      { label: 'Domicile', href: '/resources/glossary/domicile' },
      { label: 'Statutory Residence Test', href: '/resources/glossary/statutory-residence-test' },
    ],
    calculators: [
      { label: 'UK Statutory Residence Test', href: '/resources/calculators/srt-residence' },
    ],
  },
  'us-expat-refund': {
    services: [{ label: 'US tax returns', href: '/services/us-expat-tax/us-tax-returns' }, { label: 'Foreign Tax Credit', href: '/services/us-expat-tax/foreign-tax-credit' }],
    glossary: [{ label: 'Foreign Tax Credit', href: '/resources/glossary/foreign-tax-credit' }, { label: 'FEIE', href: '/resources/glossary/feie' }],
    calculators: [{ label: 'FEIE vs Foreign Tax Credit', href: '/resources/calculators/feie-vs-ftc' }, { label: 'US Expat Tax Deadlines', href: '/resources/calculators/us-expat-deadlines' }],
  },
  'paye-refund': {
    services: [{ label: 'UK Self Assessment', href: '/services/uk-accounting/self-assessment' }],
    glossary: [{ label: 'Self Assessment', href: '/resources/glossary/self-assessment' }, { label: 'National Insurance', href: '/resources/glossary/national-insurance' }],
    calculators: [{ label: 'Self Assessment Deadline', href: '/resources/calculators/self-assessment-deadline' }],
  },
  'uk-us-cgt': {
    services: [{ label: 'Foreign Tax Credit', href: '/services/us-expat-tax/foreign-tax-credit' }, { label: 'Cross-border planning', href: '/services/cross-border-advisory/cross-border-tax-planning' }],
    glossary: [{ label: 'Foreign Tax Credit', href: '/resources/glossary/foreign-tax-credit' }, { label: 'PFIC', href: '/resources/glossary/pfic' }],
    calculators: [{ label: 'US/UK Double-Tax Estimator', href: '/resources/calculators/double-tax-estimator' }],
    articles: [{ label: 'Selling a UK home as a US citizen', href: '/resources/blog/selling-uk-home-as-us-citizen' }],
  },
  'exit-tax': {
    services: [{ label: 'Cross-border tax services', href: '/services/cross-border-advisory' }],
    glossary: [{ label: 'Exit Tax', href: '/resources/glossary/exit-tax' }, { label: 'Green Card Holder', href: '/resources/glossary/green-card-holder' }, { label: 'Form 8854', href: '/resources/glossary/form-8854' }],
    calculators: [{ label: 'Streamlined Filing Eligibility', href: '/resources/calculators/streamlined-eligibility' }],
  },
    'late-filing-penalty': {
    services: [{ label: 'US tax returns', href: '/services/us-expat-tax/us-tax-returns' }, { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing' }],
    glossary: [{ label: 'Streamlined Filing', href: '/resources/glossary/streamlined-filing' }, { label: 'FBAR', href: '/resources/glossary/fbar' }],
    calculators: [{ label: 'Streamlined Eligibility', href: '/resources/calculators/streamlined-eligibility' }, { label: 'US Expat Deadlines', href: '/resources/calculators/us-expat-deadlines' }],
    articles: [{ label: 'Delinquent FBAR vs Streamlined', href: '/resources/blog/delinquent-fbar-vs-streamlined-filing' }],
  },
  'delinquent-fbar-penalty': {
    services: [
      { label: 'FBAR Filing', href: '/services/us-expat-tax/fbar-filing' },
      { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing' },
    ],
    glossary: [
      { label: 'Delinquent FBAR', href: '/resources/glossary/delinquent-fbar' },
      { label: 'Willful vs Non-Willful', href: '/resources/glossary/willful-vs-non-willful' },
      { label: 'Reasonable Cause', href: '/resources/glossary/reasonable-cause' },
    ],
    calculators: [
      { label: 'FBAR Checker', href: '/resources/calculators/fbar-checker' },
      { label: 'Streamlined Eligibility', href: '/resources/calculators/streamlined-eligibility' },
    ],
  },
};
