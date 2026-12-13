import type { Metadata } from 'next';
import Link from 'next/link';
import { authors } from '@/lib/authority-data';
import { PageShell, ProseBlock, WhoItsFor, ProcessSteps, KeyFacts, RelatedLinks } from '@/components/library';

const url = '/resources/forms/form-3520';

export const metadata: Metadata = {
  title: 'IRS Form 3520 Explained — Foreign Trusts & Gifts',
  description:
    'What IRS Form 3520 is, why it exists for foreign trusts and large foreign gifts, who generally files it, and how it fits within the wider US expat filing process.',
  alternates: { canonical: url },
};

const author = authors.find((a) => a.slug === 'sam-h')!;
const reviewedBy = authors.find((a) => a.slug === 'sal-t')!;

const faqs = [
  {
    q: 'What is IRS Form 3520?',
    a: 'Form 3520 is an information return US persons use to report certain transactions with foreign trusts and the receipt of large gifts or bequests from foreign persons.',
  },
  {
    q: 'Why does Form 3520 exist?',
    a: 'It exists to give the IRS visibility over foreign trust arrangements and substantial foreign gifts, areas that would otherwise be difficult to monitor and that carry a risk of untaxed transfers.',
  },
  {
    q: 'Who generally files Form 3520?',
    a: 'US persons who create, transfer to, or receive distributions from a foreign trust, and US persons who receive large gifts or inheritances from foreign individuals or estates, generally file it.',
  },
  {
    q: 'How does Form 3520 relate to other filings?',
    a: 'It is an information return that accompanies the wider US filing and is closely paired with Form 3520-A, which covers the annual reporting for certain foreign trusts.',
  },
  {
    q: 'How large does a gift from abroad have to be before I report it?',
    a: 'Gifts or bequests from a non US individual or estate are reported on Form 3520 once they pass $100,000 in the tax year, counting gifts from related people together. Gifts from a non US company or partnership have a much lower threshold that changes each year.',
  },
  {
    q: 'When is Form 3520 due?',
    a: 'It is due on 15 April for most individuals, or 15 June for US citizens and residents who live and work abroad, and no later than 15 October if your income tax return is extended. It is filed on its own by post, not attached to the tax return.',
  },
];

