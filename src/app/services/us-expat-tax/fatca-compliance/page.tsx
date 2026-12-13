import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ProseBlock, PageShell, Section, Container,
  WhoItsFor, ProcessSteps, KeyFacts, RelatedLinks, ComparisonTable,
} from '@/components/library';
import { authors } from '@/lib/authority-data';

const URL = 'https://www.usukaccountants.com/services/us-expat-tax/fatca-compliance';

export const metadata: Metadata = {
  title: 'FATCA Compliance & Form 8938 for Americans in UK',
  description:
    'Form 8938 prepared with your US return for Americans in the UK: who must file, the thresholds, what counts, and how it differs from the FBAR.',
  alternates: { canonical: URL },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const faqs = [
  {
    q: 'What is FATCA, and what is Form 8938?',
    a: 'FATCA (the Foreign Account Tax Compliance Act) requires US persons to report specified foreign financial assets to the IRS on Form 8938, filed with your federal tax return, once the total value of those assets exceeds the relevant threshold. It reports assets, not just bank accounts, and is separate from the FBAR.',
  },
  {
    q: 'How is Form 8938 different from the FBAR?',
    a: 'They are separate filings. The FBAR (FinCEN Form 114) goes to the US Treasury and reports foreign accounts once their combined value tops $10,000. Form 8938 goes to the IRS with your tax return, reports a broader range of foreign financial assets, and has higher thresholds that vary by filing status and whether you live abroad. Many Americans in the UK have to file both.',
  },
  {
    q: 'What are the Form 8938 thresholds?',
    a: 'For a US person living abroad who files as single or married filing separately, Form 8938 is required if specified foreign financial assets exceed $200,000 on the last day of the year or $300,000 at any point during the year. For married filing jointly abroad the figures are $400,000 and $600,000. Thresholds for people living in the US are much lower ($50,000 and $75,000 single). These are IRS figures, not indexed each year; our tax data page links to the source. We will tell you whether you cross it.',
  },
  {
    q: 'What counts as a specified foreign financial asset?',
    a: 'Broadly, foreign financial accounts plus other foreign financial assets held for investment, such as foreign stocks or securities not held in an account, interests in foreign entities, and certain foreign financial instruments. UK investment accounts, certain pensions and holdings can fall within scope.',
  },
  {
    q: 'Do I file Form 8938 instead of the FBAR, or as well?',
    a: 'Often as well. The two have different agencies, thresholds and definitions, and filing one does not satisfy the other. A large number of Americans in the UK are required to file both, which is why they should be prepared together and kept consistent.',
  },
  {
    q: 'I hold UK funds or an ISA. Is there anything else to watch?',
    a: 'Possibly. Many UK pooled investments, including funds held within ISAs, can be treated as PFICs (passive foreign investment companies) for US tax, which carries its own complex reporting and punitive default tax treatment. This is a common and costly trap, and well worth reviewing with a specialist before you invest or file.',
  },
  {
    q: 'What do you need from me to prepare Form 8938?',
    a: 'Year-end and highest values for each non US account, investment, pension and policy, the provider details, and the income each one produced in the year. You upload them through our secure portal once you are a client.',
  },
  {
    q: 'Do I need Form 8938 if I do not have to file a US tax return?',
    a: 'No. Form 8938 is attached to the income tax return, so if you are not required to file a return for the year you do not need to file Form 8938, even if your assets are over the threshold. The FBAR is a separate report and may still be required.',
  },
];

const fbarVs8938 = {
  columns: ['Form 8938 (FATCA)', 'FBAR (FinCEN 114)'],
  highlightColumn: 1,
  rows: [
    { label: 'Filed with', values: ['IRS, with your tax return', 'US Treasury (FinCEN)'] },
    { label: 'Reports', values: ['Foreign financial assets', 'Foreign financial accounts'] },
    { label: 'Threshold', values: ['Higher; varies by status & residence', '$10,000 aggregate'] },
    { label: 'How it is filed', values: ['Attached to Form 1040', 'Electronically via BSA E-Filing'] },
    { label: 'Covers non-account assets', values: [true, false] },
    { label: 'Many UK-based Americans file', values: ['Often both', 'Often both'] },
  ],
};

export default function FatcaCompliance() {
  return (
    <PageShell
      url={URL}
      eyebrow="US Expat Tax · FATCA"
      title="FATCA compliance and Form 8938"
      answer="FATCA (the Foreign Account Tax Compliance Act) requires US persons to report specified foreign financial assets to the IRS on Form 8938, filed with their tax return, once those assets exceed the relevant threshold. Form 8938 reports assets, not just bank accounts, and its thresholds are higher than the FBAR's and vary by filing status and whether you live abroad. Many Americans in the UK have to file both Form 8938 and the FBAR."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'US Expat Tax', href: '/services/us-expat-tax' },
        { label: 'FATCA Compliance', href: '/services/us-expat-tax/fatca-compliance' },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2026-06-25"
      dateModified="2026-10-20"
      faqs={faqs}
      service={{
        url: URL,
        name: 'FATCA Compliance (Form 8938)',
        description: 'Preparation of Form 8938 for US persons in the UK, coordinated with FBAR reporting and reviewed for accuracy.',
        serviceType: 'Tax Compliance',
      }}
      ctaTitle="Not sure if you cross the FATCA threshold?"
      ctaIntro="The thresholds depend on your status and where you live, and UK funds can carry hidden traps. Email us and we'll tell you exactly what you need to file."
    >
      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
              <p>
                <strong>FATCA</strong>, the Foreign Account Tax Compliance Act, is the rule behind{' '}
                <strong>Form 8938</strong>. If you are a US person and your <strong>specified foreign financial
                assets</strong> exceed the relevant threshold, you must report them to the IRS on Form 8938, filed{' '}
                <strong>with your tax return</strong>.
              </p>
              <p>
                What catches people out is the difference from the FBAR. The FBAR reports{' '}
                <strong>accounts</strong> to the US Treasury at a $10,000 threshold. Form 8938 reports a broader set
                of <strong>assets</strong> to the IRS, at <strong>higher thresholds that vary by your filing status
                and whether you live abroad</strong>. They overlap, but they are not the same, and many Americans in
                the UK have to file <strong>both</strong>.
              </p>
              <p>
                FATCA is also why UK banks and investment providers ask whether you are a US person: they report
                US-owned accounts under the same law. So even accounts you think of as purely &ldquo;British&rdquo;
                are visible to the US system.
              </p>
            </div>
            <div className="lg:pt-2">
              <KeyFacts
                title="FATCA / Form 8938 at a glance"
                facts={[
                  { label: 'Form', value: 'Form 8938' },
                  { label: 'Filed with', value: 'IRS, with your return' },
                  { label: 'Reports', value: 'Foreign financial assets' },
                  { label: 'Threshold', value: 'Higher; varies by status' },
                  { label: 'vs FBAR', value: 'Often file both' },
                  { label: 'Watch', value: 'UK funds / PFIC traps' },
                ]}
              />
            </div>
          </div>
        </Container>
      </Section>

      <WhoItsFor
        title="Who needs to think about FATCA"
        items={[
          'Americans in the UK whose foreign assets exceed the Form 8938 threshold',
          'Dual citizens with UK investments, pensions or securities',
          'Green card holders holding UK financial assets',
          'Anyone already filing an FBAR with a larger asset base',
          'People holding UK funds or ISAs (potential PFIC exposure)',
          'Those unsure whether their UK holdings are reportable assets',
        ]}
      />

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
            <h2 className="font-display text-2xl font-semibold text-ink">FATCA (Form 8938) vs the FBAR</h2>
            <p>
              These are the two reports Americans abroad most often confuse, and frequently must file together.
              They serve different agencies, use different thresholds, and define what is reportable differently.
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-3xl">
            <ComparisonTable data={fbarVs8938} />
          </div>
          <div className="mx-auto mt-6 max-w-prose text-[15px] leading-relaxed text-muted">
            <p>
              See the FBAR side in full on our{' '}
              <Link href="/services/us-expat-tax/fbar-filing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">FBAR filing guide</Link>, or{' '}
              <Link href="/resources/calculators/fbar-checker" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">check your FBAR position</Link>{' '}
              in under a minute.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="porcelain">
        <Container>
          <div className="mx-auto max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
            <h2 className="font-display text-2xl font-semibold text-ink">Common mistakes we see</h2>
            <p>
              The usual errors: assuming filing the <strong>FBAR covers FATCA</strong> (or vice versa) when both may
              be required; missing assets that are not held in an &ldquo;account&rdquo;, such as directly held
              foreign securities or interests in entities; applying the <strong>wrong threshold</strong> for your
              residence status; and overlooking that many <strong>UK funds and ISAs can be PFICs</strong>, which
              brings separate, punitive US reporting.
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink">The UK fund / PFIC trap</h2>
            <p>
              This deserves a specific warning. Many ordinary UK pooled investments, including funds held inside an{' '}
              <strong>ISA</strong>, can be treated as <strong>PFICs</strong> (passive foreign investment companies)
              for US tax. PFICs carry complex reporting and a punitive default tax treatment that can erode returns.
              If you hold UK funds, or are about to, this is worth reviewing with a specialist <em>before</em> you
              file or invest, not after.
            </p>
          </div>
        </Container>
      </Section>

      <ProcessSteps
        eyebrow="How we handle it"
        title="FATCA and FBAR, prepared together"
        steps={[
          { title: 'Map your assets', description: 'We identify every foreign financial asset and account, and whether you cross the relevant thresholds.' },
          { title: 'Check for traps', description: 'We flag PFIC exposure in UK funds and ISAs, and any assets easy to overlook.' },
          { title: 'Prepare', description: 'We prepare Form 8938 with your return and the FBAR in parallel, kept fully consistent.' },
          { title: 'File & review', description: 'Filed by a US specialist and independently reviewed, with a clear record of what was reported.' },
        ]}
      />

      <RelatedLinks
        title="Further reading"
        links={[
          { label: 'Form 8938 (glossary)', href: '/resources/glossary/form-8938', description: 'Thresholds, what counts and how UK pensions are valued' },
          { label: 'FBAR vs Form 8938', href: '/resources/blog/fbar-vs-fatca-form-8938-uk-expats', description: 'Thresholds, filers and deadlines compared' },
          {
            label: 'US Tax Returns hub',
            href: '/services/us-expat-tax/us-tax-returns/hub',
            description: 'The complete step-by-step guide to filing your US return from the UK, in order.',
          },
          { label: 'Why is my ISA a problem for US taxes?', href: '/resources/blog/why-is-my-isa-a-problem-for-us-taxes', description: 'PFIC rules on UK investments' },
          { label: 'FATCA, defined', href: '/resources/glossary/fatca', description: 'The two arms of the law in plain English' },
          { label: 'Form 8938 explained', href: '/resources/forms/form-8938', description: 'The IRS form FATCA reporting uses' },
        ]}
      />

      <ProseBlock eyebrow="The service" title="What our Form 8938 service includes">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>A threshold check</strong> on your filing status and where you live, using year-end and highest values.</li>
          <li><strong>Form 8938</strong> prepared and filed with your <Link href="/services/us-expat-tax/us-tax-returns" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">US federal return</Link>.</li>
          <li><strong>The income from each asset</strong> traced to the line of the return where it is reported.</li>
          <li><strong>Agreement with your FBAR.</strong> The two reports cover overlapping accounts and should not disagree.</li>
          <li><strong>Related forms flagged</strong> where an asset calls for them, such as <Link href="/resources/forms/form-8621" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Form 8621</Link> for non US funds or <Link href="/services/us-expat-tax/form-5471" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Form 5471</Link> for a UK company.</li>
        </ul>
        <p>
          Form 8938 is part of the tax return, so if you are not required to file a US income tax return for the
          year, Form 8938 is not required either. The FBAR is separate and may still be due.
        </p>
        <p>Form 8938 is prepared with your US return. The fee is fixed and confirmed in writing before any work begins. See <Link href="/pricing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">our pricing</Link>.</p>
      </ProseBlock>

      <ProseBlock eyebrow="Before we start" title="What we need from you" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>Year-end and highest values for each non US account, investment, pension and policy.</li>
          <li>The provider&rsquo;s name and address and the account or policy number.</li>
          <li>The date an account was opened or closed, if that happened in the year.</li>
          <li>Details of shares you hold directly in a non US company, and of any interest in a non US trust or estate.</li>
          <li>The income each asset produced in the year: interest, dividends, gains or distributions.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Avoidable problems" title="Common mistakes with Form 8938">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Treating it as a replacement for the FBAR.</strong> They are separate reports to separate agencies, and many people need both.</li>
          <li><strong>Using the US thresholds while living abroad.</strong> The thresholds for people living outside the US are higher.</li>
          <li><strong>Leaving out assets that are not bank accounts.</strong> Directly held non US shares and some pensions and policies can count.</li>
          <li><strong>Reporting the asset but not its income.</strong> The form asks where the income appears on the return.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5 text-[15px]">
          <li>IRS, <a href="https://www.irs.gov/forms-pubs/about-form-8938" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">About Form 8938, Statement of Specified Foreign Financial Assets</a>: the form, its instructions and the reporting thresholds.</li>
          <li>IRS, <a href="https://www.irs.gov/businesses/comparison-of-form-8938-and-fbar-requirements" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Comparison of Form 8938 and FBAR requirements</a>: which assets go on which report.</li>
          <li>IRS, <a href="https://www.irs.gov/businesses/corporations/foreign-account-tax-compliance-act-fatca" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Foreign Account Tax Compliance Act (FATCA)</a>: the law behind the reporting.</li>
        </ul>
        <p className="text-sm">
          These are the primary sources for the rules described on this page. The page is general information, not
          advice on your circumstances.
        </p>
      </ProseBlock>

      <RelatedLinks
        title="Related areas we handle"
        links={[
          { label: 'FBAR Filing', href: '/services/us-expat-tax/fbar-filing', description: 'The companion foreign-account report' },
          { label: 'FBAR Checker', href: '/resources/calculators/fbar-checker', description: 'Free tool: do you need to file?' },
          { label: 'US Tax Returns', href: '/services/us-expat-tax/us-tax-returns', description: 'Federal filing for Americans abroad' },
          { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing', description: 'Behind on FBAR/FATCA? Catch up safely' },
          { label: 'US Citizens in the UK', href: '/who-we-help/us-citizens-in-uk', description: 'How we help Americans abroad' },
          { label: 'Dual Citizens', href: '/who-we-help/dual-citizens', description: 'US/UK dual-citizen tax guidance' },
        ]}
      />
    </PageShell>
  );
}
