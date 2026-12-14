import type { Metadata } from 'next';
import { ProseBlock, PageShell, WhoItsFor, RelatedLinks } from '@/components/library';
import { authors } from '@/lib/authority-data';

// DRAFT FOR PROFESSIONAL REVIEW. Not linked, not in the sitemap, and set to noindex.
// Before publishing: reviewer sign-off, then remove the robots line, add to the sitemap and link it.
const URL = 'https://www.usukaccountants.com/who-we-help/accidental-americans';
const A = 'font-semibold text-gold-antique underline underline-offset-2 hover:text-gold';

export const metadata: Metadata = {
  title: "Accidental Americans in the UK: US Tax Filing Help",
  description: "Born in the US but raised in the UK? We prepare the US returns and account reports needed to bring you up to date, by email, for a fixed fee.",
  alternates: { canonical: URL },
  robots: { index: false, follow: false },
};

// No reviewer line until a named reviewer has actually read this page.
const author = { ...authors.find((a) => a.slug === 'sam-h')!, reviewedBy: undefined };

const faqs = [
  { q: "Am I definitely a US citizen?", a: "Citizenship is a question of US nationality law, not tax, and we cannot decide it for you. If you were born in the US you almost always are. If your claim is through a parent, check with the US Embassy." },
  { q: "Will I owe US tax?", a: "We cannot say before preparing the returns. What is due depends on your income and the UK tax already paid, and is worked out as part of the preparation." },
  { q: "I do not have a Social Security number. Can you still help?", a: "US citizens generally need a Social Security number for US tax filing. If you have never obtained one, we will check the appropriate filing route and explain what is required in your circumstances. Applying for the number itself is something you do with the Social Security Administration." },
  { q: "Should I renounce instead?", a: "That is a personal and legal decision we do not advise on. If you do renounce, tax filing is still required, and we prepare that. The IRS also runs relief procedures for certain former citizens who gave up citizenship after 18 March 2010, have a net worth under $2 million and owe $25,000 or less in total across the six years involved. The IRS says there is no set end date for them. Whether they fit is decided on your facts." },
  { q: "How long does it take?", a: "It depends mainly on how quickly your documents arrive. We confirm a timetable in writing with the fee." },
];

export default function Page() {
  return (
    <PageShell
      url={URL}
      eyebrow="Who We Help · Accidental Americans"
      title="Accidental Americans in the UK: getting your US tax filing up to date"
      answer="If you were born in the United States, or have a US parent, you may be a US citizen even if you have lived in the UK all your life. US citizens are expected to file US tax returns and report foreign accounts wherever they live. Most people in this position find out from a bank letter or a passport application. We prepare the returns and reports needed to put it right."
      crumbs={[
        { label: 'Who We Help', href: '/who-we-help' },
        { label: "Accidental Americans", href: "/who-we-help/accidental-americans" },
      ]}
      author={author}
      datePublished="2026-12-14"
      dateModified="2026-12-14"
      faqs={faqs}
      service={{
        url: URL,
        name: "Accidental Americans in the UK: US Tax Filing Help",
        description: "Born in the US but raised in the UK? We prepare the US returns and account reports needed to bring you up to date, by email, for a fixed fee.",
        serviceType: 'Tax Preparation',
      }}
      ctaTitle="Tell us your situation by email"
      ctaIntro="Send a short outline. We reply in writing with what needs filing and a fixed fee before any work begins."
    >
      <WhoItsFor title="This page is for you if…" items={["You were born in the US and left as a child.", "You have a US parent and may have acquired citizenship through them.", "A UK bank has asked you about US tax status or sent a FATCA form.", "You hold a US passport or Social Security number but have never filed a US return."]} />

      <ProseBlock eyebrow="The service" title="What we prepare" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>A written check of which years and forms are required for you.</li>
          <li>US federal returns for the years needed.</li>
          <li>Foreign account reports (FBAR) and Form 8938 where required.</li>
          <li>The Streamlined certification (Form 14653) where that route fits your facts.</li>
          <li>A plain summary of what each return shows before anything is filed.</li>
        </ul>
        <p>We prepare and file tax returns. We do not give investment advice, immigration or nationality advice, and we do not deal with the IRS or HMRC on your behalf.</p>
      </ProseBlock>

      <ProseBlock eyebrow="Before we start" title="What we need from you">
        <ul className="list-disc space-y-2 pl-5">
          <li>US passport or birth details, and your Social Security number if you have one.</li>
          <li>P60s or payslips, and UK Self Assessment returns if you file them.</li>
          <li>Year-end balances and interest for every UK account, ISA and pension.</li>
          <li>Details of any UK company you own, property sold, gifts or inheritances.</li>
          <li>A short history: when you left the US and how you found out.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Examples" title="How this looks in practice" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>Born in Texas to British parents, moved to the UK at six months, employed under PAYE, never filed. Three years of returns and six years of account reports are prepared under the Streamlined route, with a signed explanation of the history.</li>
          <li>A US passport holder who filed account reports some years ago but never a tax return. The earlier reports are taken into account and the missing returns prepared.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Avoid these" title="Common mistakes">
        <ul className="list-disc space-y-2 pl-5">
          <li>Ignoring the bank letter. The bank reports the account regardless.</li>
          <li>Filing only the current year and leaving earlier years open.</li>
          <li>Assuming UK tax paid means nothing needs filing. A return is usually still required even where no US tax is due.</li>
          <li>Describing the history inaccurately on the certification. It must be your own true account.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li><a href="https://www.irs.gov/individuals/international-taxpayers/u-s-taxpayers-residing-outside-the-united-states" rel="noopener" target="_blank" className={A}>IRS: Streamlined Foreign Offshore Procedures</a></li>
          <li><a href="https://www.irs.gov/businesses/small-businesses-self-employed/report-of-foreign-bank-and-financial-accounts-fbar" rel="noopener" target="_blank" className={A}>IRS: Report of Foreign Bank and Financial Accounts</a></li>
          <li><a href="https://www.irs.gov/individuals/international-taxpayers/relief-procedures-for-certain-former-citizens" rel="noopener" target="_blank" className={A}>IRS: Relief procedures for certain former citizens, questions and answers (updated 1 Sep 2026)</a></li>
        </ul>
      </ProseBlock>

      <RelatedLinks
        title="Related services and guides"
        links={[
          { label: "Streamlined Filing", href: "/services/us-expat-tax/streamlined-filing" },
          { label: "Late and Unfiled US Returns", href: "/services/us-expat-tax/late-unfiled-us-tax-returns" },
          { label: "FBAR Filing", href: "/services/us-expat-tax/fbar-filing" },
          { label: "Dual Citizens", href: "/who-we-help/dual-citizens" },
          { label: "Streamlined eligibility checker", href: "/resources/calculators/streamlined-eligibility" },
          { label: "Pricing", href: "/pricing" },
        ]}
      />
    </PageShell>
  );
}
