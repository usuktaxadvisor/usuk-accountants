import type { Metadata } from 'next';
import { ProseBlock, PageShell, WhoItsFor, RelatedLinks } from '@/components/library';
import { authors } from '@/lib/authority-data';

// DRAFT FOR PROFESSIONAL REVIEW. Not linked, not in the sitemap, and set to noindex.
// Before publishing: reviewer sign-off, then remove the robots line, add to the sitemap and link it.
const URL = 'https://www.usukaccountants.com/services/us-expat-tax/final-us-return-form-8854';
const A = 'font-semibold text-gold-antique underline underline-offset-2 hover:text-gold';

export const metadata: Metadata = {
  title: "Final US Tax Return and Form 8854 Preparation",
  description: "Renounced US citizenship or ended a long-held green card? We prepare your final-year US returns and Form 8854. Tax preparation only, by email, fixed fee.",
  alternates: { canonical: URL },
  robots: { index: false, follow: false },
};

// No reviewer line until a named reviewer has actually read this page.
const author = { ...authors.find((a) => a.slug === 'sam-h')!, reviewedBy: undefined };

const faqs = [
  { q: "Will I have to pay exit tax?", a: "First you are tested for covered expatriate status. For people who expatriate in 2026 you are covered if your net worth is $2 million or more (a figure fixed in the legislation), or your average annual US income tax for the previous five years is above $211,000 (a figure adjusted each year), or you cannot certify five years of US tax compliance. Some people who were dual citizens from birth, or who expatriate before age 18 and a half, are excepted from the first two tests but must still certify compliance. Being covered does not by itself mean tax is due. Gains are worked out as if your assets were sold the day before you expatriated, and for 2026 the first $910,000 of gain is excluded. We work through this as part of preparing Form 8854 and cannot tell you the result in advance." },
  { q: "Can you advise whether I should renounce?", a: "No. That is a personal and legal decision. We prepare the tax filings that follow." },
  { q: "Can you book or attend the embassy appointment?", a: "No. Appointments and nationality paperwork are handled by you." },
  { q: "I renounced years ago and never filed Form 8854. Can it still be filed?", a: "The form is due with the return for the year you expatriated, including extensions. It can still be prepared and filed late. A $10,000 penalty can apply unless there was reasonable cause, and until the five-year compliance certification is made you are treated as a covered expatriate. Filing the form late does not by itself deal with any earlier returns that were missed, which have to be prepared as well." },
  { q: "What does it cost?", a: "The fee is fixed and quoted in writing once we have your facts." },
];

export default function Page() {
  return (
    <PageShell
      url={URL}
      eyebrow="US Expat Tax · Final US tax returns and Form 8854"
      title="Final US tax return and Form 8854 preparation"
      answer="Giving up US citizenship, or ending a green card held for many years, does not end your US tax filing on the same day. A final-year return and Form 8854 are normally required, and Form 8854 asks you to certify that the previous five years were filed correctly. We prepare those filings. The decision to renounce and the consular process are yours, with your own legal advice."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'US Expat Tax', href: '/services/us-expat-tax' },
        { label: "Final US tax returns and Form 8854", href: "/services/us-expat-tax/final-us-return-form-8854" },
      ]}
      author={author}
      datePublished="2026-12-14"
      dateModified="2026-12-14"
      faqs={faqs}
      service={{
        url: URL,
        name: "Final US Tax Return and Form 8854 Preparation",
        description: "Renounced US citizenship or ended a long-held green card? We prepare your final-year US returns and Form 8854. Tax preparation only, by email, fixed fee.",
        serviceType: 'Tax Preparation',
      }}
      ctaTitle="Tell us your situation by email"
      ctaIntro="Send a short outline. We reply in writing with what needs filing and a fixed fee before any work begins."
    >
      <WhoItsFor title="This page is for you if…" items={["People who have renounced, or have a renunciation appointment booked.", "Green card holders of eight or more of the last fifteen years who have ended that status.", "People who expatriated in an earlier year and find Form 8854 was never filed."]} />

      <ProseBlock eyebrow="The service" title="What we prepare" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>The final-year return, which is usually a dual-status return.</li>
          <li>Form 8854, including the balance sheet it requires.</li>
          <li>A check that the previous five years are complete, and preparation of any missing years as separately quoted work.</li>
          <li>FBAR and Form 8938 for the part of the year they apply.</li>
        </ul>
        <p>We prepare and file tax returns. We do not give investment advice, immigration or nationality advice, and we do not deal with the IRS or HMRC on your behalf.</p>
      </ProseBlock>

      <ProseBlock eyebrow="Before we start" title="What we need from you">
        <ul className="list-disc space-y-2 pl-5">
          <li>Certificate of Loss of Nationality, or Form I-407 and the date it was filed.</li>
          <li>US returns for the previous five years.</li>
          <li>A list of worldwide assets and liabilities at the date of expatriation, with values.</li>
          <li>Pension statements and details of any trusts.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Examples" title="How this looks in practice" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>A dual citizen who renounced in July. A dual-status return covers January to July as a citizen and the rest of the year as a non-resident, with Form 8854 attached.</li>
          <li>A green card holder of twelve years who filed Form I-407 on leaving the US. The same filings apply because of the length of residence.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Avoid these" title="Common mistakes">
        <ul className="list-disc space-y-2 pl-5">
          <li>Treating the embassy appointment as the end of tax filing.</li>
          <li>Not filing Form 8854 at all. A $10,000 penalty can apply, and without the five-year certification you are treated as a covered expatriate whatever your net worth.</li>
          <li>Leaving earlier years unfiled before certifying.</li>
          <li>Valuing assets at the wrong date.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li><a href="https://www.irs.gov/instructions/i8854" rel="noopener" target="_blank" className={A}>IRS: Instructions for Form 8854 (2026), updated 3 Dec 2026</a></li>
          <li><a href="https://www.irs.gov/individuals/international-taxpayers/expatriation-tax" rel="noopener" target="_blank" className={A}>IRS: Expatriation tax (updated 4 Oct 2026)</a></li>
          <li><a href="https://www.irs.gov/individuals/international-taxpayers/taxation-of-dual-status-individuals" rel="noopener" target="_blank" className={A}>IRS: Taxation of dual-status individuals</a></li>
        </ul>
      </ProseBlock>

      <RelatedLinks
        title="Related services and guides"
        links={[
          { label: "Exit tax calculator", href: "/resources/calculators/exit-tax" },
          { label: "US Tax Returns", href: "/services/us-expat-tax/us-tax-returns" },
          { label: "Late and Unfiled US Returns", href: "/services/us-expat-tax/late-unfiled-us-tax-returns" },
          { label: "FBAR Filing", href: "/services/us-expat-tax/fbar-filing" },
        ]}
      />
    </PageShell>
  );
}
