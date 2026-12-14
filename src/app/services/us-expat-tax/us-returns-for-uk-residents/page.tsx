import type { Metadata } from 'next';
import { ProseBlock, PageShell, WhoItsFor, RelatedLinks } from '@/components/library';
import { authors } from '@/lib/authority-data';

// DRAFT FOR PROFESSIONAL REVIEW. Not linked, not in the sitemap, and set to noindex.
// Before publishing: reviewer sign-off, then remove the robots line, add to the sitemap and link it.
const URL = 'https://www.usukaccountants.com/services/us-expat-tax/us-returns-for-uk-residents';
const A = 'font-semibold text-gold-antique underline underline-offset-2 hover:text-gold';

export const metadata: Metadata = {
  title: "US Tax Returns for UK Residents With US Income",
  description: "UK resident with US wages, rent, pension or investments, or moving between the two countries? We prepare Form 1040-NR and move-year returns.",
  alternates: { canonical: URL },
  robots: { index: false, follow: false },
};

// No reviewer line until a named reviewer has actually read this page.
const author = { ...authors.find((a) => a.slug === 'sam-h')!, reviewedBy: undefined };

const faqs = [
  { q: "Which form do I need?", a: "Non-residents file Form 1040-NR. In a year when you are resident for part of the year, the return depends on your status on the last day of the year." },
  { q: "When is it due?", a: "Generally 15 April. Non-residents with no wages subject to US withholding generally have until 15 June." },
  { q: "Do I also report this income in the UK?", a: "A UK resident is normally taxable in the UK on income from anywhere in the world. There are exceptions. People in their first four years of UK residence after at least ten years abroad can claim relief on most foreign income and gains under the regime that began on 6 April 2025, although it does not cover foreign employment income. Where both countries can tax the same income, the US-UK treaty sets which has the first right, and the other gives relief up to set limits. Some income is taxable in only one of the two countries. The answer differs for wages, pensions, dividends, interest, rent and gains, so we work it through for each type you have." },
  { q: "How is rent from a US property taxed if I am not a US citizen or resident?", a: "Without an election, US tax is 30% of the gross rent, or a lower treaty rate, with no deduction for costs. You can instead elect to have the rent treated as business income, which is taxed on the profit after expenses at the ordinary rates. The election is made by a statement with Form 1040-NR and stays in place for later years. Deductions can be refused if the return is filed more than 16 months late, so filing on time matters." },
  { q: "Can you tell me how to arrange my move to pay less tax?", a: "No. We prepare returns. We do not provide planning advice." },
  { q: "What does it cost?", a: "A US return starts from £450. Move-year and state returns are quoted in writing once we have your facts." },
];

