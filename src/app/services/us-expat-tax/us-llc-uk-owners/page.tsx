import type { Metadata } from 'next';
import { ProseBlock, PageShell, WhoItsFor, RelatedLinks } from '@/components/library';
import { authors } from '@/lib/authority-data';

// DRAFT FOR PROFESSIONAL REVIEW. Not linked, not in the sitemap, and set to noindex.
// Before publishing: reviewer sign-off, then remove the robots line, add to the sitemap and link it.
const URL = 'https://www.usukaccountants.com/services/us-expat-tax/us-llc-uk-owners';
const A = 'font-semibold text-gold-antique underline underline-offset-2 hover:text-gold';

export const metadata: Metadata = {
  title: "US LLC Tax Filings for UK Owners: Form 5472 and 1065",
  description: "UK resident owning a US LLC? We prepare Form 5472 with the pro forma 1120 for single-member LLCs, Form 1065 for multi-member LLCs, and the UK reporting.",
  alternates: { canonical: URL },
  robots: { index: false, follow: false },
};

// No reviewer line until a named reviewer has actually read this page.
const author = { ...authors.find((a) => a.slug === 'sam-h')!, reviewedBy: undefined };

const faqs = [
  { q: "What is the penalty for missing Form 5472?", a: "$25,000 for a failure to file, with further $25,000 penalties if it continues after the IRS gives notice." },
  { q: "When is it due?", a: "On the due date of Form 1120, including extensions. Form 7004 extends it." },
  { q: "Does a multi-member LLC always file Form 1065?", a: "Yes by default, unless it has elected corporate treatment on Form 8832." },
  { q: "Will I get UK relief for US tax?", a: "It depends on the LLC agreement, the state law that governs it and how the LLC is classified in each country. In Anson v HMRC (2015) the Supreme Court allowed relief on the facts of that case. HMRC treats the decision as specific to those facts and considers claims case by case. We explain the position taken on your UK return before it is filed." },
  { q: "When is Form 1065 due, and what if it is late?", a: "It is due on the 15th day of the third month after the year end, so 16 March 2026 for a 2025 calendar-year return, and Form 7004 extends it. For 2025 returns the late filing penalty is $255 for each partner for each month or part of a month, for up to 12 months." },
  { q: "Can you set up the LLC or advise which structure to use?", a: "No. We prepare the filings for the structure you have." },
];

