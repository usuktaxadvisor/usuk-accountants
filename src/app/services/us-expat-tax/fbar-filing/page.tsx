import type { Metadata } from 'next';
import {
  ProseBlock, PageShell, Section, Container,
  WhoItsFor, ProcessSteps, KeyFacts, RelatedLinks, ComparisonTable,
} from '@/components/library';
import Link from 'next/link';
import { authors } from '@/lib/authority-data';

const URL = 'https://www.usukaccountants.com/services/us-expat-tax/fbar-filing';

export const metadata: Metadata = {
  title: 'FBAR Filing Service for Americans in the UK',
  description:
    'FBAR (FinCEN Form 114) prepared and e-filed for US persons in the UK: the $10,000 threshold, the deadline, and catching up on missed years.',
  alternates: { canonical: URL },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const faqs = [
  {
    q: 'Who has to file an FBAR?',
    a: 'A US person who has a financial interest in or signature authority over one or more foreign financial accounts, where the combined maximum value exceeded US$10,000 at any point during the calendar year. That covers US citizens (including dual citizens living abroad), green card holders, anyone meeting the substantial-presence test, and US entities.',
  },
  {
    q: 'Is the $10,000 threshold per account or in total?',
    a: 'In total. It is the aggregate of the highest balance each foreign account reached during the year, converted to US dollars. If the combined figure crossed $10,000 at any single moment, even briefly, every foreign account must be reported, including small ones.',
  },
  {
    q: 'When is the FBAR due?',
    a: 'The FBAR is due on 15 April, with an automatic extension to 15 October. You do not need to request the extension. It is filed electronically as FinCEN Form 114 through the BSA E-Filing System, separately from your federal tax return.',
  },
  {
    q: 'Does signature authority count even if I do not own the money?',
    a: 'Yes. If you can direct transactions on a foreign account, for example an employer, family or business account, that account can create an FBAR obligation for you once your reportable accounts cross the $10,000 aggregate, even though the funds are not yours.',
  },
  {
    q: 'What is the difference between the FBAR and Form 8938?',
    a: 'They are separate filings. The FBAR (FinCEN Form 114) goes to the US Treasury\u2019s Financial Crimes Enforcement Network and has a $10,000 aggregate threshold. Form 8938 is filed with the IRS as part of your tax return under FATCA and has higher thresholds that vary by filing status and whether you live abroad. Many Americans in the UK have to file both.',
  },
  {
    q: 'I have missed FBARs in previous years. What should I do?',
    a: 'It depends on one question: was the income from the accounts on your US returns? If yes, the missing reports can be filed late through FinCEN with the reason for late filing given on the form, and a penalty is not automatic. If no, late FBARs alone will not fix it; the IRS Streamlined Foreign Offshore Procedures are the usual route for non-willful filers, and a qualifying submission is not subject to FBAR or late-filing penalties. The IRS removed its Delinquent FBAR Submission Procedures page in July 2026, so the route you choose matters more than it did.',
  },
  {
    q: 'What do I write as the reason for filing an FBAR late?',
    a: 'There is no cover letter. The FinCEN form asks why the report is late: you choose a listed reason, or select "Other" and type up to 750 characters. Say what the accounts are, why the report was missed, how and when you found out, and that every year due has now been filed. Keep it factual and keep a fuller dated note for your own records. Our guide to the FBAR late filing explanation has two worked examples.',
  },
  {
    q: 'Should I talk to an accountant about a late FBAR?',
    a: 'If the only issue is a missed report and the income was on your returns, many people file themselves. Speak to a cross-border specialist first if income was unreported, balances were large, you are unsure which UK accounts count (pensions, ISAs, joint or business accounts), or the IRS or FinCEN has already written to you. Choosing the wrong route is the costly mistake, not the filing itself.',
  },
  {
    q: 'How much does it cost to have an FBAR prepared?',
    a: 'Our guide price for an FBAR starts from £200. The fee depends on the number of accounts and years involved, and it is fixed and confirmed in writing before any work begins.',
  },
  {
    q: 'What do you need from me to prepare my FBAR?',
    a: 'A list of every non US account you owned, shared or could sign on in the year, with the provider, account number and the highest balance each one reached. You upload statements through our secure portal once you are a client.',
  },
];

const fbarVs8938 = {
  columns: ['FBAR (FinCEN 114)', 'Form 8938 (FATCA)'],
  highlightColumn: 1,
  rows: [
    { label: 'Filed with', values: ['US Treasury (FinCEN)', 'IRS, with your tax return'] },
    { label: 'Threshold', values: ['$10,000 aggregate, any point in year', 'Higher; varies by status & residence'] },
    { label: 'How it is filed', values: ['Electronically via BSA E-Filing', 'Attached to Form 1040'] },
    { label: 'Deadline', values: ['15 Apr (auto-extends to 15 Oct)', 'With your return (incl. extensions)'] },
    { label: 'Counts signature authority', values: [true, false] },
    { label: 'Many UK-based Americans file', values: ['Yes', 'Often both'] },
  ],
};

export default function FbarFiling() {
  return (
    <PageShell
      url={URL}
      eyebrow="US Expat Tax · FBAR Filing"
      title="FBAR filing for Americans in the UK"
      answer="If you are a US person living in the UK and the combined value of your non-US financial accounts exceeded US$10,000 at any point in the year, you must file an FBAR (FinCEN Form 114) with the US Treasury. It is an information report, not a tax. It is filed separately from your tax return, due 15 April with an automatic extension to 15 October. We handle current-year FBARs and help you catch up on missed years."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'US Expat Tax', href: '/services/us-expat-tax' },
        { label: 'FBAR Filing', href: '/services/us-expat-tax/fbar-filing' },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2026-06-25"
      dateModified="2026-10-20"
      faqs={faqs}
      service={{
        url: URL,
        name: 'FBAR Filing (FinCEN Form 114)',
        description: 'Preparation and e-filing of the FBAR for US persons in the UK, including back-filing of missed years.',
        serviceType: 'Tax Compliance',
      }}
      ctaTitle="Need to file an FBAR, or catch up on missed years?"
      ctaIntro="Email us in confidence. We'll confirm whether you need to file, for which years, and handle the whole submission."
    >
      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
              <p>
                The <strong>FBAR</strong>, the Report of Foreign Bank and Financial Accounts, is filed on{' '}
                <strong>FinCEN Form 114</strong> and catches a lot of Americans in the UK by surprise. The first
                thing to know is that it is <strong>not a tax form</strong>. You do not pay anything
                when you file it; it is an information report filed with the US Treasury&rsquo;s Financial Crimes
                Enforcement Network (FinCEN), separately from your federal tax return.
              </p>
              <p>
                You generally must file if you are a US person (a US citizen, including dual citizens, a green card
                holder, or a US tax resident) and the <strong>combined value of your foreign financial accounts
                exceeded US$10,000 at any point</strong> during the calendar year. The threshold is an aggregate
                figure, not per account, and it is measured at the highest balance each account reached during the
                year.
              </p>
              <p>
                For Americans in the UK, the accounts that trigger this are usually ordinary ones: current and
                savings accounts, cash ISAs, UK investment accounts, and some UK pension arrangements, depending on their structure. Joint accounts held with
                a non-US spouse, and accounts you can merely operate, such as an employer or family account, can
                count too.
              </p>
            </div>
            <div className="lg:pt-2">
              <KeyFacts
                title="FBAR at a glance"
                facts={[
                  { label: 'Form', value: 'FinCEN 114' },
                  { label: 'Threshold', value: '$10,000 aggregate' },
                  { label: 'Measured', value: 'Highest balance, any point' },
                  { label: 'Deadline', value: '15 Apr \u2192 15 Oct' },
                  { label: 'Filed with', value: 'US Treasury (FinCEN)' },
                  { label: 'A tax?', value: 'No (information report)' },
                ]}
              />
            </div>
          </div>
        </Container>
      </Section>

      <WhoItsFor
        title="Who needs to file an FBAR"
        items={[
          'US citizens living in the UK, including "accidental Americans" and dual citizens',
          'Green card holders and others who are US tax residents',
          'Anyone with UK accounts (current, savings, ISAs, investments) over $10,000 combined',
          'People with signature authority over an employer, family or business account',
          'Those who hold joint UK accounts with a non-US spouse',
          'US persons who have missed FBARs in prior years and need to catch up',
        ]}
      />

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
            <h2 className="font-display text-2xl font-semibold text-ink">When it is required, and the deadline</h2>
            <p>
              The FBAR is an annual report covering the previous calendar year. It is due on <strong>15 April</strong>,
              with an <strong>automatic extension to 15 October</strong>. You do not need to request the extension or
              file any form to receive it. It is submitted electronically through the BSA E-Filing System, never with
              your tax return.
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink">Common mistakes we see</h2>
            <p>
              The most frequent errors are assuming only large accounts count (the $10,000 test is the{' '}
              <strong>combined</strong> total, so several small accounts can cross it); forgetting accounts you only
              have <strong>signature authority</strong> over; overlooking accounts that were closed mid-year; and
              assuming that filing a US tax return somehow covers the FBAR. It does not, as the two are entirely
              separate filings.
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink">FBAR vs Form 8938 (FATCA)</h2>
            <p>
              These are the two most commonly confused filings. Many Americans in the UK have to file{' '}
              <strong>both</strong>, because they serve different agencies and have different thresholds.
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-3xl">
            <ComparisonTable data={fbarVs8938} />
          </div>
        </Container>
      </Section>

      <ProcessSteps
        eyebrow="How we handle it"
        title="From uncertainty to filed, without the stress"
        steps={[
          { title: 'Assess', description: 'We confirm whether you need to file, for the current year and any missed years, and which accounts are reportable.' },
          { title: 'Gather', description: 'We help you identify every reportable account and its highest balance, converted to US dollars correctly.' },
          { title: 'Prepare', description: 'We prepare the FBAR, and Form 8938 where needed, accurately and consistently with your tax return.' },
          { title: 'File & record', description: 'We e-file through the BSA system and give you a clean record of what was filed and when.' },
        ]}
      />

      <Section tone="porcelain">
        <Container>
          <div className="mx-auto max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
            <h2 className="font-display text-2xl font-semibold text-ink">Behind on past years?</h2>
            <p>
              If you should have been filing FBARs and have not, <strong>do not simply back-file</strong> on your own.
              The IRS <strong>Streamlined Filing Compliance Procedures</strong> exist for non-willful taxpayers who
              have fallen behind and, handled correctly, can bring you current without the usual late-filing penalties
              where the conditions are met, typically three years of returns and six years of FBARs. The right route
              depends on your specific facts, which is why it is worth taking advice before you act.
            </p>
            <p className="text-[15px]">
              Not sure if you even need to file?{' '}
              <Link href="/resources/calculators/fbar-checker" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Use our free FBAR checker</Link>{' '}
              to walk through the triggers in under a minute.
            </p>
          </div>
        </Container>
      </Section>

      <ProseBlock eyebrow="The service" title="What our FBAR service includes">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>A check of which accounts are reportable</strong>, including joint accounts and accounts you can only sign on.</li>
          <li><strong>FinCEN Form 114</strong> prepared for the year, with each account, its institution and its highest balance, converted to US dollars at the US Treasury&rsquo;s rate for the last day of the year.</li>
          <li><strong>E-filing</strong> through the BSA E-Filing System, and a copy of the filed report and its confirmation for your records.</li>
          <li><strong>Figures that agree</strong> with Form 8938 and your US return, where we prepare those too.</li>
          <li><strong>Late FBARs</strong> for earlier years, prepared with the reason for late filing, where that is the right route for you.</li>
        </ul>
        <p>
          Our guide price for an FBAR starts from &pound;200. The fee is fixed and confirmed in writing before any work begins. See <Link href="/pricing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">our pricing</Link>.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="Before we start" title="What we need from you" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>A list of every account outside the US that you owned, shared or could sign on during the year.</li>
          <li>For each one: the bank or provider, its address, the account number and the type of account.</li>
          <li>The highest balance each account reached in the calendar year. A year of statements shows it.</li>
          <li>Names of any joint owners, and of the account owner where you only have signature authority.</li>
          <li>For late years, your own account of why the reports were missed.</li>
        </ul>
        <p>Documents are uploaded through our secure portal once you are a client. Please do not email them.</p>
      </ProseBlock>

      <ProseBlock eyebrow="Worked example" title="How the $10,000 test works in practice">
        <p>
          Suppose you hold a current account that peaked at $4,000, a savings account that peaked at $3,500 and a
          cash ISA that peaked at $3,000. No single account is over $10,000, but together they reached $10,500, so
          an FBAR is required and all three accounts are listed on it.
        </p>
        <p>
          The IRS lists a small number of accounts that are not reported, such as US individual retirement accounts
          and certain retirement plans. A spouse may also be covered by the other spouse&rsquo;s FBAR where every
          account is jointly owned and Form 114a has been signed. Whether a UK pension or investment arrangement is
          reportable depends on its structure, so we check each one before the report is filed.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5 text-[15px]">
          <li>IRS, <a href="https://www.irs.gov/businesses/small-businesses-self-employed/report-of-foreign-bank-and-financial-accounts-fbar" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Report of Foreign Bank and Financial Accounts (FBAR)</a>: who must file, the $10,000 threshold, the due date and penalties.</li>
          <li>FinCEN, <a href="https://www.fincen.gov/report-foreign-bank-and-financial-accounts" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Report Foreign Bank and Financial Accounts</a>: the filing instructions and the BSA E-Filing System.</li>
          <li>IRS, <a href="https://www.irs.gov/businesses/comparison-of-form-8938-and-fbar-requirements" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Comparison of Form 8938 and FBAR requirements</a>: how the two reports differ.</li>
        </ul>
        <p className="text-sm">
          These are the primary sources for the rules described on this page. The page is general information, not
          advice on your circumstances.
        </p>
      </ProseBlock>

      <RelatedLinks
        title="Related areas we handle"
        links={[
          { label: 'Late and unfiled US returns', href: '/services/us-expat-tax/late-unfiled-us-tax-returns', description: 'Missed returns or never filed: the routes and what we prepare' },
          { label: 'FBAR vs Form 8938', href: '/resources/blog/fbar-vs-fatca-form-8938-uk-expats', description: 'Which reports you need, side by side' },
          {
            label: 'FBAR vs Form 8938',
            href: '/resources/compare/fbar-vs-form-8938',
            description: 'How the two foreign-asset reports differ',
          },
          {
            label: 'US Tax Returns hub',
            href: '/services/us-expat-tax/us-tax-returns/hub',
            description: 'The complete step-by-step guide to filing your US return from the UK, in order.',
          },
          { label: 'FBAR Checker', href: '/resources/calculators/fbar-checker', description: 'Free tool: do you need to file?' },
          { label: 'Delinquent FBAR guide', href: '/resources/guides/delinquent-fbar', description: 'How to file late FBARs after the July 2026 IRS change' },
          { label: 'FBAR late filing explanation', href: '/resources/guides/fbar-late-filing-explanation', description: 'What to write in the reason box, with worked examples' },
          { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing', description: 'Catch up on missed years under the IRS Streamlined procedures' },
          { label: 'US Expat Tax', href: '/services/us-expat-tax', description: 'Our full US tax service for the UK' },
          { label: 'US Citizens in the UK', href: '/who-we-help/us-citizens-in-uk', description: 'How we help Americans abroad' },
          { label: 'Dual Citizens', href: '/who-we-help/dual-citizens', description: 'US/UK dual-citizen tax guidance' },
          { label: 'US Tax Deadlines', href: '/resources/calculators/us-expat-deadlines', description: 'Your key dates this year' },
        ]}
      />
    </PageShell>
  );
}
