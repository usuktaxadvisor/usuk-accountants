import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PageShell, Section, Container, SectionHeading, ServiceGrid,
  ProseBlock, WhoItsFor, ProcessSteps, InvestmentBand, RelatedLinks,
} from '@/components/library';
import { authors } from '@/lib/authority-data';
import { services } from '@/lib/site-data';

const URL = 'https://www.usukaccountants.com/services/cross-border-advisory';

export const metadata: Metadata = {
  title: 'US–UK Cross-Border Tax Returns and Compliance',
  description:
    'Cross-border tax filing for people under both the US and UK systems: both returns, foreign tax credits, treaty disclosures, FBAR, FATCA and Form 5471.',
  alternates: { canonical: URL },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const advisoryServices = services.filter((s) =>
  ['cross-border-tax-planning', 'business-structuring', 'pensions-401k-sipp', 'us-uk-tax-treaty']
    .some((k) => s.href?.includes(k)),
);

const faqs = [
  {
    q: 'What is cross-border tax advisory?',
    a: 'It is the planning layer that sits above annual compliance, deciding how income, pensions, businesses and assets should be structured when two tax systems apply at once. Rather than simply filing US and UK returns, cross-border advisory works out the positions, elections and timing that keep the two systems working together: claiming treaty benefits, coordinating pensions, structuring companies, and sequencing reliefs so you are not taxed twice.',
  },
  {
    q: 'How is this different from your US expat tax or UK accounting services?',
    a: 'Those services handle the returns themselves: your US filing, your UK Self Assessment, your company accounts. Cross-border advisory is the strategy that connects them: the treaty position behind a pension decision, the election that changes how a UK company is taxed in the US, the order in which reliefs are claimed. Most clients need both the compliance and the advisory, and we provide them together.',
  },
  {
    q: 'When should I get cross-border advice rather than just file?',
    a: 'Before anything structural changes: moving country, taking a pension, starting or restructuring a company, selling property, or planning your estate. Advice taken before the event is almost always worth more than the same advice afterwards, because many cross-border positions (treaty elections, entity classifications, pension decisions) are far harder or impossible to fix once a return has been filed.',
  },
  {
    q: 'Do you work alongside my existing advisors?',
    a: 'Yes. We frequently provide the specialist US–UK tax layer alongside wealth managers, solicitors and financial planners, coordinating positions across your wider professional team rather than replacing them.',
  },
];

export default function CrossBorderAdvisoryPillar() {
  return (
    <PageShell
      url={URL}
      eyebrow="Cross-Border Tax"
      title="Cross-border tax filing and compliance between the US and UK"
      answer="When the US and UK tax systems both apply to you, the work is in the filings: a US return and a UK return that agree, foreign tax credits claimed correctly, treaty positions disclosed, and the international forms that go with them. We prepare those returns and reports for a fixed fee agreed in writing. This section covers the areas where cross-border filings most often go wrong: pensions, company ownership and relief from double taxation."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'Cross-Border Tax Services', href: '/services/cross-border-advisory' },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2026-06-30"
      faqs={faqs}
      service={{
        url: URL,
        name: 'US–UK Cross-Border Tax Advisory',
        description: 'Treaty planning, pensions (401k & SIPP), business structuring and cross-border tax planning for individuals and businesses between the US and UK.',
        serviceType: 'Tax Advisory',
      }}
      ctaTitle="Get your cross-border filings prepared"
      ctaIntro="Email us a short description of your situation. We will reply with the returns and forms involved and a fixed fee in writing before any work begins."
    >
      <ProseBlock>
        <p>
          Most tax problems between the US and UK are not filing errors. They are planning gaps. The
          return simply records a decision that was already made: how a company was set up, when a pension was
          drawn, whether a treaty position was claimed. By the time the return is due, the expensive choices
          have usually been taken.
        </p>
        <p>
          <strong>Cross-border advisory moves the thinking upstream.</strong> It is the work of deciding how
          income, pensions, businesses and assets should sit across two systems before the event, so the
          treaty is used where it helps, elections are made on time, and reliefs line up rather than collide.
          We provide this alongside the compliance, because strategy that isn&rsquo;t connected to the actual
          filings rarely survives contact with reality.
        </p>
      </ProseBlock>

      <Section tone="porcelain">
        <Container>
          <SectionHeading eyebrow="What we advise on" title="Cross-border advisory services" />
          <div className="mt-10">
            <ServiceGrid services={advisoryServices} columns={3} />
          </div>
        </Container>
      </Section>

      <WhoItsFor
        items={[
          'Individuals moving between the US and UK',
          'Americans with UK pensions or UK pensions with US members',
          'Founders structuring a company across both countries',
          'Families planning gifts, succession or estate exposure',
          'Anyone taking a decision that touches both tax systems',
          'Clients whose existing advisors need a US–UK specialist',
        ]}
      />

      <ProcessSteps
        steps={[
          { title: 'Tell us about your situation', description: 'Email us with your position in both countries and what needs filing.' },
          { title: 'Position review', description: 'We model the treaty, pension, structuring or planning options.' },
          { title: 'Clear recommendation', description: 'A written position you can act on, with the reasoning and risks set out.' },
          { title: 'Coordinated execution', description: 'We carry it through into your actual US and UK filings.' },
        ]}
      />

      <InvestmentBand
        fromLabel="Bespoke, complexity-based pricing"
        points={[
          '£550 30-minute consultation',
          'Paid strategy session for detailed planning',
          'Written positions with reasoning, risks and reporting set out',
          'Advice coordinated into your real US and UK filings',
        ]}
        note="Where a treaty position carries audit or disclosure considerations, we explain them plainly and recommend the conservative course unless your facts justify otherwise."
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

      <RelatedLinks
        title="Explore related areas"
        links={[
          { label: 'Cross-Border Tax Planning', href: '/services/cross-border-advisory/cross-border-tax-planning', description: 'Coordinate income and reliefs across both systems.' },
          { label: 'Business Structuring', href: '/services/cross-border-advisory/business-structuring', description: 'Set up companies the right way on both sides.' },
          { label: 'Pensions (401k / SIPP)', href: '/services/cross-border-advisory/pensions-401k-sipp', description: 'How pensions are taxed across the Atlantic.' },
          { label: 'US–UK tax treaty', href: '/services/us-expat-tax/us-uk-tax-treaty', description: 'What the treaty does, and does not, do.' },
          { label: 'High-net-worth individuals', href: '/who-we-help/high-net-worth-individuals', description: 'Complex cross-border wealth, planned.' },
        ]}
      />
    </PageShell>
  );
}
