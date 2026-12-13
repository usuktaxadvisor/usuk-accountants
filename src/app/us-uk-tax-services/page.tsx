import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PageShell, Section, Container, SectionHeading, ServiceGrid,
  ProseBlock, WhoItsFor, ProcessSteps, InvestmentBand, RelatedLinks,
} from '@/components/library';
import { authors } from '@/lib/authority-data';
import { services } from '@/lib/site-data';

const URL = 'https://www.usukaccountants.com/us-uk-tax-services';

export const metadata: Metadata = {
  title: 'US & UK Tax Accountants: Both Returns, One Team',
  description:
    'US and UK tax returns prepared by one team for Americans in the UK, Britons in the US and dual citizens: US expat tax, UK Self Assessment, FBAR and FATCA.',
  alternates: { canonical: URL },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const coreServices = services.filter((s) =>
  ['us-tax-returns', 'fbar-filing', 'self-assessment', 'corporation-tax', 'us-uk-tax-treaty', 'cross-border-tax-planning']
    .some((k) => s.href?.includes(k)));

const faqs = [
  { q: 'What are US & UK tax services?', a: 'They are the combined tax and accounting services needed by people and businesses who fall under both the US and UK tax systems at once: US federal and state returns, FBAR and FATCA reporting, UK Self Assessment and company accounts, and the cross-border planning that coordinates the two. The defining feature is that both jurisdictions are handled together, by one firm, rather than by separate US and UK accountants working in isolation.' },
  { q: 'Who needs specialist US–UK tax services?', a: 'Americans living in the UK, British citizens in the US, dual citizens, green card holders, and businesses operating across both countries. Anyone who files, or should be filing, with both the IRS and HMRC benefits from having the two sides coordinated, because that is where double taxation is avoided and reliefs are claimed in the right order.' },
  { q: 'What makes you specialist rather than a general accountant?', a: 'A general UK accountant handles HMRC but typically outsources or avoids the US side; a US preparer rarely understands UK rules. Our entire focus is the intersection (genuine US expertise and real UK accounting capability in one firm), so the two returns are prepared together and actually agree.' },
  { q: 'How does pricing work?', a: 'We offer paid consultations (£350 individual, £550 business). Service pricing is bespoke and based on complexity, with a written quote provided before any work begins, so you always know the cost in advance.' },
  { q: 'Do you only work with people near your offices?', a: 'No. We are based in London, Manchester and the New York area, but most clients work with us remotely through a secure process, wherever they are in the UK, the US or internationally.' },
];

export default function UsUkTaxServices() {
  return (
    <PageShell
      url={URL}
      eyebrow="US & UK Tax Services"
      title="US and UK tax returns, prepared together by one team"
      answer="We prepare your US and UK tax returns side by side, so the figures agree and tax paid in one country is properly credited in the other. One team covers the US federal return, UK Self Assessment, FBAR and FATCA reporting for Americans in the UK, Britons in the US and dual citizens, for a fixed fee agreed in writing."
      crumbs={[
        { label: 'US & UK Tax Services', href: URL },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2026-06-30"
      faqs={faqs}
      service={{
        url: URL,
        name: 'US & UK Tax Services',
        description: 'Specialist US and UK cross-border tax and accounting: US expat tax, UK accounting, cross-border tax planning and international tax advisory under one roof.',
        serviceType: 'Tax Services',
      }}
      ctaTitle="Get both sides handled by one firm"
      ctaIntro="Email us a short description of your situation. We will reply with what we would need and a fixed fee in writing before any work begins."
    >
      <ProseBlock>
        <p>
          When you fall under two tax systems, the hardest part is rarely either return on its own.
          It is making them work together. A US accountant who doesn&rsquo;t know UK rules and a UK
          accountant who avoids the IRS will each do their half, but nobody owns the join, and that is exactly
          where double taxation and missed reliefs happen.
        </p>
        <p>
          <strong>Specialist US&ndash;UK tax services exist to own that join.</strong> We bring genuine US tax
          expertise and real UK accounting capability into one firm, so your US filing, your UK compliance and
          the cross-border planning between them are handled as a single, coordinated piece of work,
          whether you are an individual, a family, or a business operating across both countries.
        </p>
      </ProseBlock>

      <Section tone="porcelain">
        <Container>
          <SectionHeading eyebrow="What's included" title="Our US & UK tax services" />
          <div className="mt-10">
            <ServiceGrid services={coreServices} columns={3} />
          </div>
        </Container>
      </Section>

      <WhoItsFor
        title="Our US & UK tax services are for…"
        items={[
          'Americans living and working in the UK',
          'British citizens and dual nationals in the US',
          'Green card holders with UK ties',
          'International businesses operating across both countries',
          'Entrepreneurs, founders and high-net-worth individuals',
          'Anyone filing with both the IRS and HMRC',
        ]}
      />

      <ProcessSteps
        steps={[
          { title: 'Email us', description: 'Tell us where you live, your citizenship, your income types and which years are outstanding.' },
          { title: 'Fixed fee in writing', description: 'We confirm the returns and forms needed and the fee before any work begins.' },
          { title: 'Engagement letter', description: 'You sign the letter and pay the first half of the fee.' },
          { title: 'Documents', description: 'You upload your records through the secure client portal.' },
          { title: 'Both returns prepared', description: 'Prepared side by side and sent to you to review and approve.' },
          { title: 'Filed', description: 'We file, and you receive the filed copies and confirmations.' },
        ]}
      />

      <InvestmentBand
        fromLabel="Bespoke, complexity-based pricing"
        points={[
          '£550 30-minute consultation',
          'Written quote before any work begins',
          'US and UK sides coordinated by specialists',
          'London, Manchester and New York, plus remote service worldwide',
        ]}
      />

      <ProseBlock eyebrow="Why together" title="Why both returns should be prepared together">
        <p>
          The two returns describe the same income to two tax authorities, and each depends on the other. The US
          return claims a credit for UK tax, so it needs the UK figures to be final. The UK return may claim relief for
          US tax on US income. Prepared by two firms that never speak, the returns often disagree, and the credit is
          the first thing to go wrong.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Different tax years.</strong> The US uses the calendar year. The UK year runs 6 April to 5 April. One US return draws on two UK years.</li>
          <li><strong>Different rules for the same asset.</strong> Income and gains inside a UK ISA generally benefit from UK tax relief, but the United States does not generally recognise the ISA&rsquo;s tax-exempt status. Depending on the investments held, US income tax and extra reporting, including PFIC reporting, may arise. A UK pension is treated differently again.</li>
          <li><strong>Different deadlines.</strong> UK Self Assessment is due 31 January. The US return is due 15 June for those abroad, with tax due 15 April.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="The service" title="What is included" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li>Your <Link href="/services/us-expat-tax/us-tax-returns" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">US federal return</Link> (Form 1040) with the foreign tax credit or exclusion and the forms your situation requires.</li>
          <li>Your <Link href="/services/uk-accounting/self-assessment" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">UK Self Assessment return</Link>, including foreign income pages and any claim for relief.</li>
          <li><Link href="/services/us-expat-tax/fbar-filing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">FBAR</Link> and <Link href="/services/us-expat-tax/fatca-compliance" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Form 8938</Link> reporting of non US accounts and assets, where required.</li>
          <li>One set of figures, one document list and one point of contact for both countries.</li>
        </ul>
        <p>
          Behind on US filings? The <Link href="/services/us-expat-tax/streamlined-filing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Streamlined Filing service</Link> 
          is the place to start. Guide prices for each return are on our <Link href="/pricing" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">pricing page</Link>.
        </p>
      </ProseBlock>

      <RelatedLinks
        title="Explore our services"
        links={[
          { label: 'US Expat Tax', href: '/services/us-expat-tax', description: 'The full US side for Americans abroad.' },
          { label: 'UK Accounting', href: '/services/uk-accounting', description: 'Self Assessment, company accounts and more.' },
          { label: 'Cross-Border Advisory', href: '/services/cross-border-advisory', description: 'Treaty, pensions and structuring.' },
          { label: 'Pricing', href: '/pricing', description: 'What cross-border tax work typically costs.' },
          { label: 'Who We Help', href: '/who-we-help', description: 'Find your situation.' },
          { label: 'Our offices', href: '/locations', description: 'London, Manchester and New York.' },
        ]}
      />
    </PageShell>
  );
}
