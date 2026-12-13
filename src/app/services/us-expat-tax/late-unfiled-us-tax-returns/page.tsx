import type { Metadata } from 'next';
import Link from 'next/link';
import { ProseBlock, PageShell, WhoItsFor, ProcessSteps, RelatedLinks } from '@/components/library';
import { authors } from '@/lib/authority-data';

const URL = 'https://www.usukaccountants.com/services/us-expat-tax/late-unfiled-us-tax-returns';
const A = 'font-semibold text-gold-antique underline underline-offset-2 hover:text-gold';

export const metadata: Metadata = {
  title: 'Late and Unfiled US Tax Returns for Americans in the UK',
  description:
    'Missed US tax returns while living in the UK, or never filed at all? We work out which years and forms are due and prepare them for a fixed fee.',
  alternates: { canonical: URL },
};

// No reviewer line on this page until a named reviewer has actually read it.
const author = { ...authors.find((a) => a.slug === 'sam-h')!, reviewedBy: undefined };

const faqs = [
  {
    q: 'I live in the UK and have never filed a US tax return. Do I have to?',
    a: 'US citizens and green card holders are required to file a US federal return on their worldwide income each year once their income is over the filing threshold, wherever they live. If you have never filed, the first step is to establish which years were required and which route for catching up fits your facts.',
  },
  {
    q: 'How many years of US returns do I need to file?',
    a: 'It depends on the route. Under the IRS Streamlined Foreign Offshore Procedures the submission covers the most recent three years of returns and six years of FBARs. Outside that procedure, the years needed depend on your income and filing history, and we confirm them before any work begins.',
  },
  {
    q: 'Will I be charged penalties for filing late?',
    a: 'It depends on the route and on whether tax is due. The ordinary late filing penalty is 5% of the unpaid tax for each month or part of a month the return is late, up to 25%, and it does not apply where there was reasonable cause. Eligible taxpayers who use the Streamlined Foreign Offshore Procedures are not charged the late filing and late payment penalties. We cannot say what you may owe until the returns are prepared.',
  },
  {
    q: 'Does everyone who is behind qualify for Streamlined filing?',
    a: 'No. The procedure is for people whose failure to file was non-wilful, who meet its residence test and who are not already under IRS examination. Some people do not need it at all, for example where returns were filed but an FBAR was missed. We check the conditions against your facts first.',
  },
  {
    q: 'I filed my US returns but missed the FBAR. What then?',
    a: 'Late FBARs are filed electronically through FinCEN with the reason for filing late. The IRS says a late FBAR is a violation that may be subject to penalties, and that late reports should be filed as soon as possible to keep any penalty to a minimum. The IRS withdrew its separate page on delinquent FBAR submissions in July 2026.',
  },
  {
    q: 'How much does it cost to catch up?',
    a: 'Our guide prices start from £450 for a US federal return, £200 for an FBAR and £1,200 for a Streamlined filing. The fee depends on the years and forms involved, and it is fixed and confirmed in writing before any work begins.',
  },
  {
    q: 'Can this be done entirely by email?',
    a: 'Yes. We work by email and through a secure client portal, so every answer is in writing. Once you are a client you upload your documents to the portal, we prepare the returns and you approve them before anything is filed.',
  },
];

