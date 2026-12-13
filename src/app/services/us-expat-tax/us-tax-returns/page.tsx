import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ProseBlock, PageShell, Section, Container,
  WhoItsFor, ProcessSteps, KeyFacts, RelatedLinks,
} from '@/components/library';
import { authors } from '@/lib/authority-data';

const URL = 'https://www.usukaccountants.com/services/us-expat-tax/us-tax-returns';

export const metadata: Metadata = {
  title: 'US Tax Returns for Americans in the UK',
  description:
    'US tax returns prepared for Americans and green card holders in the UK: who must file, the expat deadlines, the reliefs, and what we need from you.',
  alternates: { canonical: URL },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const faqs = [
  {
    q: 'Do US citizens living in the UK have to file US tax returns?',
    a: 'Yes. The United States taxes its citizens and green card holders on their worldwide income regardless of where they live, so Americans in the UK must file a US federal return (Form 1040) every year, even if they owe nothing after reliefs such as the Foreign Earned Income Exclusion or the Foreign Tax Credit. This is known as citizenship-based taxation.',
  },
  {
    q: 'Do I still have to file if I owe no US tax?',
    a: 'Usually yes. The filing obligation is separate from whether tax is due. Foreign tax credits, exclusions and treaty provisions may reduce or eliminate additional US federal income tax, depending on your circumstances, but the return is still required, often with FBAR and FATCA reports alongside it.',
  },
  {
    q: 'What is the US tax filing deadline for Americans abroad?',
    a: 'The standard deadline is 15 April, but US persons living abroad receive an automatic extension to 15 June to file. A further extension to 15 October is available on request. Any US tax owed is still due by 15 April, so interest can accrue from then even when the filing deadline is later.',
  },
  {
    q: 'How much can I exclude under the Foreign Earned Income Exclusion?',
    a: 'For the 2025 tax year, filed in 2026, the maximum Foreign Earned Income Exclusion is $130,000 per person, claimed on Form 2555. It applies to salary and self-employment income only, not to pensions, rental or investment income, and you must meet either the bona fide residence test or the 330-day physical presence test. For most Americans employed in the UK, where UK tax is higher than US tax, the Foreign Tax Credit on Form 1116 gives a better result than the exclusion, and the two cannot be used on the same income.',
  },
  {
    q: 'How do I avoid being taxed twice on the same income?',
    a: 'Through the Foreign Earned Income Exclusion, the Foreign Tax Credit and the US–UK tax treaty. Used correctly and in the right combination, these reliefs are designed to stop the same income being taxed twice, but the right approach depends on your income mix.',
  },
  {
    q: 'Do I need to file a US state return as well?',
    a: 'It depends on the state and your ties to it. Some US states continue to consider you a resident for tax purposes after you move abroad, while others do not. We assess your state position as part of preparing your federal return.',
  },
  {
    q: 'What other US filings might I need besides the 1040?',
    a: 'Commonly the FBAR (FinCEN Form 114) for foreign accounts, Form 8938 under FATCA for foreign assets, Form 2555 for the Foreign Earned Income Exclusion, Form 1116 for the Foreign Tax Credit, and, for company owners, Form 5471. Which apply depends on your circumstances, and they should be prepared together so they stay consistent.',
  },
  {
    q: 'How much does a US tax return cost?',
    a: 'Our guide price for a US federal return starts from £450. The fee depends on your income types and the forms required, and it is fixed and confirmed in writing before any work begins. The FBAR, a state return and company forms are quoted separately where they apply.',
  },
  {
    q: 'What documents do you need to prepare my US return?',
    a: 'Your last US return if you have one, UK pay records for the calendar year, your UK tax return or calculation, statements for interest, dividends, investments and pensions, rental figures, and the highest balance in the year for each non US account. You upload them through our secure portal once you are a client.',
  },
];

export default function UsTaxReturns() {
  return (
    <PageShell
      url={URL}
      eyebrow="US Expat Tax · US Tax Returns"
      title="US tax returns for Americans in the UK"
      answer="US citizens and green card holders must file a US federal tax return (Form 1040) on their worldwide income every year, wherever they live. This is citizenship-based taxation. Americans in the UK get an automatic filing extension to 15 June, and reliefs such as the Foreign Earned Income Exclusion, the Foreign Tax Credit and the US–UK treaty may reduce or eliminate additional US federal income tax, depending on your circumstances. You must still file, often alongside FBAR and FATCA reports."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'US Expat Tax', href: '/services/us-expat-tax' },
        { label: 'US Tax Returns', href: '/services/us-expat-tax/us-tax-returns' },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2026-06-25"
      dateModified="2026-10-20"
      faqs={faqs}
      service={{
        url: URL,
        name: 'US Federal Tax Returns for Americans Abroad',
        description: 'Preparation of US federal (and where needed state) tax returns for US citizens and green card holders living in the UK, coordinated with UK filings.',
        serviceType: 'Tax Preparation',
      }}
      ctaTitle="Need to file your US return from the UK?"
      ctaIntro="Whether you are up to date or just realising you should have been filing, email us and we'll map what you need to file, and claim the reliefs that prevent the same income being taxed in both countries."
    >
      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
              <p>
                The United States is one of the very few countries that taxes its citizens on their{' '}
                <strong>worldwide income regardless of where they live</strong>. This is called{' '}
                <strong>citizenship-based taxation</strong>, and it means that if you are a US citizen or green card
                holder living in the UK, you must file a <strong>US federal tax return (Form 1040) every year</strong>,
                even if all your income is British and you have not set foot in the US.
              </p>
              <p>
                The part that reassures most people: filing a return is <strong>not</strong> the same as owing tax.
                Foreign tax credits, exclusions and treaty provisions may reduce or eliminate additional US federal
                income tax, depending on your individual circumstances. But the obligation
                to <em>file</em> remains, and often comes with FBAR and FATCA reports alongside.
              </p>
              <p>
                There is also a timing point worth knowing: Americans abroad get an <strong>automatic extension to
                15 June</strong> to file, with a further extension to 15 October available on request. Any tax owed is
                still due by 15 April, but the filing date is more generous than many expats realise.
              </p>
            </div>
            <div className="lg:pt-2">
              <KeyFacts
                title="US tax returns at a glance"
                facts={[
                  { label: 'Form', value: 'Form 1040' },
                  { label: 'Taxed on', value: 'Worldwide income' },
                  { label: 'File even if', value: '$0 US tax owed' },
                  { label: 'Expat deadline', value: '15 Jun (auto)' },
                  { label: 'Further extension', value: '15 Oct on request' },
                  { label: 'Payment due', value: '15 Apr' },
                ]}
              />
            </div>
          </div>
        </Container>
      </Section>

      <WhoItsFor
        title="Who must file a US return"
        items={[
          'US citizens living in the UK, including dual citizens',
          '"Accidental Americans" who acquired citizenship by birth or parentage',
          'Green card holders, even after leaving the US',
          'Self-employed Americans and freelancers working in the UK',
          'Anyone who has not filed and has realised they should have',
          'US persons with UK income, investments, property or a business',
        ]}
      />

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
            <h2 className="font-display text-2xl font-semibold text-ink">How it all fits together</h2>
            <p>
              Your US return rarely stands alone. It is the centre of a small set of filings and reliefs that work
              together, and getting them coordinated is what keeps you compliant and prevents double taxation:
            </p>
            <p>
              The <Link href="/services/us-expat-tax/foreign-tax-credit" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Foreign Tax Credit</Link>{' '}
              and the{' '}
              <Link href="/services/us-expat-tax/foreign-earned-income-exclusion" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Foreign Earned Income Exclusion</Link>{' '}
              are the two main ways to avoid paying tax twice. The choice between them matters, and the{' '}
              <Link href="/services/us-expat-tax/us-uk-tax-treaty" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">US–UK tax treaty</Link>{' '}
              sits alongside them for pensions and specific income types.
            </p>
            <p>
              Separately, you may need to report foreign accounts on the{' '}
              <Link href="/services/us-expat-tax/fbar-filing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">FBAR</Link>{' '}
              and foreign assets under{' '}
              <Link href="/services/us-expat-tax/fatca-compliance" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">FATCA on Form 8938</Link>. If you own a non-US company, there is also{' '}
              <Link href="/services/us-expat-tax/form-5471" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Form 5471</Link>{' '}
              to consider. And if you have fallen behind on any of this,{' '}
              <Link href="/services/us-expat-tax/streamlined-filing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Streamlined Filing</Link>{' '}
              is usually the route back.
            </p>
            <p>
              For a step-by-step walkthrough that ties every one of these filings together in order,
              see our{' '}
              <Link href="/services/us-expat-tax/us-tax-returns/hub" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">
                complete US Tax Returns hub
              </Link>
              .
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink">Common mistakes we see</h2>
            <p>
              The big ones: not filing at all because &ldquo;I don&rsquo;t owe anything&rdquo; (the obligation is to
              file, not just to pay); missing the <strong>FBAR or FATCA</strong> reports that go alongside the return;
              choosing the <strong>wrong relief</strong> and leaving money on the table; forgetting a{' '}
              <strong>US state return</strong> where one is still due; and assuming the deadline is 15 April when
              expats actually have until 15 June to file.
            </p>
          </div>
        </Container>
      </Section>

      <ProcessSteps
        eyebrow="How we handle it"
        title="One coordinated US filing, done properly"
        steps={[
          { title: 'Understand', description: 'We review your income, residency, accounts and assets to see exactly what you must file.' },
          { title: 'Optimise reliefs', description: 'We apply the FEIE, Foreign Tax Credit and treaty in the combination that fits your facts, to relieve double taxation as far as the rules allow.' },
          { title: 'Prepare everything', description: 'Federal return, any state return, and FBAR/FATCA where needed, prepared together and kept consistent.' },
          { title: 'Review & file', description: 'Prepared by a US specialist and independently reviewed, then filed with a clear record for you.' },
        ]}
      />

      <RelatedLinks
        title="Further reading"
        links={[
          { label: 'Late and unfiled US returns', href: '/services/us-expat-tax/late-unfiled-us-tax-returns', description: 'Missed returns or never filed: the routes and what we prepare' },
          { label: 'How to file a US return from the UK', href: '/resources/blog/form-1040-guide-americans-living-in-uk', description: 'Step by step: thresholds, dates, what to gather and the reports' },
          { label: 'Running a UK company as a US citizen', href: '/resources/blog/running-a-uk-limited-company-as-a-us-citizen', description: 'Every US obligation a UK Ltd creates' },
          { label: 'Freelancer and contractor US tax forms', href: '/resources/blog/freelancer-contractor-uk-us-tax-forms', description: 'Schedule C, Form 2555 or 1116, FBAR and 8938 for UK freelancers' },
          { label: 'Selling a UK home as a US citizen', href: '/resources/blog/selling-uk-home-as-us-citizen', description: 'The exclusion, the currency gain and the UK 60-day rule' },
          { label: 'Self-employed in the UK as an American', href: '/resources/blog/self-employed-in-uk-us-tax-obligations', description: 'Your US obligations and the SE-tax exemption' },
        ]}
      />

      <ProseBlock eyebrow="The service" title="What our US return service includes">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Form 1040</strong> with the schedules your income calls for: employment, self-employment, interest, dividends, rental income, pensions and gains.</li>
          <li><strong>Relief from double tax</strong>: Form 1116 for the Foreign Tax Credit or Form 2555 for the Foreign Earned Income Exclusion. The choice between them can affect both your current and future US tax position. We consider your circumstances, the foreign tax credits available and any restrictions on changing elections before settling the treatment.</li>
          <li><strong>Form 8938</strong> where your foreign assets are over the reporting threshold, and <strong>Form 8833</strong> where the return relies on the treaty.</li>
          <li><strong>E-filing</strong> with the IRS, and a full copy of the filed return for your records.</li>
          <li><strong>Figures that agree with your UK return.</strong> Where we prepare both, they are prepared side by side.</li>
        </ul>
        <p>
          The <Link href="/services/us-expat-tax/fbar-filing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">FBAR</Link>, a US state return and 
          <Link href="/services/us-expat-tax/form-5471" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Form 5471</Link> for a UK company are quoted separately
          where they apply, so you only pay for what your situation needs. Guide prices are on our 
          <Link href="/pricing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">pricing page</Link>, and every fee is fixed and confirmed in writing before work starts.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="Documents" title="What we need from you" tone="porcelain">
        <p>Once you are a client, you upload these through the secure portal. Nothing needs to be sent before then.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Your last filed US return, if you have one.</li>
          <li>UK pay records for the calendar year: P60, P45, or payslips for January to December.</li>
          <li>Your UK Self Assessment return or tax calculation, if you file one.</li>
          <li>Accounts or a summary of income and costs if you are self-employed.</li>
          <li>Bank interest, dividend and investment statements, including ISAs.</li>
          <li>Pension statements for UK and US plans.</li>
          <li>Rental income and expenses, and completion statements for any property sold.</li>
          <li>The highest balance in the year for each non US account, for the FBAR and Form 8938.</li>
          <li>Details of any company you own or direct.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Dates" title="The dates that matter">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>15 April:</strong> any US tax owed is due. Interest runs from this date even if you file later.</li>
          <li><strong>15 June:</strong> the automatic filing date for US citizens and residents living outside the United States.</li>
          <li><strong>15 October:</strong> the extended filing date, if an extension is requested on Form 4868.</li>
          <li><strong>FBAR:</strong> due 15 April, with an automatic extension to 15 October.</li>
          <li><strong>31 January:</strong> the UK Self Assessment online filing and payment date, for the UK tax year that ended the previous 5 April.</li>
        </ul>
        <p>
          The two countries use different tax years. The US year is the calendar year and the UK year runs from 6 April
          to 5 April, so one US return draws on parts of two UK tax years. That is the most common reason figures on the
          two returns fail to agree.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5 text-[15px]">
          <li>IRS, <a href="https://www.irs.gov/individuals/international-taxpayers/us-citizens-and-resident-aliens-abroad" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">U.S. citizens and resident aliens abroad</a>: who must file, the automatic two month extension and filing from abroad.</li>
          <li>IRS, <a href="https://www.irs.gov/forms-pubs/about-publication-54" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Publication 54, Tax Guide for U.S. Citizens and Resident Aliens Abroad</a>: the main IRS guide for Americans living overseas.</li>
          <li>IRS, <a href="https://www.irs.gov/forms-pubs/about-form-1040" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">About Form 1040</a>: the return itself, with current instructions and schedules.</li>
        </ul>
        <p className="text-sm">
          These are the primary sources for the rules described on this page. The page is general information, not
          advice on your circumstances.
        </p>
      </ProseBlock>

      <RelatedLinks
        title="Related areas we handle"
        links={[
          { label: 'Foreign Tax Credit', href: '/services/us-expat-tax/foreign-tax-credit', description: 'Offset US tax with UK tax paid' },
          { label: 'W-8BEN, W-8BEN-E or W-9?', href: '/services/us-expat-tax/w-8ben-us-withholding-forms', description: 'US citizens give a W-9; the right form for US income' },
          { label: 'FEIE', href: '/services/us-expat-tax/foreign-earned-income-exclusion', description: 'Exclude foreign earned income' },
          { label: 'FBAR Filing', href: '/services/us-expat-tax/fbar-filing', description: 'Report foreign accounts over $10,000' },
          { label: 'FATCA Compliance', href: '/services/us-expat-tax/fatca-compliance', description: 'Report foreign assets on Form 8938' },
          { label: 'US–UK Tax Treaty', href: '/services/us-expat-tax/us-uk-tax-treaty', description: 'Treaty relief for pensions and more' },
          { label: 'US Tax Deadlines', href: '/resources/calculators/us-expat-deadlines', description: 'Free tool: your key dates this year' },
        ]}
      />
    </PageShell>
  );
}
