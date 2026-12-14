import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PageShell, Section, Container,
  ProseBlock, WhoItsFor, ProcessSteps, KeyFacts, InvestmentBand, RelatedLinks,
} from '@/components/library';
import { authors } from '@/lib/authority-data';

const URL = 'https://www.usukaccountants.com/services/cross-border-advisory/cross-border-tax-planning';

export const metadata: Metadata = {
  title: 'Foreign Tax Credits and Double Taxation: US–UK Returns',
  description:
    'How the Foreign Tax Credit, the Foreign Earned Income Exclusion and the US–UK treaty are claimed on your returns, and how we prepare both returns so they agree.',
  alternates: { canonical: URL },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const faqs = [
  {
    q: 'What does cross-border tax planning actually involve?',
    a: 'It means deciding, before the tax year closes, how your income and gains should be reported across the US and UK so the two systems work together. In practice that covers which relief to use and in what order (the Foreign Tax Credit, the Foreign Earned Income Exclusion, treaty positions), plus the timing of income, bonuses, gains and pension draws, and how foreign accounts and investments are handled. The aim is a coordinated position rather than two returns prepared in isolation.',
  },
  {
    q: 'Why does the order of reliefs matter?',
    a: 'Because using one relief can reduce or waste another. Claiming the Foreign Earned Income Exclusion, for example, can leave less income for the Foreign Tax Credit to work against and can affect credit carryovers. In a high-tax country like the UK the Foreign Tax Credit is often the better primary tool, but the right combination depends on your income mix and future plans, which is why it is a planning decision rather than a default.',
  },
  {
    q: 'Can timing really change my tax?',
    a: 'Often, yes. The US and UK tax years run on different dates, treat some income differently, and recognise gains at different points. Decisions like when to realise a gain, take a bonus, or draw a pension can change which country taxes it first and whether relief is available, so the timing of an event, not just the event itself, affects the final bill.',
  },
  {
    q: 'Is this the same as filing my returns?',
    a: 'No. Planning comes first, filing follows. We can prepare the returns too, but the value of planning is in the decisions made before the year closes. Tax planning sets the position; the return simply records it.',
  },
];

export default function CrossBorderTaxPlanning() {
  return (
    <PageShell
      url={URL}
      eyebrow="Cross-Border Tax"
      title="Relief from double taxation on your US and UK returns"
      answer="Relief from double taxation is claimed on the returns themselves: the Foreign Tax Credit on Form 1116, the Foreign Earned Income Exclusion on Form 2555, treaty positions on Form 8833, and foreign tax relief on the UK return. Which relief applies, and in what order, depends on your income and where it is taxed first. We prepare both returns together so the claims on one match the figures on the other."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'Cross-Border Tax Services', href: '/services/cross-border-advisory' },
        { label: 'Cross-Border Tax Planning', href: URL },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2026-06-30"
      faqs={faqs}
      service={{
        url: URL,
        name: 'Cross-Border Tax Planning',
        description: 'Coordinated US–UK tax planning: sequencing reliefs, timing income and gains, and avoiding double taxation across two systems.',
        serviceType: 'Tax Advisory',
      }}
      ctaTitle="Have both returns prepared together"
      ctaIntro="Email us a short description of your situation. We will reply with the returns and forms involved and a fixed fee in writing before any work begins."
    >
      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <ProseBlock>
              <p>
                When two tax systems apply to the same person, the difference between a good outcome and an
                expensive one is rarely the return itself. It is the planning behind it. The same income
                can be taxed efficiently or twice depending on which relief is claimed, in what order, and when
                the income was recognised.
              </p>
              <p>
                <strong>Cross-border planning is about making those choices deliberately.</strong> We model how
                the Foreign Tax Credit, the Foreign Earned Income Exclusion and the treaty interact for your
                specific income mix, and we plan the timing of gains, bonuses and pension decisions around the
                two tax years. The result is a coordinated position that holds up when both returns are filed.
              </p>
            </ProseBlock>
            <div className="lg:pt-2">
              <KeyFacts
                title="Planning at a glance"
                facts={[
                  { label: 'Core tools', value: 'FTC, FEIE & treaty' },
                  { label: 'Key variable', value: 'Order & timing' },
                  { label: 'UK reality', value: 'FTC often primary' },
                  { label: 'Tax years', value: 'US and UK differ' },
                  { label: 'Best done', value: 'Before year-end' },
                  { label: 'Outcome', value: 'Taxed once, not twice' },
                ]}
              />
            </div>
          </div>
        </Container>
      </Section>

      <WhoItsFor
        items={[
          'Americans in the UK with mixed income sources',
          'Anyone facing a large gain, bonus or pension decision',
          'Clients moving between the US and UK mid-year',
          'People who have been claiming reliefs without modelling them',
          'Dual filers wanting their two returns to agree',
          'Higher earners where relief order materially changes tax',
        ]}
      />

      <ProcessSteps
        steps={[
          { title: 'Tell us about your situation', description: 'Email us your income sources in both countries and the years involved.' },
          { title: 'Model the options', description: 'We test relief combinations and timing against your numbers.' },
          { title: 'Written plan', description: 'A clear position with the reasoning, risks and reporting set out.' },
          { title: 'Carry it through', description: 'We align the plan with your actual US and UK filings.' },
        ]}
      />

      <InvestmentBand
        fromLabel="Bespoke, complexity-based pricing"
        points={[
          '£550 30-minute consultation',
          'Paid strategy session for detailed modelling',
          'Relief sequencing and timing modelled to your figures',
          'A written, defensible position you can act on',
        ]}
      />

      <ProseBlock eyebrow="What we do" title="The returns and filings we prepare">
        <p>
          Our work is preparing and filing. For people and companies under both tax systems, that usually means some
          combination of the following, prepared together so the figures agree.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><Link href="/services/us-expat-tax/us-tax-returns" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">US tax returns</Link> and <Link href="/services/uk-accounting/self-assessment" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">UK Self Assessment</Link>, or <Link href="/us-uk-tax-services" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">both returns together</Link>.</li>
          <li><Link href="/services/us-expat-tax/foreign-tax-credit" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Foreign tax credits</Link> and <Link href="/services/us-expat-tax/us-uk-tax-treaty" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">treaty disclosures</Link> on the returns.</li>
          <li><Link href="/services/us-expat-tax/fbar-filing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">FBAR</Link> and <Link href="/services/us-expat-tax/fatca-compliance" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">FATCA Form 8938</Link> reporting.</li>
          <li><Link href="/services/us-expat-tax/form-5471" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Form 5471</Link> for UK companies, <Link href="/resources/forms/form-3520" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Form 3520</Link> for foreign gifts and trusts, and <Link href="/resources/forms/form-8621" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Form 8621</Link> for PFICs.</li>
          <li><Link href="/services/us-expat-tax/streamlined-filing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Streamlined Filing</Link> for returns that were missed.</li>
        </ul>
        <p>
          Fees are fixed and confirmed in writing before work starts, and guide prices are on our{' '}
          <Link href="/pricing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">pricing page</Link>. We are a tax firm: we prepare returns and filings and do not
          give investment or financial advice.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5 text-[15px]">
          <li>IRS, <a href="https://www.irs.gov/businesses/international-businesses/united-kingdom-uk-tax-treaty-documents" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">United Kingdom (UK) tax treaty documents</a>: the convention and technical explanation.</li>
          <li>GOV.UK, <a href="https://www.gov.uk/government/publications/usa-tax-treaties" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">USA: tax treaties</a>: the UK text of the convention.</li>
          <li>IRS, <a href="https://www.irs.gov/individuals/international-taxpayers/foreign-tax-credit" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Foreign tax credit</a>: relief for tax paid in the other country.</li>
        </ul>
        <p className="text-sm">
          These are the primary sources for the rules described on this page. The page is general information, not
          advice on your circumstances.
        </p>
      </ProseBlock>

      <RelatedLinks
        title="Explore related areas"
        links={[
          { label: 'FEIE or Foreign Tax Credit?', href: '/resources/blog/feie-or-foreign-tax-credit-uk', description: 'Which relief fits your situation.' },
          { label: 'US–UK Double-Tax Estimator', href: '/resources/calculators/double-tax-estimator', description: 'See your exposure in under a minute.' },
          { label: 'Foreign Tax Credit', href: '/resources/glossary/foreign-tax-credit', description: 'The relief that often does the work.' },
          { label: 'Cross-Border Tax Services', href: '/services/cross-border-advisory', description: 'The full advisory picture.' },
          { label: 'US–UK tax treaty', href: '/services/us-expat-tax/us-uk-tax-treaty', description: 'What the treaty does, and does not, do.' },
        ]}
      />
    </PageShell>
  );
}
