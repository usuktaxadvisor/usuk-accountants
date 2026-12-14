import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell, Section, Container, StreamlinedChecker, CalculatorRelatedLinks, ProseBlock } from '@/components/library';
import { calculatorLinks } from '@/lib/site-data';
import { authors } from '@/lib/authority-data';

const URL = 'https://www.usukaccountants.com/resources/calculators/streamlined-eligibility';

export const metadata: Metadata = {
  title: 'Streamlined Filing Eligibility Checker',
  description:
    'Free checker for the IRS Streamlined Filing Compliance Procedures: see whether you may qualify to catch up on US taxes and FBARs, and whether the foreign or domestic track applies.',
  alternates: { canonical: URL },
};

// Reviewer line withheld until the sections added on 14 December 2026 have had a professional review.
// Previous reviewer of the tool: sal-t.
const author = { ...authors.find((a) => a.slug === 'sam-h')!, reviewedBy: undefined };

const faqs = [
  {
    q: 'What are the IRS Streamlined Filing Compliance Procedures?',
    a: 'They are an IRS programme that lets US taxpayers whose failure to file was non-willful catch up — typically three years of tax returns and six years of FBARs — with reduced or no penalties. There are two tracks: the Foreign Offshore Procedures (for those who meet the non-residency test, with no offshore penalty) and the Domestic Offshore Procedures (for US residents, with a 5% penalty).',
  },
  {
    q: 'What does "non-willful" mean?',
    a: 'The IRS defines non-willful conduct as negligence, inadvertence, mistake, or a good-faith misunderstanding of the law — not intentional concealment or evasion. You certify non-willfulness under penalty of perjury on Form 14653 (foreign) or 14654 (domestic), so an honest, well-supported narrative is essential. Whether facts are truly non-willful is a judgement best made with a specialist.',
  },
  {
    q: 'Who qualifies for the foreign (0% penalty) track?',
    a: 'Broadly, in at least one of the most recent three tax years for which the due date has passed, you had no US abode and were physically outside the United States for at least 330 full days. Meeting that non-residency test points to the Streamlined Foreign Offshore Procedures; not meeting it points to the domestic track.',
  },
  {
    q: 'What if the IRS has already contacted me?',
    a: 'If you are under examination or criminal investigation, or the IRS has already contacted you about the delinquency, the Streamlined programme is generally no longer available. You are not out of options, but you should take advice before responding — other resolution routes, such as the Voluntary Disclosure Practice, may apply.',
  },
  {
    q: 'Is this checker a determination of eligibility?',
    a: 'No. It is an educational screen using the headline rules. It does not assess willfulness for you, does not file anything, and is not the certification. Because the consequences of getting this wrong are serious, confirm your eligibility and your track with a qualified cross-border specialist before making any submission.',
  },
];

export default function StreamlinedPage() {
  return (
    <PageShell
      url={URL}
      eyebrow="Calculator"
      title="Streamlined Filing Eligibility"
      answer="If you are a US person who has fallen behind on returns or FBARs and it was not deliberate, the IRS Streamlined Filing Compliance Procedures may let you catch up without the usual late-filing penalties (foreign track) or with a 5% penalty (domestic track). This checker screens the key eligibility gates — US-person status, no prior IRS contact, non-willful conduct, and the non-residency test — and indicates the likely path."
      crumbs={[
        { label: 'Resources', href: '/resources' },
        { label: 'Calculators', href: '/resources/calculators' },
        { label: 'Streamlined Filing Eligibility', href: URL },
      ]}
      author={author}
      datePublished="2026-06-24"
      faqs={faqs}
      ctaTitle="Behind on US filings?"
      ctaIntro="Catching up correctly — especially the non-willful certification — is where expert help matters most. email us in confidence and we'll map your safest route back into compliance."
    >
      <Section tone="white">
        <Container>
          <StreamlinedChecker />
          <CalculatorRelatedLinks {...calculatorLinks['streamlined-eligibility']} />
        </Container>
      </Section>
      <ProseBlock eyebrow="How to read it" title="What the checker looks at, and what it leaves out" tone="porcelain">
        <p>
          The checker asks four questions in the order the IRS applies them. It shows which of the two Streamlined routes your answers point towards. It does not decide that you qualify. That depends on your full facts and on a signed statement that only you can make.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>US person.</strong> The procedures are for US citizens, green card holders and other US tax residents. Every return sent must carry a valid taxpayer identification number.</li>
          <li><strong>No IRS examination.</strong> If the IRS has started a civil examination of any of your returns, or you are under criminal investigation, the procedures are not available.</li>
          <li><strong>Non-willful conduct.</strong> The IRS describes this as conduct due to negligence, inadvertence or mistake, or a good faith misunderstanding of the law. You certify it yourself, under penalty of perjury, on Form 14653 or Form 14654.</li>
          <li><strong>Time outside the US.</strong> For a US citizen or green card holder, the foreign route needs at least one of the last three tax years in which you had no US abode and were physically outside the United States for at least 330 full days.</li>
        </ul>
        <p>Things the checker does not test, and which can change the answer:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>The domestic route is open only to people who already filed a US return, where one was required, for each of the last three years. Someone living in the US who has never filed cannot use it.</li>
          <li>The 330 days are counted for each year separately. A year with long visits to the US may fail while another passes.</li>
          <li>If you are neither a citizen nor a green card holder, the test is different: it asks whether you met the substantial presence test.</li>
          <li>Penalties already charged by the IRS for those years are not removed.</li>
          <li>Tax owed for the years covered is paid with the submission, with interest.</li>
        </ul>
      </ProseBlock>

      <ProseBlock eyebrow="Two examples" title="How the questions play out">
        <p>
          <strong>Born in the US, raised in the UK.</strong> A UK resident with a US passport has never filed a US return and has not heard from the IRS. She did not know the rule applied to her. She spent fewer than 35 days in the US in each of the last three years and has no home there. Her answers point to the foreign route: three years of returns, six years of foreign account reports and Form 14653. Whether her account of events supports a non-willful statement is still for her to consider with care before she signs.
        </p>
        <p>
          <strong>Moved back to the US.</strong> A dual citizen returned to New York four years ago and has filed US returns each year since, but left UK savings interest and the accounts off them. He spent most of each year in the US, so the foreign route is closed. His answers point to the domestic route, which carries a penalty of 5% of the highest year-end total of the foreign assets involved.
        </p>
        <p>
          If you would like us to prepare the submission, <Link href="/contact" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">email us</Link> with the years involved and your sources of income. We prepare the returns, the account reports and the form for your statement. We do not deal with the IRS on your behalf, and we cannot say in advance what the IRS will accept.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li><a href="https://www.irs.gov/individuals/international-taxpayers/streamlined-filing-compliance-procedures" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold" rel="noopener noreferrer" target="_blank">IRS: Streamlined Filing Compliance Procedures</a> (page updated 11 July 2026)</li>
          <li><a href="https://www.irs.gov/individuals/international-taxpayers/us-taxpayers-residing-outside-the-united-states" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold" rel="noopener noreferrer" target="_blank">IRS: US taxpayers residing outside the United States</a> (page updated 11 July 2026)</li>
          <li><a href="https://www.irs.gov/individuals/international-taxpayers/us-taxpayers-residing-in-the-united-states" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold" rel="noopener noreferrer" target="_blank">IRS: US taxpayers residing in the United States</a> (page updated 10 July 2026)</li>
        </ul>
        <p>Sources read on 14 December 2026.</p>
      </ProseBlock>
    </PageShell>
  );
}
