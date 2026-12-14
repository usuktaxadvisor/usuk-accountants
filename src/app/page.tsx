import Link from 'next/link';
import { IconArrowRight } from '@/components/ui/icons';
import { JsonLd } from '@/components/library';
import { faqSchema, speakableSchema } from '@/lib/schema';
import { faqs as siteFaqs } from '@/lib/site-data';
import {
  Header, Footer, MobileBar,
  Hero, TrustBar, Pillars, Calculator, ServicesSection,
  WhoWeHelp, ProcessStats, TestimonialsSection, FAQSection, CTASection,
  Section, Container, ConsultationTiers, AtlanticStrip, Eyebrow,
} from '@/components/library';

export default function Home() {
  return (
    <>
      <JsonLd schema={[faqSchema(siteFaqs), speakableSchema('/', ['.speakable'])]} />
      <Header />
      <main>
        <Hero primaryCta={{ label: 'Contact us', href: '/contact' }} />
        <TrustBar />
        <Section tone="white">
          <Container>
            <div className="mx-auto max-w-6xl">
              <Eyebrow className="mb-4">What we prepare and file</Eyebrow>
              <h2 className="font-display text-display-md text-ink">Tax returns and compliance, US and UK, under one roof</h2>
              <p className="speakable mt-5 max-w-prose text-lg leading-relaxed text-muted">Most of our clients come to us for the filings themselves. These are the returns and reports we prepare every year, each quoted in writing, case by case, before we start.</p>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'US tax returns (Form 1040)', detail: 'Federal and state returns for US citizens and green card holders living in the UK.', href: '/services/us-expat-tax/us-tax-returns' },
                  { label: 'UK Self Assessment', detail: 'HMRC returns for the self-employed, landlords, high earners and people with US income.', href: '/services/uk-accounting/self-assessment' },
                  { label: 'US–UK cross-border returns', detail: 'Both countries prepared together so credits, treaty positions and dates line up.', href: '/services/us-expat-tax/us-tax-returns/hub' },
                  { label: 'Streamlined Foreign Offshore filings', detail: 'Three years of returns and six years of FBARs to catch up on missed US filings.', href: '/services/us-expat-tax/streamlined-filing' },
                  { label: 'FBAR (FinCEN Form 114)', detail: 'Annual reporting of UK accounts, ISAs and pensions over $10,000 combined.', href: '/services/us-expat-tax/fbar-filing' },
                  { label: 'FATCA / Form 8938', detail: 'Foreign financial asset reporting filed with your US return above the thresholds.', href: '/services/us-expat-tax/fatca-compliance' },
                  { label: 'W-8BEN, W-8BEN-E and W-9', detail: 'The right US withholding form, with treaty rates applied where they apply.', href: '/services/us-expat-tax/w-8ben-us-withholding-forms' },
                  { label: 'Late and catch-up US filings', detail: 'Delinquent FBARs and late returns where the Streamlined route does not apply.', href: '/resources/guides/delinquent-fbar' },
                ].map((s, i) => {
                  // Checkerboard of navy and gold. On hover or keyboard focus a panel in the
                  // opposite colour rises from the bottom and the text colour swaps with it.
                  const navy = (Math.floor(i / 4) + i) % 2 === 0;
                  return (
                  <li key={s.href} className="flex">
                    <Link
                      href={s.href}
                      className={`group relative isolate flex w-full flex-col overflow-hidden rounded-card border p-6 shadow-e2 transition-shadow duration-500 hover:shadow-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none ${navy ? 'border-navy-ink bg-navy-ink' : 'border-gold bg-gold'}`}
                    >
                      <span aria-hidden className={`absolute inset-0 -z-10 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none ${navy ? 'bg-gold' : 'bg-navy-ink'}`} />
                      <span aria-hidden className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.22] transition-all duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none ${navy ? 'bg-gold group-hover:bg-navy-ink group-focus-visible:bg-navy-ink' : 'bg-navy-ink group-hover:bg-gold group-focus-visible:bg-gold'}`} />
                      <span className={`font-display text-xl leading-snug transition-colors duration-500 motion-reduce:transition-none ${navy ? 'text-white group-hover:text-navy-ink group-focus-visible:text-navy-ink' : 'text-navy-ink group-hover:text-white group-focus-visible:text-white'}`}>{s.label}</span>
                      <span className={`mt-3 block text-sm leading-relaxed transition-colors duration-500 motion-reduce:transition-none ${navy ? 'text-white/80 group-hover:text-navy-ink/85 group-focus-visible:text-navy-ink/85' : 'text-navy-ink/85 group-hover:text-white/80 group-focus-visible:text-white/80'}`}>{s.detail}</span>
                      <span className={`mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold transition-colors duration-500 motion-reduce:transition-none ${navy ? 'text-gold group-hover:text-navy-ink group-focus-visible:text-navy-ink' : 'text-navy-ink group-hover:text-gold group-focus-visible:text-gold'}`}>
                        View service
                        <IconArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
                      </span>
                    </Link>
                  </li>
                  );
                })}
              </ul>
            </div>
          </Container>
        </Section>
        <Pillars />
        <Calculator />
        <ServicesSection />
        <AtlanticStrip />
        <WhoWeHelp />
        <Section tone="white">
          <Container>
            <ConsultationTiers />
          </Container>
        </Section>
        <ProcessStats />
        <TestimonialsSection />
        <FAQSection />
        <CTASection
          title="Ready to simplify your US–UK taxes?"
          intro="Tell us about your situation by email and we'll come back with a clear view of where you stand and what comes next."
          tone="navy"
          primary={{ label: 'Contact us', href: '/contact' }}
        />
      </main>
      <Footer />
      <MobileBar />
      <div className="h-16 lg:hidden" aria-hidden />
    </>
  );
}