export default function Page() {
  return (
    <PageShell
      url={URL}
      eyebrow="US Expat Tax · Late and Unfiled Returns"
      title="Late and unfiled US tax returns for Americans living in the UK"
      answer="If you are a US citizen or green card holder in the UK and have missed US tax returns, or never filed, you can still file them. Which years are needed and whether penalties apply depend on the route that fits your facts: late returns filed in the ordinary way, the IRS Streamlined Foreign Offshore Procedures, or late FBARs on their own. We work out which applies and prepare the filings for a fixed fee."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'US Expat Tax', href: '/services/us-expat-tax' },
        { label: 'Late and Unfiled Returns', href: '/services/us-expat-tax/late-unfiled-us-tax-returns' },
      ]}
      author={author}
      datePublished="2026-12-13"
      dateModified="2026-12-13"
      faqs={faqs}
      service={{
        url: URL,
        name: 'Late and unfiled US tax return preparation',
        description: 'Preparation of overdue US federal tax returns and FBARs for US citizens and green card holders living in the UK, including Streamlined Foreign Offshore submissions where the conditions are met.',
        serviceType: 'Tax Preparation',
      }}
      ctaTitle="Tell us which years you think you have missed"
      ctaIntro="Email us a short description of your situation. We will reply with what we would need and a fixed fee in writing before any work begins."
    >
      <ProseBlock eyebrow="Where you stand" title="Being behind is common, and it can be put right">
        <p>
          The United States taxes its citizens and green card holders on worldwide income wherever they live. Many
          people in the UK find this out years after they should have started filing: people born in the US who left
          as children, dual citizens, and people who assumed UK tax through PAYE was the end of it.
        </p>
        <p>
          Filing late is still filing. What matters is choosing the right way to do it, because the routes differ in
          which years they cover, what has to be signed and what penalties can apply.
        </p>
      </ProseBlock>

      <WhoItsFor
        title="This page is for you if…"
        items={[
          'You are a US citizen or green card holder living in the UK and have never filed a US return',
          'You filed for some years and then stopped',
          'You filed returns but did not know about the FBAR',
          'You have had a FATCA letter from a UK bank asking about your US status',
          'You need US returns up to date before a passport renewal, a move or a property sale',
        ]}
      />

      <ProseBlock eyebrow="The routes" title="Three ways of catching up, and how they differ" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Late returns filed in the ordinary way.</strong> Overdue returns are prepared and sent as normal
            returns. The ordinary late filing penalty is 5% of the unpaid tax for each month or part of a month, up to
            25%, with a minimum penalty where a return is more than 60 days late. The penalty is worked out on tax
            that is unpaid, and it does not apply where there was reasonable cause.
          </li>
          <li>
            <strong>The Streamlined Foreign Offshore Procedures.</strong> For people living abroad whose failure to
            file was non-wilful. The submission covers the most recent three years of returns and six years of FBARs,
            with a signed certification, and is sent on paper. Eligible taxpayers are not charged the late filing and
            late payment penalties. It is not available once the IRS has begun an examination. See our{' '}
            <Link href="/services/us-expat-tax/streamlined-filing" className={A}>Streamlined Filing service</Link>.
          </li>
          <li>
            <strong>Late FBARs on their own.</strong> Where the returns were filed and only the account reports were
            missed, the late FBARs are filed through FinCEN with the reason for filing late. See our{' '}
            <Link href="/services/us-expat-tax/fbar-filing" className={A}>FBAR service</Link> and the{' '}
            <Link href="/resources/guides/delinquent-fbar" className={A}>late FBAR guide</Link>.
          </li>
        </ul>
        <p>
          The penalty above is on unpaid tax. Information returns, such as Form 5471 for a company, Form 3520 for a
          gift or trust and Form 8938 for foreign assets, carry their own penalties, which are separate and can
          apply even where no tax is due.
        </p>
        <p>
          Not everyone who is behind qualifies for Streamlined, and penalties are not waived automatically. Which
          route applies is decided on your facts before anything is filed.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="The service" title="What we prepare">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>A written list of what is due</strong>: the years, the returns and the forms, before any work begins.</li>
          <li><strong>The overdue US federal returns</strong>, with relief from double tax claimed for UK tax already paid where the rules allow it.</li>
          <li><strong>FBARs</strong> for the years required, and <strong>Form 8938</strong> where your assets are over its threshold.</li>
          <li><strong>The Streamlined certification (Form 14653)</strong> where that route applies, written from your own account of what happened.</li>
          <li><strong>A full copy of everything filed</strong>, and a note of what has to be filed each year from now on.</li>
        </ul>
        <p>
          Our guide prices start from &pound;450 for a US federal return, &pound;200 for an FBAR and &pound;1,200 for
          a Streamlined filing. The fee is fixed and confirmed in writing before any work begins. See{' '}
          <Link href="/pricing" className={A}>our pricing</Link>. Any tax, interest or penalty charged by the IRS is
          separate from our fee, and we cannot say what may be due until the returns are prepared.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="Before we start" title="What we need from you" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>Which years you have filed US returns for, if any, and copies of the last ones.</li>
          <li>Your income for each missed year from every source and country: pay, self-employment, interest, dividends, rent, pensions and gains.</li>
          <li>UK tax paid for those years: P60s or payslips, and UK tax returns if you file them.</li>
          <li>Each account outside the US, with its highest balance in each year.</li>
          <li>Details of any company, trust, ISA or investment fund you hold.</li>
          <li>Your own account of why the returns were missed, and any letter you have had from the IRS.</li>
        </ul>
        <p>Documents are uploaded through our secure portal once you are a client. Please do not email them.</p>
      </ProseBlock>

      <ProseBlock eyebrow="Two examples" title="How this looks in practice">
        <p>
          <strong>Never filed.</strong> Someone born in the US who has lived in the UK since childhood, employed
          through PAYE, with UK savings above $10,000 in total. They learn about the US rules from a bank letter.
          The Streamlined route may fit: three years of returns, six years of FBARs and a certification explaining
          why they did not know.
        </p>
        <p>
          <strong>Returns filed, FBAR missed.</strong> Someone who has filed a US return every year and reported
          their UK interest, but never filed an FBAR. Streamlined is usually not the route here. The missing FBARs
          are filed late through FinCEN with the reason given.
        </p>
        <p>These are illustrations. The right route always depends on the full facts.</p>
      </ProseBlock>

      <ProcessSteps
        title="How we handle it"
        steps={[
          { title: 'Email us', description: 'Tell us in a few lines which years you think you have missed. No documents at this stage.' },
          { title: 'Fixed fee in writing', description: 'We confirm the years, returns and forms involved and the fee for each.' },
          { title: 'Engagement letter', description: 'You sign the letter and pay the first half. We then open your secure portal.' },
          { title: 'Prepare', description: 'We prepare the returns and reports from your documents and send them to you for approval.' },
          { title: 'File', description: 'Once you approve and the balance is paid, the returns are filed and you receive copies.' },
        ]}
      />

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>IRS, <a href="https://www.irs.gov/individuals/international-taxpayers/us-taxpayers-residing-outside-the-united-states" rel="noopener" target="_blank" className={A}>U.S. taxpayers residing outside the United States</a>: the Streamlined Foreign Offshore Procedures.</li>
          <li>IRS, <a href="https://www.irs.gov/payments/failure-to-file-penalty" rel="noopener" target="_blank" className={A}>Failure to file penalty</a>: how the ordinary late filing penalty is worked out.</li>
          <li>IRS, <a href="https://www.irs.gov/payments/international-information-reporting-penalties" rel="noopener" target="_blank" className={A}>International information reporting penalties</a>: the separate penalties for late information returns.</li>
          <li>IRS, <a href="https://www.irs.gov/businesses/small-businesses-self-employed/report-of-foreign-bank-and-financial-accounts-fbar" rel="noopener" target="_blank" className={A}>Report of Foreign Bank and Financial Accounts (FBAR)</a>: who files, and filing late.</li>
        </ul>
        <p>
          We prepare returns and filings. We do not represent clients before the IRS, and we do not give investment
          or financial advice.
        </p>
      </ProseBlock>

      <RelatedLinks
        title="Related services and guides"
        links={[
          { label: 'Streamlined Filing', href: '/services/us-expat-tax/streamlined-filing', description: 'The procedure in detail' },
          { label: 'US Tax Returns', href: '/services/us-expat-tax/us-tax-returns', description: 'Filing each year once you are up to date' },
          { label: 'FBAR Filing', href: '/services/us-expat-tax/fbar-filing', description: 'Reporting UK accounts' },
          { label: 'Streamlined eligibility checker', href: '/resources/calculators/streamlined-eligibility', description: 'A first look at whether the procedure may fit' },
          { label: 'Not filed US taxes while living in the UK?', href: '/resources/blog/havent-filed-us-taxes-living-in-uk', description: 'The longer explanation' },
          { label: 'Accidental Americans', href: '/resources/glossary/accidental-american', description: 'What the term means' },
        ]}
      />
    </PageShell>
  );
}
