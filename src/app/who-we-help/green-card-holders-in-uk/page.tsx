import type { Metadata } from 'next';
import { ProseBlock, PageShell, WhoItsFor, RelatedLinks } from '@/components/library';
import { authors } from '@/lib/authority-data';

// DRAFT FOR PROFESSIONAL REVIEW. Not linked, not in the sitemap, and set to noindex.
// Before publishing: reviewer sign-off, then remove the robots line, add to the sitemap and link it.
const URL = 'https://www.usukaccountants.com/who-we-help/green-card-holders-in-uk';
const A = 'font-semibold text-gold-antique underline underline-offset-2 hover:text-gold';

export const metadata: Metadata = {
  title: "US Tax Returns for Green Card Holders Living in the UK",
  description: "US tax return preparation for green card holders living in the UK: annual returns, FBAR, catch-up filings and the final-year forms. Fixed fee, by email.",
  alternates: { canonical: URL },
  robots: { index: false, follow: false },
};

// No reviewer line until a named reviewer has actually read this page.
const author = { ...authors.find((a) => a.slug === 'sam-h')!, reviewedBy: undefined };

const faqs = [
  { q: "I live in the UK. Do I still have to file a US return?", a: "Yes, while you hold the green card. Under the green card test you are a US resident for tax if you are a lawful permanent resident at any time in the year, and that status continues until it is taken away or is formally abandoned." },
  { q: "How does a green card end for tax purposes?", a: "If you give it up yourself, it ends when you file Form I-407 (or a letter of intent) with US immigration or a consular officer. If the authorities end it, it ends with the final administrative or court order. Giving up the card is an immigration step you take yourself; we prepare the tax returns that follow from it." },
  { q: "Can I file as a UK resident under the tax treaty instead?", a: "The IRS allows a dual-resident taxpayer to claim treaty benefits by filing Form 1040-NR with Form 8833 attached and being taxed as a non-resident. You are still treated as a US resident for other purposes, and the IRS warns that this treatment can trigger the expatriation tax rules. For someone who has held the card in at least 8 of the last 15 tax years, it counts as ending long-term residency. We prepare the forms; the decision is yours to make with full knowledge of that." },
  { q: "What is a long-term resident?", a: "Someone who was a lawful permanent resident in at least 8 of the last 15 tax years, ending with the year the status stops. A year in which you were treated as a resident of another country under a treaty, and did not waive the treaty benefits, is not counted. Long-term residents who give up the card must file Form 8854." },
  { q: "I have not filed for several years. What happens now?", a: "Missed returns can still be filed. Which route applies, and whether penalties are charged, depends on your history and is decided by the IRS. We prepare the returns and account reports for the years required." },
  { q: "What does it cost?", a: "A US return starts from £450, FBAR from £200 and Streamlined catch-up filing from £1,200. Final-year work with Form 8854 is quoted in writing. The fee is fixed once we have your facts." },
];

