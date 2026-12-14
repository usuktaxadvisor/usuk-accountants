import type { Metadata } from 'next';
import { ProseBlock, PageShell, WhoItsFor, RelatedLinks } from '@/components/library';
import { authors } from '@/lib/authority-data';

// DRAFT FOR PROFESSIONAL REVIEW. Not linked, not in the sitemap, and set to noindex.
// Before publishing: reviewer sign-off, then remove the robots line, add to the sitemap and link it.
const URL = 'https://www.usukaccountants.com/services/us-expat-tax/w-8ben-e-uk-companies';
const A = 'font-semibold text-gold-antique underline underline-offset-2 hover:text-gold';

export const metadata: Metadata = {
  title: "W-8BEN-E for UK Limited Companies: Preparation Service",
  description: "US client or platform asking your UK company for a W-8BEN-E? We prepare it from your company facts: entity type, FATCA status and any treaty claim.",
  alternates: { canonical: URL },
  robots: { index: false, follow: false },
};

// No reviewer line until a named reviewer has actually read this page.
const author = { ...authors.find((a) => a.slug === 'sam-h')!, reviewedBy: undefined };

const faqs = [
  { q: "Does every UK company get the treaty rate?", a: "No. Being incorporated in the UK is not enough. The company must be UK resident under the treaty, be the one that derives and beneficially owns the income, and satisfy one of the limitation on benefits tests in Article 23. Those include an ownership and base erosion test, an active trade or business test, and tests for listed companies and the companies they own." },
  { q: "What is an active NFFE?", a: "It is the FATCA status most ordinary trading companies use. A company that is not a financial institution is an active NFFE if, for the previous calendar or financial year, less than 50% of its gross income was passive income, such as dividends, interest, rents and royalties, and less than 50% of its assets, measured quarterly and averaged, were assets that produce passive income. A company that fails either test is usually a passive NFFE and must identify any substantial US owners. Other statuses exist, for example for listed companies." },
  { q: "Do we need a US tax number?", a: "For a treaty claim the form needs either a US taxpayer number or your UK tax number, with limited exceptions." },
  { q: "How long is the form valid?", a: "Generally until the end of the third calendar year after the year it is signed. A change in circumstances must be notified to the payer within 30 days." },
  { q: "Our company is owned by one person. Which form?", a: "The number of shareholders does not decide it. A UK private limited company is treated as a corporation for US tax by default, because its members have limited liability, unless it has filed an election on Form 8832 to be treated differently. A UK public limited company is always a corporation. A company gives Form W-8BEN-E. An individual trading in their own name gives Form W-8BEN. If an election has made the company disregarded, the form is completed for its owner. We confirm the classification first." },
  { q: "What does it cost?", a: "The fee is fixed and quoted in writing once we have your facts." },
];