export default function Page() {
  return (
    <PageShell
      url={URL}
      eyebrow="US Expat Tax · UK owners of US LLCs"
      title="US LLC tax filings for UK owners"
      answer="A US LLC owned from the UK has US filing duties even when it earns nothing in the US and owes no US tax. What must be filed depends on how many members it has and whether it has elected to be taxed as a corporation. We prepare the US filings and report the LLC correctly on your UK return, where it is often treated differently."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'US Expat Tax', href: '/services/us-expat-tax' },
        { label: "UK owners of US LLCs", href: "/services/us-expat-tax/us-llc-uk-owners" },
      ]}
      author={author}
      datePublished="2026-12-14"
      dateModified="2026-12-14"
      faqs={faqs}
      service={{
        url: URL,
        name: "US LLC Tax Filings for UK Owners: Form 5472 and 1065",
        description: "UK resident owning a US LLC? We prepare Form 5472 with the pro forma 1120 for single-member LLCs, Form 1065 for multi-member LLCs, and the UK reporting.",
        serviceType: 'Tax Preparation',
      }}
      ctaTitle="Tell us your situation by email"
      ctaIntro="Send a short outline. We reply in writing with what needs filing and a fixed fee before any work begins."
    >
      <WhoItsFor title="This page is for you if…" items={["UK residents who own a single-member US LLC.", "UK residents who are members of a multi-member US LLC.", "UK companies that own a US LLC.", "Owners who have missed earlier years and need them prepared."]} />

      <ProseBlock eyebrow="The service" title="What we prepare" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>Single-member LLC with a foreign owner: Form 5472 with a pro forma Form 1120.</li>
          <li>Multi-member LLC: Form 1065 and Schedules K-1, and the partnership withholding forms where they apply.</li>
          <li>LLC that has elected corporate treatment: Form 1120, with Form 5472 where required.</li>
          <li>State annual reports and returns where the state requires them, quoted separately.</li>
          <li>Reporting of the LLC on your UK Self Assessment or company return.</li>
        </ul>
        <p>We prepare and file tax returns. We do not give investment advice, immigration or nationality advice, and we do not deal with the IRS or HMRC on your behalf.</p>
      </ProseBlock>

      <ProseBlock eyebrow="Before we start" title="What we need from you">
        <ul className="list-disc space-y-2 pl-5">
          <li>Formation documents, EIN letter and any Form 8832 election.</li>
          <li>Who the members are and their shares.</li>
          <li>Bank statements and bookkeeping for the year.</li>
          <li>Every payment between you and the LLC: money put in, money taken out, loans and fees.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Examples" title="How this looks in practice" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>A UK consultant with a Delaware single-member LLC that invoices non-US clients. No US income tax may be due, but Form 5472 and the pro forma 1120 are still required because money moved between owner and LLC.</li>
          <li>Two UK founders with a Wyoming LLC. It is a partnership for US purposes by default and files Form 1065, with a Schedule K-1 for each member.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Avoid these" title="Common mistakes">
        <ul className="list-disc space-y-2 pl-5">
          <li>Assuming no US income means no US filing.</li>
          <li>Trying to e-file Form 5472 for a single-member LLC. It is sent by fax or post to a dedicated IRS address.</li>
          <li>Leaving out contributions and withdrawals. They are reportable.</li>
          <li>Assuming the UK treats the LLC the way the US does. The US may look through an LLC while HMRC, in its published guidance, generally regards a US LLC as a separate entity whose profits belong to it first. The answer can turn on the state law and the LLC agreement, and it affects when you are taxed in the UK and whether relief for US tax is available.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li><a href="https://www.irs.gov/instructions/i5472" rel="noopener" target="_blank" className={A}>IRS: Instructions for Form 5472 (Rev. 12/2026)</a></li>
          <li><a href="https://www.irs.gov/businesses/small-businesses-self-employed/single-member-limited-liability-companies" rel="noopener" target="_blank" className={A}>IRS: Single member limited liability companies (27 Jul 2026)</a></li>
          <li><a href="https://www.irs.gov/businesses/small-businesses-self-employed/llc-filing-as-a-corporation-or-partnership" rel="noopener" target="_blank" className={A}>IRS: LLC filing as a corporation or partnership (22 Aug 2026)</a></li>
          <li><a href="https://www.irs.gov/pub/irs-pdf/i1065.pdf" rel="noopener" target="_blank" className={A}>IRS: Instructions for Form 1065 (2025)</a></li>
          <li><a href="https://caselaw.nationalarchives.gov.uk/uksc/2015/44/press-summary" rel="noopener" target="_blank" className={A}>UK Supreme Court: Anson v HMRC [2015] UKSC 44, press summary</a></li>
          <li><a href="https://www.gov.uk/hmrc-internal-manuals/international-manual/intm180050" rel="noopener" target="_blank" className={A}>HMRC International Manual INTM180050 (11 Dec 2026)</a></li>
        </ul>
      </ProseBlock>

      <RelatedLinks
        title="Related services and guides"
        links={[
          { label: "Form 5471", href: "/services/us-expat-tax/form-5471" },
          { label: "W-8BEN and US Withholding Forms", href: "/services/us-expat-tax/w-8ben-us-withholding-forms" },
          { label: "UK Self Assessment", href: "/services/uk-accounting/self-assessment" },
          { label: "Corporation Tax", href: "/services/uk-accounting/corporation-tax" },
          { label: "Form 5472 (glossary)", href: "/resources/glossary/form-5472" },
          { label: "Check-the-box election (glossary)", href: "/resources/glossary/check-the-box" },
        ]}
      />
    </PageShell>
  );
}