export default function Page() {
  return (
    <PageShell
      url={URL}
      eyebrow="US Expat Tax · UK residents with US income, and move-year returns"
      title="US tax returns for UK residents with US income"
      answer="You do not have to be American to owe a US tax return. UK residents with US employment, rental property, pensions or business income may need to file Form 1040-NR, and anyone who moves between the two countries usually has a split-year return in the year of the move. We prepare the US return and the UK return together so the same income is treated consistently on both."
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: 'US Expat Tax', href: '/services/us-expat-tax' },
        { label: "UK residents with US income, and move-year returns", href: "/services/us-expat-tax/us-returns-for-uk-residents" },
      ]}
      author={author}
      datePublished="2026-12-14"
      dateModified="2026-12-14"
      faqs={faqs}
      service={{
        url: URL,
        name: "US Tax Returns for UK Residents With US Income",
        description: "UK resident with US wages, rent, pension or investments, or moving between the two countries? We prepare Form 1040-NR and move-year returns.",
        serviceType: 'Tax Preparation',
      }}
      ctaTitle="Tell us your situation by email"
      ctaIntro="Send a short outline. We reply in writing with what needs filing and a fixed fee before any work begins."
    >
      <WhoItsFor title="This page is for you if…" items={["UK residents who worked in the US for part of a year.", "UK owners of US rental property.", "People receiving a US pension or other US income after returning to the UK.", "Anyone arriving in or leaving the US during the year, including green card and visa holders."]} />

      <ProseBlock eyebrow="The service" title="What we prepare" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>Form 1040-NR for US income of a non-resident.</li>
          <li>The move-year return: Form 1040 or 1040-NR marked as a dual-status return, with the statement for the other part of the year.</li>
          <li>The first-year choice statement where you qualify and want it.</li>
          <li>State returns where a state requires one.</li>
          <li>Your UK Self Assessment return for the same period, with relief claimed for US tax where available.</li>
        </ul>
        <p>We prepare and file tax returns. We do not give investment advice, immigration or nationality advice, and we do not deal with the IRS or HMRC on your behalf.</p>
      </ProseBlock>

      <ProseBlock eyebrow="Before we start" title="What we need from you">
        <ul className="list-disc space-y-2 pl-5">
          <li>Dates of every day spent in the US in the year, and visa or green card dates.</li>
          <li>Forms W-2, 1099 and 1042-S, and the last US return filed.</li>
          <li>Rental statements, purchase details and mortgage interest for US property.</li>
          <li>UK P60, P45 and any UK return for the same period.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Examples" title="How this looks in practice" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>A UK employee seconded to New York from March to November. The US return covers the US period. The UK return covers the UK tax year, with relief claimed for US tax on the same earnings where it is due.</li>
          <li>A UK resident who lets a flat in Florida. A US return reports the rent each year, normally with the election to be taxed on the profit, and the UK return reports it too, with relief for the US tax up to the UK tax on the same income.</li>
          <li>A family moving to the US in April on a work visa. The first US return is a dual-status return, with the UK year closed off on the UK return.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Avoid these" title="Common mistakes">
        <ul className="list-disc space-y-2 pl-5">
          <li>Assuming tax withheld in the US settles everything, so no return is filed.</li>
          <li>Using the standard deduction on a dual-status return. It is not allowed.</li>
          <li>Filing jointly in a dual-status year without making the election that permits it.</li>
          <li>Counting US days loosely. The residence tests depend on exact dates.</li>
          <li>Letting a US property and never filing, so the election to deduct costs is lost.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li><a href="https://www.irs.gov/individuals/international-taxpayers/taxation-of-dual-status-individuals" rel="noopener" target="_blank" className={A}>IRS: Taxation of dual-status individuals (updated 24 Nov 2026)</a></li>
          <li><a href="https://www.irs.gov/node/86516" rel="noopener" target="_blank" className={A}>IRS: Tax residency status, first-year choice (12 Mar 2026)</a></li>
          <li><a href="https://www.irs.gov/individuals/international-taxpayers/nonresident-aliens-real-property-located-in-the-u-s" rel="noopener" target="_blank" className={A}>IRS: Nonresident aliens, real property located in the US (23 Jul 2026)</a></li>
          <li><a href="https://www.gov.uk/guidance/check-if-you-can-claim-the-4-year-foreign-income-and-gains-regime" rel="noopener" target="_blank" className={A}>GOV.UK: Check if you can claim the 4-year foreign income and gains regime</a></li>
          <li><a href="https://www.gov.uk/government/publications/calculating-foreign-tax-credit-relief-on-income-hs263-self-assessment-helpsheet/relief-for-foreign-tax-paid-2026-hs263" rel="noopener" target="_blank" className={A}>HMRC helpsheet HS263: Relief for foreign tax paid (2026)</a></li>
          <li><a href="https://www.gov.uk/government/publications/usa-tax-treaties" rel="noopener" target="_blank" className={A}>GOV.UK: USA tax treaties</a></li>
        </ul>
      </ProseBlock>

      <RelatedLinks
        title="Related services and guides"
        links={[
          { label: "US Tax Returns", href: "/services/us-expat-tax/us-tax-returns" },
          { label: "UK Self Assessment", href: "/services/uk-accounting/self-assessment" },
          { label: "W-8BEN and US Withholding Forms", href: "/services/us-expat-tax/w-8ben-us-withholding-forms" },
          { label: "US-UK Tax Treaty", href: "/services/us-expat-tax/us-uk-tax-treaty" },
          { label: "UK Citizens in the US", href: "/who-we-help/uk-citizens-in-us" },
          { label: "US and UK Tax Services", href: "/us-uk-tax-services" },
        ]}
      />
    </PageShell>
  );
}
