import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PageShell, Section, Container,
  WhoItsFor, ProcessSteps, KeyFacts, RelatedLinks, ProseBlock,
} from '@/components/library';
import { authors } from '@/lib/authority-data';

const URL = 'https://www.usukaccountants.com/services/us-expat-tax/form-5471';

export const metadata: Metadata = {
  title: 'Form 5471 Preparation for US Owners of UK Companies',
  description:
    'Fixed-fee Form 5471 preparation for US citizens and green card holders with a UK limited company: what we prepare, what we need from you, and fees from £750.',
  alternates: { canonical: URL },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const faqs = [
  {
    q: 'What does your Form 5471 service include?',
    a: 'We work out which filing category applies to you, restate the UK company\u2019s accounts into the form\u2019s schedules, and prepare Form 5471 as part of your US tax return. Where earlier years were missed, we prepare those forms too as separately agreed work. We prepare and file returns; we do not deal with the IRS on your behalf.',
  },
  {
    q: 'How much does Form 5471 preparation cost?',
    a: 'Fees start from £750. The figure depends on the filing category, how active the company was, how many companies you hold and whether earlier years need preparing. We confirm a fixed fee in writing before any work begins.',
  },
  {
    q: 'What do you need from me to prepare Form 5471?',
    a: 'The company\u2019s accounts for its year, details of who owns the shares and any changes during the year, and a record of what passed between you and the company, such as salary, dividends and loans. If a Form 5471 was filed for an earlier year, we ask for that too. Documents are sent through our secure client portal once you are a client.',
  },
  {
    q: 'What is Form 5471?',
    a: 'Form 5471 is the Information Return of US Persons With Respect to Certain Foreign Corporations. It is an information return, not a tax return, filed with your US tax return by US persons who own or control a foreign corporation, such as a UK limited company. It reports the company\u2019s existence, ownership and financial activity to the IRS.',
  },
  {
    q: 'Do I have to file Form 5471 for my UK limited company?',
    a: 'Possibly. If you are a US person who is an officer, director or significant shareholder of a UK limited company, you may fall into one of the Form 5471 filing categories. The requirement is based on your role and level of ownership or control, not on whether the company made a profit. Because the categories are detailed, this is something to confirm with a specialist rather than assume.',
  },
  {
    q: 'What are the penalties for not filing Form 5471?',
    a: 'They are severe. The IRS imposes a $10,000 penalty for each Form 5471 not filed on time, per foreign corporation, per year. If the failure continues after the IRS sends notice, further penalties accrue, up to a maximum of $60,000 per corporation per year. These penalties apply even if the company owed no tax.',
  },
  {
    q: 'Do I still have to file if my UK company made no profit?',
    a: 'Yes. Form 5471 is an information return triggered by your ownership of the entity, not by its profitability. A dormant or loss-making foreign corporation still requires a filing, and the same penalties apply for not filing it.',
  },
  {
    q: 'Why is not filing Form 5471 especially risky?',
    a: 'Beyond the direct penalties, failing to file Form 5471 generally keeps the statute of limitations on your entire US tax return open indefinitely, so that year can remain open to IRS review far longer than the usual window. It can also affect your foreign tax credits. This is why it is one of the filings we treat most carefully.',
  },
  {
    q: 'When is Form 5471 due?',
    a: 'It is attached to your US income tax return and is due on the same date as that return, including any extension. It is not sent to the IRS on its own.',
  },
  {
    q: 'What is GILTI, and does it affect me?',
    a: 'GILTI (global intangible low-taxed income) and Subpart F are US rules that can tax certain income of a foreign corporation in the hands of its US owners, even before it is distributed. They frequently arise alongside Form 5471 for owners of UK companies and can be complex. We assess whether they apply as part of reviewing your position.',
  },
];

export default function Form5471() {
  return (
    <PageShell
      url={URL}
      eyebrow="US Expat Tax · Form 5471"
      title="Form 5471 preparation for US owners of UK companies"
      answer="We prepare Form 5471 for US citizens and green card holders who own, control or direct a UK limited company, together with the US tax return it is filed with. You send the company\u2019s accounts and ownership details; we restate the figures for the US form and prepare the schedules your filing category calls for. Fees start from £750 and are confirmed in writing before any work begins. Everything is handled by email."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'US Expat Tax', href: '/services/us-expat-tax' },
        { label: 'Form 5471', href: '/services/us-expat-tax/form-5471' },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2026-06-25"
      dateModified="2026-12-12"
      faqs={faqs}
      service={{
        url: URL,
        name: 'Form 5471 Preparation for US Owners of Foreign Companies',
        description: 'Assessing the Form 5471 filing obligation and preparing the return for US persons who own or control a UK or other foreign corporation.',
        serviceType: 'Tax Compliance',
      }}
      ctaTitle="Own a UK company and hold US citizenship?"
      ctaIntro="Form 5471 is one of the most heavily penalised filings in the US tax code, and easy to miss. Email us and we'll confirm whether you need to file, and prepare the return properly if you do."
    >
      <ProseBlock eyebrow="The work itself" title="What we prepare, and what we need from you" tone="white">
        <p>
          Form 5471 is built from schedules. Between them they cover the company&rsquo;s shareholders, its income
          statement, its balance sheet and its dealings with its owners. The income statement is reported in the
          company&rsquo;s own currency under US accounting rules, and the balance sheet in US dollars. So the accounts
          your UK accountant files at Companies House are the starting point, and the figures are then{' '}
          <strong>restated for the US form</strong>.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>What we prepare:</strong> Form 5471 with the schedules your filing category calls for, attached to your US income tax return and due on the same date as that return, including extensions.</li>
          <li><strong>A company that did not trade:</strong> it is still reported. For a company that meets the IRS definition of dormant, Revenue Procedure 92-70 allows a summary filing with only the first page completed.</li>
          <li><strong>What we need from you:</strong> the company&rsquo;s accounts for its year, who owns the shares and any changes in the year, and what passed between you and the company (salary, dividends, loans).</li>
          <li><strong>Earlier years:</strong> if a Form 5471 was filed before, we work from it so the opening figures agree. If earlier years were missed, we prepare the late forms as separately agreed work.</li>
        </ul>
        <p>
          We prepare the UK and US sides together, so the company&rsquo;s{' '}
          <Link href="/services/uk-accounting/company-accounts" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">UK accounts</Link>,{' '}
          its <Link href="/services/uk-accounting/corporation-tax" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Corporation Tax return</Link>{' '}
          and your Form 5471 are drawn from one set of figures.
        </p>
      </ProseBlock>

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
              <p>
                If you are a US citizen or green card holder who <strong>owns or controls a UK limited company</strong>
                {' '}(or sits as an officer or director of one), you may be required to file{' '}
                <strong>Form 5471</strong> with your US tax return. It is the{' '}
                <em>Information Return of US Persons With Respect to Certain Foreign Corporations</em>, and it is one
                of the filings American business owners abroad most often miss.
              </p>
              <p>
                Form 5471 is an <strong>information return, not a tax return</strong>. You
                file it to report the company&rsquo;s existence, ownership and finances, regardless of whether the
                business made a penny of profit. The obligation is driven by your <strong>role and ownership</strong>,
                not by the company&rsquo;s performance. A dormant UK Ltd can still trigger it.
              </p>
              <p>
                This is also the filing where getting it wrong hurts most. The penalties are among the{' '}
                <strong>harshest in the US tax code</strong>, starting at $10,000 per company per year and climbing
                from there, and they apply <strong>even if no US tax was ever owed</strong>. That combination of
                low awareness and high penalty is why it deserves specialist attention.
              </p>
            </div>
            <div className="lg:pt-2">
              <KeyFacts
                title="Form 5471 at a glance"
                facts={[
                  { label: 'Form', value: 'Form 5471' },
                  { label: 'Type', value: 'Information return' },
                  { label: 'Who', value: 'US owners/officers of a foreign co.' },
                  { label: 'Filed with', value: 'Your US tax return' },
                  { label: 'Base penalty', value: '$10,000 per co. per year' },
                  { label: 'Maximum', value: 'Up to $60,000 per co. per year' },
                ]}
              />
            </div>
          </div>
        </Container>
      </Section>

      <WhoItsFor
        title="Who may need to file Form 5471"
        items={[
          'American founders and owners of UK limited companies',
          'Dual citizens who hold shares in a non-US company',
          'US persons who are directors or officers of a foreign corporation',
          'Green card holders with a significant stake in a UK or overseas business',
          'Anyone whose foreign company is dormant but still in existence',
          'US shareholders of a controlled foreign corporation (CFC)',
        ]}
      />

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
            <h2 className="font-display text-2xl font-semibold text-ink">Why the penalties are so serious</h2>
            <p>
              The IRS imposes a <strong>$10,000 penalty for each Form 5471 not filed on time</strong>, per foreign
              corporation, per year. If the failure continues after the IRS sends a notice, further penalties accrue
              for each 30-day period, up to a maximum of <strong>$60,000 per corporation per year</strong>. Own two
              companies, or miss two years, and the exposure multiplies quickly.
            </p>
            <p>
              There is a quieter risk too: failing to file Form 5471 generally keeps the{' '}
              <strong>statute of limitations on your entire tax return open indefinitely</strong>. A year you would
              normally expect to &ldquo;close&rdquo; after the usual review window can stay open to the IRS for far
              longer, simply because one information form was missing.
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink">Who has to file</h2>
            <p>
              The IRS instructions set out <strong>five categories of filer</strong>. In broad terms they cover a US
              citizen or resident who is an officer or director of a foreign company when a US person acquires a 10%
              stake, a US person whose own holding crosses the 10% mark, a US person who controls the company by
              holding more than 50% of the votes or value, and US shareholders of a{' '}
              <Link href="/resources/glossary/cfc" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">controlled foreign corporation</Link>.
            </p>
            <p>
              An American who owns all of a UK limited company will normally fall into the control and controlled
              foreign corporation categories, which carry the <strong>fullest set of schedules</strong>. More than one
              category can apply to the same person in the same year, and the related rules (including{' '}
              <strong>GILTI</strong> and Subpart F, which can tax company income in your hands before it is paid out)
              sit on top. Which categories apply to you depends on your own facts, and confirming that is the first
              part of the work.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="porcelain">
        <Container>
          <div className="mx-auto max-w-prose space-y-4 text-[17px] leading-relaxed text-muted [&_strong]:text-ink">
            <h2 className="font-display text-2xl font-semibold text-ink">Common mistakes we see</h2>
            <p>
              The recurring ones: assuming a <strong>small or dormant UK Ltd doesn&rsquo;t count</strong> (it can);
              not filing because the company <strong>made no profit or owed no tax</strong> (irrelevant to an
              information return); <strong>overlooking the form entirely</strong> because a UK accountant, focused on
              UK filings, was never asked about US obligations; and being caught out by{' '}
              <strong>GILTI or Subpart F</strong> income that was never planned for. Each of these is avoidable with
              the right review.
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink">How it fits your wider US filing</h2>
            <p>
              Form 5471 sits alongside your{' '}
              <Link href="/services/us-expat-tax/us-tax-returns" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">US tax return</Link>, and often alongside{' '}
              <Link href="/services/us-expat-tax/fbar-filing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">FBAR</Link>{' '}
              and{' '}
              <Link href="/services/us-expat-tax/fatca-compliance" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">FATCA</Link>{' '}
              reporting if the company or its accounts cross those thresholds. If you have already missed filings,{' '}
              <Link href="/services/us-expat-tax/streamlined-filing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Streamlined Filing</Link>{' '}
              is often the route used to bring those years up to date, where its conditions are met.
            </p>
          </div>
        </Container>
      </Section>

      <ProcessSteps
        eyebrow="How we handle it"
        title="The obligation, assessed and handled properly"
        steps={[
          { title: 'Assess', description: 'We review your role, ownership and the company to determine whether you must file, and under which category.' },
          { title: 'Check GILTI/Subpart F', description: 'We assess whether company income is taxable to you under GILTI or Subpart F, so there are no surprises.' },
          { title: 'Prepare', description: 'We prepare Form 5471 with the required schedules, filed with your US return and kept consistent with your other filings.' },
          { title: 'Catch up if needed', description: 'If earlier years were missed, we prepare the late forms within the catch-up route that fits your facts.' },
        ]}
      />

      <ProseBlock eyebrow="Sources" title="Official sources for this page" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5 text-[15px]">
          <li>IRS, <a href="https://www.irs.gov/instructions/i5471" rel="noopener" target="_blank">Instructions for Form 5471</a>: categories of filer, schedules, due date and the dormant company procedure.</li>
          <li>IRS, <a href="https://www.irs.gov/payments/international-information-reporting-penalties" rel="noopener" target="_blank">International information reporting penalties</a>: the $10,000 penalty and the continuation penalty.</li>
        </ul>
        <p className="text-sm">
          Checked against these sources in December 2026. This page is general information, not advice on your
          circumstances. Which categories and schedules apply depends on your own facts.
        </p>
      </ProseBlock>

      <RelatedLinks
        title="Further reading"
        links={[
          { label: 'Form 5471 (glossary)', href: '/resources/glossary/form-5471', description: 'A short definition with who files, what it asks for and the penalties' },
          {
            label: 'US Tax Returns hub',
            href: '/services/us-expat-tax/us-tax-returns/hub',
            description: 'The complete step-by-step guide to filing your US return from the UK, in order.',
          },
          { label: 'Form 5471 explained for Americans', href: '/resources/blog/form-5471-explained-americans-uk', description: 'Filer categories, schedules and penalties' },
          { label: 'GILTI/NCTI rules for UK companies', href: '/resources/blog/gilti-ncti-rules-americans-uk-companies', description: 'Tax on your company\u2019s retained profits' },
        ]}
      />

      <RelatedLinks
        title="Related areas we handle"
        links={[
          { label: 'US Tax Returns', href: '/services/us-expat-tax/us-tax-returns', description: 'The return Form 5471 attaches to' },
          { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing', description: 'Behind on 5471? The route back' },
          { label: 'FBAR Filing', href: '/services/us-expat-tax/fbar-filing', description: 'Report the company\u2019s foreign accounts' },
          { label: 'FATCA Compliance', href: '/services/us-expat-tax/fatca-compliance', description: 'Foreign-asset reporting on Form 8938' },
          { label: 'Dual Citizens', href: '/who-we-help/dual-citizens', description: 'US/UK dual-citizen tax guidance' },
          { label: 'US Citizens in the UK', href: '/who-we-help/us-citizens-in-uk', description: 'How we help Americans abroad' },
        ]}
      />
    </PageShell>
  );
}
