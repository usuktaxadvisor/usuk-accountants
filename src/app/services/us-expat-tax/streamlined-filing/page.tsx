import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ProseBlock, PageShell, Section, Container,
  WhoItsFor, ProcessSteps, InvestmentBand, KeyFacts, RelatedLinks, ComparisonTable,
} from '@/components/library';
import { authors } from '@/lib/authority-data';

const URL = 'https://www.usukaccountants.com/services/us-expat-tax/streamlined-filing';

export const metadata: Metadata = {
  title: 'Streamlined Filing Service for Americans in the UK',
  description:
    'Behind on US taxes? We prepare the IRS Streamlined Foreign Offshore pack for Americans in the UK: three returns, six FBARs and the certification.',
  alternates: { canonical: URL },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const faqs = [
  {
    q: 'Who qualifies for the Streamlined Filing Compliance Procedures?',
    a: 'US taxpayers whose failure to file was non-willful, meaning a genuine misunderstanding rather than deliberate evasion. Americans living abroad use the Streamlined Foreign Offshore Procedures, under which the IRS does not impose failure-to-file or FBAR penalties, provided the eligibility conditions are met and the package is complete and accurate.',
  },
  {
    q: 'How many years do I need to file under Streamlined?',
    a: 'Typically the last three years of US federal tax returns and the last six years of FBARs (FinCEN Form 114), plus a signed statement certifying that your previous non-compliance was non-willful.',
  },
  {
    q: 'Will I have to pay penalties?',
    a: 'For Americans living abroad who qualify under the Streamlined Foreign Offshore Procedures, the usual late-filing penalties are not applied where the conditions are met: you pay any tax due plus interest, but not the failure-to-file or FBAR penalties that would otherwise apply. Getting the non-willful certification right is essential.',
  },
  {
    q: 'What happens if I keep ignoring it?',
    a: 'The Streamlined programme is a voluntary disclosure route and may not stay open, or available to you, indefinitely. If the IRS contacts you first, you generally lose access to it. Coming forward proactively is almost always the better position, and the sooner the better.',
  },
  {
    q: 'Is the Streamlined procedure still open in 2026?',
    a: 'Yes. The IRS page for US taxpayers residing outside the United States (the Streamlined Foreign Offshore Procedures) was updated on 11 July 2026 and the procedure remains available. The IRS can change or end it at any time, and it closes to you once the IRS has opened an examination or contacted you about the missing years, which is why coming forward early matters.',
  },
  {
    q: 'What is Form 14653?',
    a: 'Form 14653 is the certification that goes with a Streamlined Foreign Offshore submission. You sign it under penalties of perjury, confirming that you meet the non-residency requirement and setting out, in your own words, why the failure to file was non-willful. We draft it from your facts and you review every line before signing; it is your statement, not ours.',
  },
  {
    q: 'I filed my returns but missed the FBARs. Do I still need Streamlined?',
    a: 'Usually not. If the income from your foreign accounts was on your US returns and the tax was paid, the missing FBARs can be filed late through FinCEN with the reason for late filing given on the form. Streamlined is for cases where income or returns were also missed. Our delinquent FBAR guide and the guide to the late filing explanation cover that route.',
  },
  {
    q: 'Can you handle the whole Streamlined process for me?',
    a: 'Yes. We assess your eligibility, prepare the required returns and FBARs, draft the non-willful certification, and file the complete package, all handled by a US specialist and independently reviewed. Most clients find it far less daunting than expected.',
  },
];

export default function StreamlinedFiling() {
  return (
    <PageShell
      url={URL}
      eyebrow="US Expat Tax · Streamlined Filing"
      title="Streamlined Filing service for Americans in the UK"
      answer="The IRS Streamlined Filing Compliance Procedures let Americans abroad whose non-compliance was non-wilful catch up under a procedure that waives the usual late-filing penalties where the conditions are met. That typically means three years of tax returns and six years of FBARs, plus a non-willful certification. It is the standard route back into compliance, and we handle the entire process for you."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'US Expat Tax', href: '/services/us-expat-tax' },
        { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing' },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2026-01-20"
      dateModified="2026-10-20"
      faqs={faqs}
      service={{
        url: URL,
        name: 'IRS Streamlined Filing Compliance Procedures',
        description: 'IRS Streamlined Foreign Offshore catch-up for non-willful Americans abroad: three years of returns, six years of FBARs and the non-willful certification.',
        serviceType: 'Tax Compliance',
      }}
      ctaTitle="Come into compliance with confidence"
      ctaIntro="Email us in confidence. We'll tell you honestly whether Streamlined is right for you and what it involves."
    >
      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
              <p>
                If you&rsquo;ve realised you should have been filing US taxes from the UK and haven&rsquo;t, you are
                not alone. Thousands of Americans abroad simply didn&rsquo;t know the rules, and the position is
                usually recoverable if you act before the IRS contacts you. The IRS created the <strong>Streamlined Filing Compliance Procedures</strong> for
                exactly this situation.
              </p>
              <p>
                For people living outside the US whose oversight was genuine, the IRS states that a qualifying
                submission is <strong>not subject to the late-filing, accuracy or FBAR penalties</strong> that would
                otherwise apply. The key is doing it properly: the right years, the right forms, and a well-drafted
                non-willful certification.
              </p>
              <p>
                <strong>We handle Streamlined cases regularly</strong> and will give you a straight answer about
                whether it fits your situation before you commit to anything.
              </p>
            </div>
            <KeyFacts
              title="Streamlined at a glance"
              facts={[
                { label: 'Who', value: 'Non-willful US persons abroad' },
                { label: 'Tax returns', value: 'Last 3 years' },
                { label: 'FBARs', value: 'Last 6 years' },
                { label: 'Certification', value: 'Non-willful statement' },
                { label: 'Penalty (foreign)', value: 'Waived if eligible' },
                { label: 'Best time to act', value: 'Before the IRS contacts you' },
              ]}
            />
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-2xl font-semibold text-ink">Streamlined Foreign vs Streamlined Domestic</h2>
            <p className="mt-3 text-muted">There are two Streamlined tracks. Which one applies depends chiefly on whether you meet the non-residency test, broadly whether you have been living outside the US. Most Americans in the UK fall under the Foreign procedure, under which the IRS does not charge the failure-to-file or FBAR penalties where the eligibility conditions are met.</p>
          </div>
          <div className="mx-auto mt-8 max-w-3xl">
            <ComparisonTable
              data={{
                columns: ['Streamlined Foreign (SFOP)', 'Streamlined Domestic (SDOP)'],
                highlightColumn: 0,
                rows: [
                  { label: 'Typically for', values: ['US persons living abroad', 'US-resident taxpayers'] },
                  { label: 'Residency test', values: ['Meets non-residency requirement', 'Does not meet it'] },
                  { label: 'Miscellaneous offshore penalty', values: ['Generally waived', '5%'] },
                  { label: 'Tax returns required', values: ['Last 3 years', 'Last 3 years'] },
                  { label: 'FBARs required', values: ['Last 6 years', 'Last 6 years'] },
                  { label: 'Non-willful certification', values: [true, true] },
                  { label: 'Common audience', values: ['Americans in the UK', 'Those who have returned to the US'] },
                ],
              }}
            />
            <p className="mt-4 text-sm text-muted">Both tracks require the same core package; the key differences are eligibility and whether a penalty applies. If you are unsure which fits you, that is exactly what the eligibility review confirms. See also our guides to <Link href="/resources/blog/irs-form-8833-explained" className="text-navy underline hover:text-gold">Form 8833</Link> and the <Link href="/resources/blog/us-uk-tax-treaty-explained" className="text-navy underline hover:text-gold">US-UK tax treaty</Link>.</p>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-2xl font-semibold text-ink">What to prepare</h2>
            <p className="mt-3 text-muted">Having these to hand makes the process faster. Do not worry if some are missing. Part of the eligibility review is identifying what is needed and how to obtain it.</p>
            <ul className="mt-4 space-y-2 text-muted">
              <li>Income records for the last three years (employment, self-employment, pensions, investments).</li>
              <li>Foreign account statements or balances for each of the last six years, for the FBARs.</li>
              <li>Details of UK pensions, ISAs and any rental property.</li>
              <li>Your Social Security Number and any prior US filings.</li>
              <li>A note of the circumstances behind the missed filings, to support the non-willful certification.</li>
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-2xl font-semibold text-ink">Who does not qualify</h2>
            <p className="mt-3 text-muted">Streamlined is designed for genuine, non-willful oversights. It is generally not available where:</p>
            <ul className="mt-4 space-y-2 text-muted">
              <li>The failure to file was willful, a deliberate choice to avoid filing rather than a good-faith misunderstanding.</li>
              <li>The IRS has already opened an examination or investigation into your returns.</li>
              <li>The IRS has already contacted you about the delinquency.</li>
            </ul>
            <p className="mt-3 text-sm text-muted">If any of these apply, other routes may exist, but Streamlined itself is unlikely to be the right one, and specialist advice is essential.</p>
          </div>
        </Container>
      </Section>

      <WhoItsFor
        title="This is for you if…"
        items={[
          'You\u2019re a US citizen or green card holder living in the UK',
          'You haven\u2019t filed US returns for several years',
          'Your non-compliance was a genuine misunderstanding',
          'You want to fix it before the IRS reaches you first',
          'You have foreign bank accounts you haven\u2019t reported',
          'You want it handled discreetly and correctly',
        ]}
      />

      <ProcessSteps
        title="How we bring you into compliance"
        steps={[
          { title: 'Eligibility review', description: 'A confidential assessment of whether Streamlined fits and what it will involve.' },
          { title: 'Prepare the package', description: 'Three years of returns, six years of FBARs, and your non-willful certification.' },
          { title: 'Independent review', description: 'Every file checked by a second US specialist before anything is submitted.' },
          { title: 'File & resolve', description: 'We submit the complete package and guide you through to a clean, current status.' },
        ]}
      />

      <InvestmentBand
        fromLabel="Quoted in writing, case by case"
        points={[
          'Eligibility review included, by email, before you commit',
          'One written quote for the whole Streamlined package',
          'Returns, FBARs and the Form 14653 certification included',
          'Specialist preparation with independent review',
        ]}
        note="Streamlined is a defined scope, so once we have reviewed your facts we quote it in writing, case by case, with no open-ended billing."
      />

      <RelatedLinks
        title="Further reading"
        links={[
          {
            label: 'Streamlined vs Delinquent FBAR',
            href: '/resources/compare/streamlined-filing-vs-delinquent-fbar',
            description: 'Which catch-up route fits your situation',
          },
          { label: 'Delinquent FBAR guide', href: '/resources/guides/delinquent-fbar', description: 'Filing late FBARs after the July 2026 IRS change' },
          { label: 'FBAR late filing explanation', href: '/resources/guides/fbar-late-filing-explanation', description: 'What the reason box on the form should say' },
          {
            label: 'US Tax Returns hub',
            href: '/services/us-expat-tax/us-tax-returns/hub',
            description: 'The complete step-by-step guide to filing your US return from the UK, in order.',
          },
          { label: 'Haven\u2019t filed US taxes from the UK?', href: '/resources/blog/havent-filed-us-taxes-living-in-uk', description: 'The safe route back to compliance' },
          { label: 'Why is my ISA a problem for US taxes?', href: '/resources/blog/why-is-my-isa-a-problem-for-us-taxes', description: 'A common reason returns need fixing' },
        ]}
      />

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5 text-[15px]">
          <li>IRS, <a href="https://www.irs.gov/individuals/international-taxpayers/streamlined-filing-compliance-procedures" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Streamlined filing compliance procedures</a>: eligibility, the non willful requirement and what the procedures cover.</li>
          <li>IRS, <a href="https://www.irs.gov/individuals/international-taxpayers/us-taxpayers-residing-outside-the-united-states" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">U.S. taxpayers residing outside the United States</a>: the Streamlined Foreign Offshore Procedures: the returns, FBARs and certification required.</li>
        </ul>
        <p className="text-sm">
          These are the primary sources for the rules described on this page. The page is general information, not
          advice on your circumstances.
        </p>
      </ProseBlock>

      <RelatedLinks
        title="Explore related areas"
        links={[
          { label: 'US Expat Tax', href: '/services/us-expat-tax', description: 'The full picture of US filing from abroad.' },
          { label: 'FBAR Filing', href: '/services/us-expat-tax/fbar-filing', description: 'Reporting foreign accounts over $10,000.' },
          { label: 'Americans in the UK', href: '/who-we-help/us-citizens-in-uk', description: 'Built for US citizens living in the UK.' },
        ]}
      />
    </PageShell>
  );
}