export default function Page() {
  return (
    <PageShell
      url={URL}
      eyebrow="US Expat Tax · W-8BEN-E for UK companies"
      title="W-8BEN-E preparation for UK limited companies"
      answer="When a US business pays a UK company, it will usually ask for Form W-8BEN-E before it pays. The form tells the payer what kind of entity you are, your status under FATCA, and whether you are claiming a reduced rate of US withholding under the US-UK treaty. Each of those answers depends on your company's own facts. We prepare the form from them, with a short note of the basis for each answer."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'US Expat Tax', href: '/services/us-expat-tax' },
        { label: "W-8BEN-E for UK companies", href: "/services/us-expat-tax/w-8ben-e-uk-companies" },
      ]}
      author={author}
      datePublished="2026-12-14"
      dateModified="2026-12-14"
      faqs={faqs}
      service={{
        url: URL,
        name: "W-8BEN-E for UK Limited Companies: Preparation Service",
        description: "US client or platform asking your UK company for a W-8BEN-E? We prepare it from your company facts: entity type, FATCA status and any treaty claim.",
        serviceType: 'Tax Preparation',
      }}
      ctaTitle="Tell us your situation by email"
      ctaIntro="Send a short outline. We reply in writing with what needs filing and a fixed fee before any work begins."
    >
      <WhoItsFor title="This page is for you if…" items={["UK limited companies paid by US clients, platforms, publishers or app stores.", "UK companies receiving US royalties, interest or dividends.", "Companies whose form was rejected or has expired."]} />

      <ProseBlock eyebrow="The service" title="What we prepare" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>Entity classification for the form, including whether the company is treated as the owner of the income.</li>
          <li>FATCA (chapter 4) status, from your income and assets.</li>
          <li>The treaty section where the company qualifies, including the limitation on benefits test it relies on.</li>
          <li>A one-page record of the facts each answer rests on, for your files.</li>
        </ul>
        <p>We prepare and file tax returns. We do not give investment advice, immigration or nationality advice, and we do not deal with the IRS or HMRC on your behalf.</p>
      </ProseBlock>

      <ProseBlock eyebrow="Before we start" title="What we need from you">
        <ul className="list-disc space-y-2 pl-5">
          <li>Certificate of incorporation and UTR.</li>
          <li>Latest accounts: a split of trading and investment income and assets.</li>
          <li>Who owns the company, including any US owners.</li>
          <li>What the US payer is paying for, and its request or portal instructions.</li>
          <li>Any US tax number the company already holds.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Examples" title="How this looks in practice" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>A UK software company paid by a US platform. It certifies its status from its trading income and assets and, if it meets a treaty test, claims the treaty rate on royalties.</li>
          <li>A UK holding company with mainly investment income. Its FATCA status differs from a trading company, and it must identify any substantial US owners.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Avoid these" title="Common mistakes">
        <ul className="list-disc space-y-2 pl-5">
          <li>Ticking a treaty claim without checking the limitation on benefits article. Not every UK company qualifies.</li>
          <li>Using the individual form (W-8BEN) for a company, or the company form for a sole trader.</li>
          <li>Leaving the tax number out when a treaty claim needs one.</li>
          <li>Sending the form to the IRS. It goes to the payer.</li>
          <li>Forgetting that it expires: generally at the end of the third calendar year after signing, or sooner if your facts change.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li><a href="https://www.irs.gov/instructions/iw8bene" rel="noopener" target="_blank" className={A}>IRS: Instructions for Form W-8BEN-E (Rev. 10/2021)</a></li>
          <li><a href="https://www.gov.uk/government/publications/usa-tax-treaties" rel="noopener" target="_blank" className={A}>GOV.UK: USA tax treaties</a></li>
          <li><a href="https://home.treasury.gov/system/files/131/Treaty-UK-7-24-2001.pdf" rel="noopener" target="_blank" className={A}>US Treasury: US-UK income tax convention (2001), Article 23</a></li>
          <li><a href="https://www.ecfr.gov/current/title-26/chapter-I/subchapter-A/part-1/subject-group-ECFR88a2d1b64bcecd8/section-1.1472-1" rel="noopener" target="_blank" className={A}>26 CFR 1.1472-1: active NFFE definition</a></li>
          <li><a href="https://www.law.cornell.edu/cfr/text/26/301.7701-3" rel="noopener" target="_blank" className={A}>26 CFR 301.7701-3: classification of foreign entities</a></li>
        </ul>
      </ProseBlock>

      <RelatedLinks
        title="Related services and guides"
        links={[
          { label: "W-8BEN and US Withholding Forms", href: "/services/us-expat-tax/w-8ben-us-withholding-forms" },
          { label: "US-UK Tax Treaty", href: "/services/us-expat-tax/us-uk-tax-treaty" },
          { label: "FATCA Compliance", href: "/services/us-expat-tax/fatca-compliance" },
          { label: "Corporation Tax", href: "/services/uk-accounting/corporation-tax" },
        ]}
      />
    </PageShell>
  );
}