export default function Page() {
  return (
    <PageShell
      url={URL}
      eyebrow="Who We Help · Green card holders in the UK"
      title="US tax returns for green card holders living in the UK"
      answer="A green card makes you a US tax resident, and moving to the UK does not switch that off. Until the card is formally given up or taken away, the US expects a return on your worldwide income each year. We prepare those returns, the foreign account reports that go with them, and the filings for years that were missed."
      crumbs={[
        { label: 'Who We Help', href: '/who-we-help' },
        { label: "Green card holders in the UK", href: "/who-we-help/green-card-holders-in-uk" },
      ]}
      author={author}
      datePublished="2026-12-14"
      dateModified="2026-12-14"
      faqs={faqs}
      service={{
        url: URL,
        name: "US Tax Returns for Green Card Holders Living in the UK",
        description: "US tax return preparation for green card holders living in the UK: annual returns, FBAR, catch-up filings and the final-year forms. Fixed fee, by email.",
        serviceType: 'Tax Preparation',
      }}
      ctaTitle="Tell us your situation by email"
      ctaIntro="Send a short outline. We reply in writing with what needs filing and a fixed fee before any work begins."
    >
      <WhoItsFor title="This page is for you if…" items={["You hold a green card and now live and work in the UK.", "You left the US years ago, kept the card, and have not filed since.", "You are British, returned home after a US posting, and are unsure whether you still file.", "You have handed the card back and need the final-year return prepared."]} />

      <ProseBlock eyebrow="The service" title="What we prepare" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>The annual US federal return (Form 1040) with the foreign tax credit or foreign earned income exclusion, whichever fits your facts.</li>
          <li>FBAR and Form 8938 for your UK accounts where the thresholds are met.</li>
          <li>Catch-up filings for missed years, by the route that fits your history.</li>
          <li>Where you take a treaty position as a UK resident: Form 1040-NR with the Form 8833 disclosure.</li>
          <li>For the year the card ends: the dual-status return, and Form 8854 where it applies.</li>
          <li>Your UK Self Assessment return prepared alongside, if you want one team for both.</li>
        </ul>
        <p>We prepare and file tax returns. We do not give investment advice, immigration or nationality advice, and we do not deal with the IRS or HMRC on your behalf.</p>
      </ProseBlock>

      <ProseBlock eyebrow="Before we start" title="What we need from you">
        <ul className="list-disc space-y-2 pl-5">
          <li>The date your green card was issued, and the date and method if it has ended.</li>
          <li>Your UK P60 or payslips, and any self-employment figures.</li>
          <li>UK bank, savings, investment and pension statements for each year.</li>
          <li>Copies of the last US returns you filed, if any.</li>
          <li>Your days in the US and the UK for the year you moved.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Examples" title="How this looks in practice" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>A British engineer returned to Leeds in 2022 and kept her green card. She has UK salary only. Returns are still due for each year the card stayed in place, so the missed years are prepared together and UK tax paid is set against the US tax.</li>
          <li>A green card holder in London filed Form I-407 in June. The year is split: resident up to that date, non-resident after it. We prepare the dual-status return and check whether Form 8854 is required.</li>
          <li>A long-time card holder wants to file as a UK resident under the treaty. That is a choice with consequences beyond the one return, so we prepare the forms only once he has confirmed the position he wants to take.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Avoid these" title="Common mistakes">
        <ul className="list-disc space-y-2 pl-5">
          <li>Assuming the green card lapsed for tax purposes when you left the US. It continues until it is formally given up or taken away.</li>
          <li>Letting the card expire and treating that as the end. An expired card is not the same as an abandoned status.</li>
          <li>Claiming treaty non-residence without the Form 8833 disclosure.</li>
          <li>Overlooking the long-term resident rules when giving the card up after many years.</li>
          <li>Leaving UK accounts off the FBAR because the money was earned and taxed in the UK.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li><a href="https://www.irs.gov/publications/p519" rel="noopener" target="_blank" className={A}>IRS Publication 519 (2025), U.S. Tax Guide for Aliens</a></li>
          <li><a href="https://www.irs.gov/instructions/i8854" rel="noopener" target="_blank" className={A}>IRS: Instructions for Form 8854 (2026)</a></li>
          <li><a href="https://www.irs.gov/businesses/small-businesses-self-employed/report-of-foreign-bank-and-financial-accounts-fbar" rel="noopener" target="_blank" className={A}>IRS: Report of Foreign Bank and Financial Accounts (FBAR)</a></li>
          <li><a href="https://home.treasury.gov/system/files/131/Treaty-UK-7-24-2001.pdf" rel="noopener" target="_blank" className={A}>US-UK Income Tax Convention, US Treasury text</a></li>
        </ul>
      </ProseBlock>

      <RelatedLinks
        title="Related services and guides"
        links={[
          { label: "US Tax Returns", href: "/services/us-expat-tax/us-tax-returns" },
          { label: "Late and Unfiled US Returns", href: "/services/us-expat-tax/late-unfiled-us-tax-returns" },
          { label: "Streamlined Filing", href: "/services/us-expat-tax/streamlined-filing" },
          { label: "FBAR Filing", href: "/services/us-expat-tax/fbar-filing" },
          { label: "US-UK Tax Treaty", href: "/services/us-expat-tax/us-uk-tax-treaty" },
          { label: "Exit tax calculator", href: "/resources/calculators/exit-tax" },
          { label: "UK Self Assessment", href: "/services/uk-accounting/self-assessment" },
          { label: "Pricing", href: "/pricing" },
        ]}
      />
    </PageShell>
  );
}
