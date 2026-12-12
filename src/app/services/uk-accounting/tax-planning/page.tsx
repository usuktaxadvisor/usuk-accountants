import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PageShell, Section, Container,
  WhoItsFor, ProcessSteps, KeyFacts, RelatedLinks, ProseBlock,
} from '@/components/library';
import { authors } from '@/lib/authority-data';

const URL = 'https://www.usukaccountants.com/services/uk-accounting/tax-planning';

export const metadata: Metadata = {
  title: 'Tax Year-End: Allowances, Deadlines, Returns',
  description:
    'The UK and US tax year-ends side by side: the allowances and deadlines that apply for 2026 to 2027, and how we prepare the UK and US returns together from one set of figures.',
  alternates: { canonical: URL },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const LINK = 'font-semibold text-gold-antique underline underline-offset-2 hover:text-gold';

const faqs = [
  {
    q: 'When does the UK tax year end, and when does the US one?',
    a: 'The UK tax year runs from 6 April to 5 April. The US tax year for individuals is the calendar year, 1 January to 31 December. Someone who files in both countries therefore reports two different twelve-month periods, and the income has to be matched across them when the returns are prepared.',
  },
  {
    q: 'What are the main UK personal allowances for 2026 to 2027?',
    a: 'The standard Personal Allowance is £12,570. The dividend allowance is £500. The Capital Gains Tax annual exempt amount for individuals is £3,000. These are the figures published on GOV.UK when this page was last checked, in December 2026.',
  },
  {
    q: 'When is the UK Self Assessment return due?',
    a: 'An online return is due by 31 January after the end of the tax year, and the balancing payment is due by midnight on the same date. Payments on account, where they apply, are due by 31 January and 31 July, and each is usually half of the tax owed for the previous year.',
  },
  {
    q: 'When is the US return due if I live in the UK?',
    a: 'The regular due date is 15 April. A US citizen or resident living abroad has an automatic two-month extension to 15 June without making a request. Interest still runs from the regular due date on any tax not paid by then. A further extension to 15 October can be requested on Form 4868.',
  },
  {
    q: 'Do you offer tax planning or advisory work?',
    a: 'Not at present. Our work is the preparation and filing of UK and US tax returns. We do not currently take on planning or advisory work, and we do not give investment or financial advice, as we are not FCA authorised.',
  },
  {
    q: 'Why prepare the UK and US returns together?',
    a: 'Because each return depends on the other. UK tax paid is the basis of the foreign tax credit claimed on the US return, and US income has to be reported on the UK return for a UK resident. When one firm prepares both from one set of figures, the two returns agree.',
  },
];

export default function TaxPlanning() {
  return (
    <PageShell
      url={URL}
      eyebrow="UK Accounting · Tax Year-End"
      title="Tax year-end: allowances, deadlines and returns"
      answer="The UK tax year ends on 5 April and the US tax year on 31 December, so anyone filing in both countries reports two different periods. For 2026 to 2027 the UK Personal Allowance is £12,570, the dividend allowance £500 and the capital gains annual exempt amount £3,000. We prepare the UK and US returns together from one set of figures, so the two agree. We do not currently take on planning or advisory work."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'UK Accounting', href: '/services/uk-accounting' },
        { label: 'Tax Year-End', href: '/services/uk-accounting/tax-planning' },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2026-06-26"
      dateModified="2026-12-12"
      faqs={faqs}
      service={{
        url: URL,
        name: 'UK and US Year-End Tax Returns',
        description: 'Preparation and filing of UK Self Assessment and company returns and US federal returns for people and businesses with tax obligations in both countries, prepared together from one set of figures.',
        serviceType: 'Tax Preparation',
      }}
      ctaTitle="Need your UK and US returns prepared together?"
      ctaIntro="Email us with your situation and all your sources of income. We will confirm the returns and forms needed and send a written fixed fee."
    >
      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
              <p>
                The UK and the US do not share a tax year. The UK year runs from <strong>6 April to 5 April</strong>.
                The US year for individuals is the <strong>calendar year</strong>. If you file in both countries, the
                same income is reported twice, over two different periods, under two sets of rules.
              </p>
              <p>
                This page sets out the allowances and deadlines that apply at each year-end, with the official
                sources, and explains how we prepare the two returns so that they <strong>agree with each other</strong>.
              </p>
              <p>
                Our work is the <strong>preparation and filing of returns</strong>. We do not currently take on
                planning or advisory work, and we do not give investment or financial advice.
              </p>
            </div>
            <div className="lg:pt-2">
              <KeyFacts
                title="Year-end at a glance"
                facts={[
                  { label: 'UK tax year', value: '6 April to 5 April' },
                  { label: 'US tax year', value: '1 January to 31 December' },
                  { label: 'Personal Allowance', value: '£12,570 (2026 to 2027)' },
                  { label: 'UK online return', value: 'Due 31 January' },
                  { label: 'US return from abroad', value: 'Due 15 June' },
                  { label: 'Our work', value: 'Returns and filings' },
                ]}
              />
            </div>
          </div>
        </Container>
      </Section>

      <WhoItsFor
        title="Who this is for"
        items={[
          'US citizens and green card holders living in the UK',
          'UK residents with US income or US filing obligations',
          'Owners of UK limited companies who also file in the US',
          'Sole traders and landlords with returns in both countries',
          'People who moved between the UK and the US during the year',
          'Anyone whose UK and US returns were prepared separately and do not agree',
        ]}
      />

      <ProseBlock eyebrow="United Kingdom" title="UK figures and deadlines for 2026 to 2027" tone="white">
        <p>
          These are the figures in force for the tax year from 6 April 2026 to 5 April 2027, as published on GOV.UK
          when this page was last checked.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Personal Allowance:</strong> &pound;12,570. Income above it is taxed at 20% up to &pound;50,270, 40% up to &pound;125,140 and 45% above that. The bands are different in Scotland.</li>
          <li><strong>Dividends:</strong> the dividend allowance is &pound;500. Dividends above it are taxed at 10.75%, 35.75% or 39.35%, depending on your band.</li>
          <li><strong>Capital gains:</strong> the annual exempt amount for individuals is &pound;3,000.</li>
          <li><strong>Self Assessment:</strong> the online return and the balancing payment are due by 31 January after the tax year ends.</li>
          <li><strong>Payments on account:</strong> where they apply, they are due by 31 January and 31 July. Each is usually half of the tax owed for the previous year.</li>
          <li><strong>Companies:</strong> Corporation Tax is due 9 months and 1 day after the end of the accounting period, and the Company Tax Return 12 months after it.</li>
        </ul>
        <p>
          The returns behind these dates are{' '}
          <Link href="/services/uk-accounting/self-assessment" className={LINK}>Self Assessment</Link>,{' '}
          <Link href="/services/uk-accounting/corporation-tax" className={LINK}>Corporation Tax</Link>{' '}
          and <Link href="/services/uk-accounting/company-accounts" className={LINK}>company accounts</Link>.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="United States" title="US deadlines for people living in the UK" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Regular due date:</strong> 15 April, for a calendar-year return.</li>
          <li><strong>Living abroad:</strong> a US citizen or resident living outside the US has an automatic two-month extension to 15 June, without making a request.</li>
          <li><strong>Interest:</strong> it still runs from the regular due date on any tax not paid by then.</li>
          <li><strong>Further time:</strong> an extension to 15 October can be requested on Form 4868, filed before 15 June.</li>
        </ul>
        <p>
          The US side is covered on our{' '}
          <Link href="/services/us-expat-tax/us-tax-returns" className={LINK}>US tax returns</Link> page, with{' '}
          <Link href="/services/us-expat-tax/fbar-filing" className={LINK}>FBAR</Link>,{' '}
          <Link href="/services/us-expat-tax/fatca-compliance" className={LINK}>Form 8938</Link>{' '}
          and <Link href="/services/us-expat-tax/form-5471" className={LINK}>Form 5471</Link> where they apply. You
          can check your own dates with the{' '}
          <Link href="/resources/calculators/us-expat-deadlines" className={LINK}>US expat deadlines calculator</Link>.
        </p>
      </ProseBlock>

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
            <h2 className="font-display text-2xl font-semibold text-ink">Why the two returns have to agree</h2>
            <p>
              Each return leans on the other. UK tax paid is the basis of the{' '}
              <Link href="/services/us-expat-tax/foreign-tax-credit" className={LINK}>foreign tax credit</Link>{' '}
              claimed on the US return. US income has to appear on the UK return of a UK resident. The{' '}
              <Link href="/services/us-expat-tax/us-uk-tax-treaty" className={LINK}>US and UK tax treaty</Link>{' '}
              decides which country taxes some items first. And because the two tax years do not match, the same
              salary, dividend or gain has to be placed in the right period on each side.
            </p>
            <p>
              When the two returns are prepared by different people from different figures, they often do not
              reconcile. That is why we prepare the UK and US returns <strong>together, as one piece of work</strong>.
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink">Common problems we see</h2>
            <p>
              The recurring ones: a US return that claims credit for UK tax which was <strong>later refunded</strong>;
              income placed in the <strong>wrong year</strong> on one side because of the April and December
              year-ends; UK dividends or gains reported in the UK but <strong>left off the US return</strong>; and a
              UK return that omits <strong>US income</strong>. Each one comes from the two returns being prepared
              apart.
            </p>
          </div>
        </Container>
      </Section>

      <ProcessSteps
        eyebrow="How we handle it"
        title="Two returns, one set of figures"
        steps={[
          { title: 'Confirm what is needed', description: 'You tell us your situation and all your sources of income. We confirm the returns and forms for each country and send a written fixed fee.' },
          { title: 'Collect documents', description: 'Once you are a client, documents come through our secure portal. Nothing is sent by email.' },
          { title: 'Prepare both returns', description: 'We prepare the UK and US returns together, matching income and tax paid across the two tax years.' },
          { title: 'Approve and file', description: 'You review and approve each return before it is filed.' },
        ]}
      />

      <ProseBlock eyebrow="Sources" title="Official sources for this page" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5 text-[15px]">
          <li>GOV.UK, <a href="https://www.gov.uk/income-tax-rates" rel="noopener" target="_blank">Income Tax rates and Personal Allowances</a>.</li>
          <li>GOV.UK, <a href="https://www.gov.uk/tax-on-dividends" rel="noopener" target="_blank">Tax on dividends</a>.</li>
          <li>GOV.UK, <a href="https://www.gov.uk/capital-gains-tax/allowances" rel="noopener" target="_blank">Capital Gains Tax allowances</a>.</li>
          <li>GOV.UK, <a href="https://www.gov.uk/understand-self-assessment-bill/payments-on-account" rel="noopener" target="_blank">Payments on account</a>.</li>
          <li>GOV.UK, <a href="https://www.gov.uk/pay-corporation-tax" rel="noopener" target="_blank">Pay your Corporation Tax bill</a> and <a href="https://www.gov.uk/company-tax-returns" rel="noopener" target="_blank">Company Tax Returns</a>.</li>
          <li>IRS, <a href="https://www.irs.gov/individuals/international-taxpayers/us-citizens-and-resident-aliens-abroad" rel="noopener" target="_blank">US citizens and resident aliens abroad</a>.</li>
        </ul>
        <p className="text-sm">
          Checked against these sources in December 2026. Rates, allowances and dates change, so confirm the current
          figure before relying on it. This page is general information, not advice on your circumstances.
        </p>
      </ProseBlock>

      <RelatedLinks
        title="Further reading"
        links={[
          { label: 'UK property & US tax for Americans', href: '/resources/blog/uk-property-and-us-tax-guide', description: 'How UK property is reported in both countries' },
          { label: 'How UK corporation tax and US tax interact', href: '/resources/blog/uk-corporation-tax-and-us-tax-interact', description: 'One company, two tax systems' },
          { label: 'US tax return vs UK tax return', href: '/resources/compare/us-tax-return-vs-uk-tax-return', description: 'The two returns compared' },
          { label: 'Tax deadlines calendar', href: '/resources/guides/tax-deadlines-calendar', description: 'UK and US dates in one place' },
        ]}
      />

      <RelatedLinks
        title="Related areas we handle"
        links={[
          { label: 'Self Assessment', href: '/services/uk-accounting/self-assessment', description: 'The UK personal return' },
          { label: 'Corporation Tax', href: '/services/uk-accounting/corporation-tax', description: 'The company tax return' },
          { label: 'US Tax Returns', href: '/services/us-expat-tax/us-tax-returns', description: 'The US federal return from the UK' },
          { label: 'Foreign Tax Credit', href: '/services/us-expat-tax/foreign-tax-credit', description: 'Credit for UK tax on the US return' },
          { label: 'Company Accounts', href: '/services/uk-accounting/company-accounts', description: 'Year-end accounts and filing' },
          { label: 'Dual Citizens', href: '/who-we-help/dual-citizens', description: 'US/UK dual-citizen guidance' },
          { label: 'UK vs US capital gains estimator', href: '/resources/calculators/uk-us-cgt', description: 'Compare the tax on a gain in each country' },
        ]}
      />
    </PageShell>
  );
}
