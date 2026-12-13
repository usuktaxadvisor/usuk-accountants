import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PageShell, Section, Container,
  ProseBlock, WhoItsFor, ProcessSteps, KeyFacts, InvestmentBand, RelatedLinks,
} from '@/components/library';
import { authors } from '@/lib/authority-data';

const URL = 'https://www.usukaccountants.com/services/cross-border-advisory/pensions-401k-sipp';

export const metadata: Metadata = {
  title: 'US–UK Pension Tax: 401(k), SIPP & the 25% Lump Sum',
  description:
    'How US and UK pensions are taxed across the Atlantic: 401(k)s, IRAs, UK workplace pensions and SIPPs, the treaty pension provisions, and the contested US treatment of the UK 25% tax-free lump sum.',
  alternates: { canonical: URL },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const faqs = [
  {
    q: 'How are UK and US pensions taxed across the two countries?',
    a: 'Broadly, the US–UK treaty contains specific provisions designed to stop the same pension income being taxed twice and to give cross-border recognition to certain pension arrangements. But the detail matters enormously: the treatment depends on the type of pension (workplace, SIPP, 401(k), IRA), how and when it pays out, your residence, and the saving clause that preserves US taxing rights over its citizens. Pensions are an area to review individually rather than assume a single rule applies.',
  },
  {
    q: 'Is the UK 25% tax-free lump sum taxable in the US?',
    a: 'There is no settled answer, and it depends on the pension and the payment. Article 17(2) of the US\u2013UK treaty gives the UK the sole right to tax a lump sum from a UK scheme, but that paragraph is not among the exceptions to the saving clause, so the cautious reading is that the US may still tax its citizens on it. A minority reading relies instead on Article 17(1)(b), which is an exception to the saving clause. We assess the position on your facts and whether disclosure is needed, including Form 8833 where required.',
  },
  {
    q: 'Can my SIPP or workplace pension create US reporting?',
    a: 'Potentially. Depending on how a UK pension is structured and treated, it can raise questions around foreign trust and PFIC reporting as well as the income-tax treatment of contributions and growth. Most common workplace arrangements are manageable, but the answer is not automatic, which is why a US owner of a UK pension should have the position reviewed rather than assumed.',
  },
  {
    q: 'Should I move my pension when I move country?',
    a: 'Not without advice. Transfers between pension systems can trigger tax, reporting and charges that are easy to overlook and hard to reverse, and the right answer depends on your age, plans and where you will be resident when you draw it. We model the options before anything is moved.',
  },
];

export default function Pensions401kSipp() {
  return (
    <PageShell
      url={URL}
      eyebrow="Cross-Border Tax"
      title="US–UK pension tax: 401(k), SIPP & the 25% lump sum"
      answer="Pensions are one of the most error-prone areas of US–UK tax. The treaty aims to prevent the same pension income being taxed twice, but the treatment of a 401(k), IRA, UK workplace pension or SIPP depends on its type, how it pays out, and the saving clause. The US treatment of the UK 25% tax-free lump sum is genuinely contested. We set out the conservative and minority positions plainly so you decide with the risks understood."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'Cross-Border Advisory', href: '/services/cross-border-advisory' },
        { label: 'Pensions (401k / SIPP)', href: URL },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2026-06-30"
      faqs={faqs}
      service={{
        url: URL,
        name: 'US–UK Pension Tax Advisory',
        description: 'Cross-border pension tax advice on 401(k)s, IRAs, UK workplace pensions, SIPPs, the treaty pension provisions and the 25% lump sum.',
        serviceType: 'Tax Advisory',
      }}
      ctaTitle="Have pension income reported correctly on both returns"
      ctaIntro="Email us a short description of your situation. We will reply with the returns and forms involved and a fixed fee in writing before any work begins."
    >
      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <ProseBlock>
              <p>
                Pensions sit at the hardest intersection of US and UK tax. The treaty offers real protection
                against double taxation, but it is detailed and qualified, and the saving clause means a
                US citizen cannot simply assume a UK pension is treated the way the UK treats it. The same
                arrangement can be straightforward or surprisingly complex depending on its type and how it pays.
              </p>
              <p>
                <strong>The 25% tax-free lump sum is the clearest example.</strong> Tax-free in the UK, its US
                treatment is genuinely disputed: the conservative reading taxes it, a minority position exempts
                it via the treaty, and the difference turns on the saving clause and a disclosure on Form 8833.
                We do not pretend this is settled. We explain both positions, the audit and reporting
                implications, and help you choose the course your facts support.
              </p>
            </ProseBlock>
            <div className="lg:pt-2">
              <KeyFacts
                title="Pensions at a glance"
                facts={[
                  { label: 'Treaty', value: 'Specific pension provisions' },
                  { label: 'Saving clause', value: 'Limits US-citizen benefit' },
                  { label: '25% lump sum', value: 'US treatment contested' },
                  { label: 'Disclosure', value: 'Form 8833 where required' },
                  { label: 'Covers', value: '401(k), IRA, SIPP, workplace' },
                  { label: 'Approach', value: 'Both positions, plainly' },
                ]}
              />
            </div>
          </div>
        </Container>
      </Section>

      <WhoItsFor
        items={[
          'Americans in the UK with a 401(k) or IRA',
          'US citizens with UK workplace pensions or a SIPP',
          'Anyone approaching the UK 25% tax-free lump sum',
          'People considering a cross-border pension transfer',
          'Retirees drawing pensions across two countries',
          'Anyone told different things by different advisors',
        ]}
      />

      <ProcessSteps
        steps={[
          { title: 'Book a consultation', description: 'We review your pensions and what you plan to do with them.' },
          { title: 'Position the treatment', description: 'We set out how the treaty and US rules apply to each arrangement.' },
          { title: 'Explain the choices', description: 'Where the law is contested, we give you both positions and the risks.' },
          { title: 'Report it correctly', description: 'We handle the reporting, including Form 8833 where a position requires it.' },
        ]}
      />

      <InvestmentBand
        fromLabel="Bespoke, complexity-based pricing"
        points={[
          '£550 30-minute consultation',
          'Paid strategy session for pension positions',
          'Conservative and alternative positions explained plainly',
          'Reporting handled, including Form 8833 where required',
        ]}
        note="Where a position is contested, we recommend the conservative, IRS-aligned course unless your specific facts justify otherwise, and we always explain the audit and disclosure implications first."
      />

      <ProseBlock eyebrow="What we do" title="How pensions are handled in the returns we prepare">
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
          <li>IRS, <a href="https://www.irs.gov/businesses/international-businesses/united-kingdom-uk-tax-treaty-documents" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">United Kingdom (UK) tax treaty documents</a>: the pension articles of the convention and the technical explanation.</li>
          <li>GOV.UK, <a href="https://www.gov.uk/government/publications/usa-tax-treaties" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">USA: tax treaties</a>: the UK text of the convention.</li>
          <li>IRS, <a href="https://www.irs.gov/forms-pubs/about-form-8833" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">About Form 8833, Treaty-Based Return Position Disclosure</a>: disclosing a treaty position on a US return.</li>
        </ul>
        <p className="text-sm">
          These are the primary sources for the rules described on this page. The page is general information, not
          advice on your circumstances.
        </p>
      </ProseBlock>

      <RelatedLinks
        title="Explore related areas"
        links={[
          { label: 'Do I pay US tax on my UK pension?', href: '/resources/blog/do-i-pay-us-tax-on-my-uk-pension', description: 'The full cross-border picture.' },
          { label: 'Is the 25% lump sum US-taxable?', href: '/resources/blog/is-the-25-percent-uk-lump-sum-taxable-in-the-us', description: 'Both positions, set out plainly.' },
          { label: 'Saving clause', href: '/resources/glossary/saving-clause', description: 'Why being American limits the treaty.' },
          { label: 'US–UK tax treaty', href: '/services/us-expat-tax/us-uk-tax-treaty', description: 'What the treaty does, and does not, do.' },
          { label: 'Cross-Border Advisory', href: '/services/cross-border-advisory', description: 'The full advisory picture.' },
        ]}
      />
    </PageShell>
  );
}