export default function Page() {
  return (
    <PageShell
      about={[{"name":"Form 3520","url":"/resources/glossary/form-3520"}]}
      mentions={[{"name":"Form 3520-A","url":"/resources/forms/form-3520-a"}]}
      url={url}
      eyebrow="IRS Form"
      title="IRS Form 3520: Foreign Trusts and Large Foreign Gifts"
      answer="IRS Form 3520 is the information return US persons use to report transactions with foreign trusts and the receipt of large gifts or bequests from foreign persons. It gives the IRS visibility over cross-border trust arrangements and substantial foreign transfers."
      crumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'IRS Forms', href: '/resources/forms' },
        { label: 'Form 3520', href: url },
      ]}
      author={author}
      reviewedBy={reviewedBy}
      datePublished="2025-01-15"
      faqs={faqs}
      ctaTitle="Involved with a foreign trust or large gift?"
      ctaIntro="Foreign trust and gift reporting is nuanced. We can help you understand whether Form 3520 applies to your situation."
    >
      <ProseBlock eyebrow="Overview" title="What Form 3520 is">
        <p>
          Form 3520 is an information return that reports certain dealings between US persons and
          foreign trusts, as well as the receipt of large gifts or bequests from foreign individuals
          and estates. It is a disclosure document rather than a calculation of tax owed on the
          transactions it describes.
        </p>
        <p>
          Its purpose is transparency. By requiring these events to be reported, the form gives the
          IRS a window into arrangements that cross borders and that might otherwise be invisible to
          the US tax system.
        </p>
      </ProseBlock>

      <ProseBlock title="Why it exists" tone="porcelain">
        <p>
          Foreign trusts and large foreign gifts sit at the edge of the US tax system. A trust
          established under another country&rsquo;s law, or a substantial gift from a person outside
          the United States, involves value moving across a border in a way that ordinary income
          reporting would not capture.
        </p>
        <p>
          Form 3520 exists to close that gap. It ensures that the creation of, transfers to, and
          distributions from foreign trusts are visible, and that significant gifts and inheritances
          from abroad are on record, supporting the wider framework of foreign asset transparency.
        </p>
      </ProseBlock>

      <WhoItsFor
        title="Who generally files it"
        items={[
          'US persons who create or transfer assets to a foreign trust.',
          'US persons who receive distributions from a foreign trust.',
          'US persons treated as owners of a foreign trust under the grantor trust rules.',
          'US persons who receive large gifts or bequests from foreign individuals or estates.',
        ]}
      />

      <ProcessSteps
        eyebrow="Process"
        title="How it fits into the filing process"
        steps={[
          {
            title: 'Identify the reportable event',
            description:
              'Determine whether a foreign trust transaction or a large foreign gift has occurred during the period.',
          },
          {
            title: 'Establish your role',
            description:
              'Clarify whether you are a grantor, transferor, beneficiary, or recipient, as this shapes what is reported.',
          },
          {
            title: 'Coordinate with Form 3520-A',
            description:
              'Where a foreign trust with a US owner is involved, the annual trust return is prepared alongside this filing.',
          },
          {
            title: 'File with the wider return',
            description:
              'The completed information return accompanies the individual US filing for the year.',
          },
        ]}
      />

      <KeyFacts
        title="Key facts"
        facts={[
          { label: 'Form type', value: 'Information return' },
          { label: 'Covers', value: 'Foreign trusts and large foreign gifts' },
          { label: 'Paired with', value: 'Form 3520-A for certain foreign trusts' },
          { label: 'Purpose', value: 'Transparency over cross-border transfers' },
        ]}
      />

      <ProseBlock title="How it relates to other filings">
        <p>
          Form 3520 is closely tied to{' '}
          <Link href="/resources/forms/form-3520-a">Form 3520-A</Link>, which is the annual information
          return for certain foreign trusts with a US owner. Together they form a pair: one reports
          the individual&rsquo;s side of the arrangement, and the other reports the trust&rsquo;s
          annual activity. Both sit within the wider ecosystem of{' '}
          <Link href="/resources/glossary/fatca">foreign asset reporting</Link> that accompanies the main{' '}
          <Link href="/resources/glossary/us-tax-return-1040">US individual tax return</Link>.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="The figures" title="When a gift or inheritance has to be reported" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>From a non US individual or estate:</strong> reportable once gifts or bequests from that person, and people related to them, pass $100,000 in the tax year.</li>
          <li><strong>From a non US company or partnership:</strong> a much lower threshold applies, and it changes each year.</li>
          <li><strong>When it is due:</strong> 15 April for most individuals, or 15 June for US citizens and residents who live and work abroad. If your income tax return is extended, the form is due no later than 15 October.</li>
          <li><strong>How it is filed:</strong> on its own, by post to the IRS centre in Ogden, Utah. It is not attached to your income tax return.</li>
          <li><strong>What it is:</strong> a report. Receiving the gift does not by itself mean US income tax is due on it.</li>
          <li><strong>If a gift is not reported:</strong> the law allows a penalty of 5% of the gift for each month it goes unreported, up to 25%, unless there was reasonable cause.</li>
          <li><strong>Trusts are treated separately:</strong> transfers to a foreign trust, distributions from one and ownership of one are reported in other parts of the same form, under different rules and with different, generally heavier, penalties.</li>
        </ul>
        <p>
          Source: IRS, <a href="https://www.irs.gov/businesses/gifts-from-foreign-person" rel="noopener" target="_blank" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Gifts from foreign person</a>.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="The service" title="What we prepare, and what we need from you">
        <p>
          We prepare Form 3520 alongside your <Link href="/services/us-expat-tax/us-tax-returns" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">US federal return</Link>, and
          late forms for earlier years where one was missed. To do that we need:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Who the money or asset came from, where they live and how they are related to you.</li>
          <li>The date and amount of each receipt, with the bank statement showing it arrive.</li>
          <li>For an inheritance, the estate papers that show your share.</li>
          <li>For a trust, the trust deed and any statement the trustees have given you.</li>
        </ul>
        <p>The fee is fixed and confirmed in writing before any work begins. We are a tax firm, so we prepare the report and do not advise on the gift or investment itself.</p>
      </ProseBlock>

      <RelatedLinks
        title="Related guidance"
        links={[
          {
            label: 'Form 3520-A',
            href: '/resources/forms/form-3520-a',
            description: 'The paired annual return for certain foreign trusts.',
          },
          {
            label: 'FATCA',
            href: '/resources/glossary/fatca',
            description: 'The wider foreign asset transparency framework.',
          },
          {
            label: 'US Tax Returns hub',
            href: '/services/us-expat-tax/us-tax-returns/hub',
            description: 'Where trust and gift reporting fits in your annual filing.',
          },
          {
            label: 'US individual tax return',
            href: '/resources/glossary/us-tax-return-1040',
            description: 'The main return this information return accompanies.',
          },
        ]}
      />
    </PageShell>
  );
}
