import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PageShell,
  Section,
  Container,
  DelinquentFbarPenaltyCalculator,
  CalculatorRelatedLinks,
  ProseBlock,
} from '@/components/library';
import { calculatorLinks } from '@/lib/site-data';
import { authors } from '@/lib/authority-data';

const url = '/resources/calculators/delinquent-fbar-penalty';

export const metadata: Metadata = {
  title: 'Delinquent FBAR Penalty Estimator',
  description:
    'Estimate potential FBAR penalty exposure and see which IRS catch-up procedure likely applies to your situation.',
  alternates: { canonical: url },
};

// Reviewer line withheld until the sections added on 14 December 2026 have had a professional review.
// Previous reviewer of the tool: sal-t.
const author = { ...authors.find((a) => a.slug === 'sam-h')!, reviewedBy: undefined };

const faqs = [
  {
    q: 'Does a late FBAR always mean a penalty?',
    a: 'No. FBAR penalties are assessed only after an IRS examination, and where foreign income was reported and tax paid a late FBAR filed with reasonable cause is generally not penalised. Note that the IRS removed its published no-penalty Delinquent FBAR Submission Procedures page in early July 2026, so relief now rests on reasonable cause rather than a written safe harbour.',
  },
  {
    q: 'Is this estimator advice?',
    a: 'No. It is a general routing tool. Confirm your position with a qualified US-UK tax professional before acting.',
  },
];

export default function DelinquentFbarPenaltyPage() {
  return (
    <PageShell
      url={url}
      eyebrow="Calculator"
      title="Delinquent FBAR Penalty Estimator"
      answer="Answer up to two quick questions to see which IRS catch-up procedure typically applies to missed FBARs."
      crumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'Calculators', href: '/resources/calculators' },
        { label: 'Delinquent FBAR Penalty', href: url },
      ]}
      author={author}
      datePublished="2025-01-15"
      faqs={faqs}
      ctaTitle="Ready to catch up correctly?"
      ctaIntro="Email us in confidence and we'll confirm the right route for you."
    >
      <Section>
        <Container>
          <DelinquentFbarPenaltyCalculator />
        </Container>
      </Section>
      <Section>
        <Container>
          <CalculatorRelatedLinks {...calculatorLinks['delinquent-fbar-penalty']} />
        </Container>
      </Section>
      <ProseBlock eyebrow="How to read it" title="What this tool does, and what it cannot tell you" tone="porcelain">
        <p>
          The tool asks at most two questions and points to the usual way of catching up on missed foreign account reports (FBARs). It does not work out a penalty figure. No tool can, because a penalty is only set by the IRS after it has looked at the facts of a case.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Income was reported.</strong> If the income from the accounts was on your US returns and the tax was paid, the missed reports can be filed late through FinCEN with the reason for filing late.</li>
          <li><strong>Income was not reported, and it was not deliberate.</strong> The Streamlined procedures deal with the returns and the account reports together.</li>
          <li><strong>You are unsure, or it may have been deliberate.</strong> The tool stops and asks you to get advice before filing anything.</li>
        </ul>
        <p>What the law allows as an upper limit:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>For a violation that was not willful, the statute sets a civil penalty of up to $10,000. The figure is raised for inflation and stood at $16,536 for penalties assessed on or after 17 January 2025. The statute says no penalty applies where the violation was due to reasonable cause and the account balance was properly reported.</li>
          <li>For a willful violation, the greater of $100,000 in the statute (raised for inflation, $165,353 from the same date) or 50% of the account balance at the time of the violation.</li>
        </ul>
        <p>
          These are maximum amounts, not what a late filer should expect. The IRS says that filing late may lead to penalties, that this depends on the facts, and that late reports should be filed as soon as possible. Its separate web page on penalty relief for late account reports is no longer published. The IRS manual for its own examiners still says that a penalty will not be asserted where the failure was not willful, was due to reasonable cause, and the account was properly reported on the late report. The manual guides IRS staff and is not a promise to any filer. The inflation figures change, so check the regulation for the current amount.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="Two examples" title="How the questions play out">
        <p>
          <strong>Reported the interest, missed the form.</strong> An American in London files her US return every year and includes her UK bank interest. She did not know about the separate account report until this year. She has not heard from the IRS. Her answers point to filing the missed reports late with a short, truthful reason.
        </p>
        <p>
          <strong>Never filed anything.</strong> A dual citizen in Leeds has not filed US returns and his UK savings interest has never been reported. He only learned of the rules recently. His answers point to the Streamlined procedures, where the returns and the account reports are sent together with a signed statement.
        </p>
        <p>
          We prepare late account reports and Streamlined submissions for a fixed fee. <Link href="/contact" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold">Email us</Link> with the years involved and every account you hold. We do not deal with the IRS or FinCEN on your behalf, and we cannot say whether a penalty will be charged.
        </p>
      </ProseBlock>

      <ProseBlock eyebrow="Sources" title="Official sources" tone="porcelain">
        <ul className="list-disc space-y-2 pl-5">
          <li><a href="https://www.irs.gov/businesses/small-businesses-self-employed/report-of-foreign-bank-and-financial-accounts-fbar" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold" rel="noopener noreferrer" target="_blank">IRS: Report of Foreign Bank and Financial Accounts (FBAR)</a> (page updated 30 July 2026)</li>
          <li><a href="https://www.irs.gov/irm/part4/irm_04-026-016" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold" rel="noopener noreferrer" target="_blank">Internal Revenue Manual 4.26.16, sections 4.26.16.3.11 and 4.26.16.5.4</a> (manual dated 26 August 2025)</li>
          <li><a href="https://www.law.cornell.edu/uscode/text/31/5321" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold" rel="noopener noreferrer" target="_blank">31 U.S.C. 5321: civil penalties</a></li>
          <li><a href="https://www.law.cornell.edu/cfr/text/31/1010.821" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold" rel="noopener noreferrer" target="_blank">31 CFR 1010.821: penalty adjustment table</a> (amended 17 January 2025)</li>
          <li><a href="https://www.irs.gov/individuals/international-taxpayers/streamlined-filing-compliance-procedures" className="font-semibold text-gold-antique underline underline-offset-2 hover:text-gold" rel="noopener noreferrer" target="_blank">IRS: Streamlined Filing Compliance Procedures</a> (page updated 11 July 2026)</li>
        </ul>
        <p>Sources read on 14 December 2026.</p>
      </ProseBlock>
    </PageShell>
  );
}
