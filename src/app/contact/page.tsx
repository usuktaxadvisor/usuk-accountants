import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Header, Footer, Container, ContactForm,
} from '@/components/library';
import { IconPhone, IconArrowRight } from '@/components/ui/icons';
import { SITE, staffedOffices } from '@/lib/site-data';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Contact Us | US & UK Tax Enquiries',
  description:
    'Send an enquiry to US UK Accountants or email hello@usukaccountants.com. Tell us which country you file in and what you need, and a cross-border specialist will reply.',
  alternates: { canonical: 'https://www.usukaccountants.com/contact' },
};

const SITE_URL = 'https://www.usukaccountants.com';
const ORG_ID = `${SITE_URL}/#organization`;

const localBusinessSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    '@id': `${SITE_URL}/contact/#london`,
    name: 'US UK Accountants, London',
    parentOrganization: { '@id': ORG_ID },
    url: SITE_URL,
    email: SITE.email,
    telephone: SITE.phones.uk.intl,
    priceRange: '££££',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '70 Queen Road',
      addressLocality: 'London',
      addressRegion: 'England',
      postalCode: 'E17 8QP',
      addressCountry: 'GB',
    },
    areaServed: 'GB',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    '@id': `${SITE_URL}/contact/#manchester`,
    name: 'US UK Expats Tax Specialist',
    alternateName: 'US UK Accountants, Manchester',
    parentOrganization: { '@id': ORG_ID },
    url: SITE_URL,
    email: SITE.email,
    telephone: SITE.phones.uk.intl,
    priceRange: '££££',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Brown St',
      addressLocality: 'Manchester',
      addressRegion: 'England',
      postalCode: 'M2 1DH',
      addressCountry: 'GB',
    },
    areaServed: 'GB',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    '@id': `${SITE_URL}/contact/#new-york`,
    name: 'US UK Accountants, New York',
    parentOrganization: { '@id': ORG_ID },
    url: SITE_URL,
    email: SITE.email,
    telephone: SITE.phones.us.number,
    priceRange: '$$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '49 Mill Lane',
      addressLocality: 'Briarcliff Manor',
      addressRegion: 'NY',
      postalCode: '10510',
      addressCountry: 'US',
    },
    areaServed: 'US',
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ enquiry?: string }>;
}) {
  const { enquiry } = await searchParams;
  const isPrivateClient = enquiry === 'private-client';

  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ label: 'Contact', href: '/contact' }])) }} />

        <header className="page-header py-20 md:py-28">
          <div aria-hidden="true" data-parallax="0.1" className="page-header-art parallax-layer art-about" />
          <Container>
            <div className="max-w-2xl">
              <p className="kicker kicker-light">
                {isPrivateClient ? 'Private Client Advisory' : 'Contact us'}
              </p>
              <h1 className="mt-5 font-display text-display-lg text-white">
                {isPrivateClient ? 'Request a confidential conversation' : 'Talk to a cross-border specialist'}
              </h1>
              {isPrivateClient && (
                <p className="mt-4 rounded-xl border border-gold/40 bg-gold/10 px-5 py-4 text-sm leading-relaxed text-softwhite/90">
                  Private Client Advisory enquiries are handled personally by our senior team, in strict
                  confidence. Tell us broadly what you&rsquo;d like to discuss, whether that is estate,
                  exit, restructuring or another complex cross-border matter, and we&rsquo;ll arrange a
                  private conversation and a quote to scope.
                </p>
              )}
              <p className="mt-5 text-lg leading-relaxed text-softwhite/85">
                Tell us a little about your situation and a specialist will reply by email within one business day. We work by email so that every answer is documented and precise, with specialists on both sides of the Atlantic.
              </p>
            </div>
          </Container>
        </header>

        <div className="bg-white py-16 md:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
              {/* Form */}
              <div className="rounded-card border border-mist bg-white p-7 shadow-e2 sm:p-9">
                <h2 className="font-display text-display-sm text-ink">Send us a message</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">A few lines is enough: which country you file in, what has prompted the question and the years involved. A specialist replies by email within one business day with what we would need and a written quote.</p>
                <p className="mt-2 text-sm text-muted">Need detailed, personalised advice first? <Link href="/book" className="font-medium text-gold-antique hover:underline">Book a paid consultation</Link></p>
                <div className="mt-7">
                  <ContactForm />
                </div>
              </div>

              {/* NAP / offices */}
              <aside className="space-y-5">
                <div className="rounded-card border border-mist bg-porcelain p-6">
                  <div className="flex items-center gap-2">
                    <span className="text-xl" aria-hidden>{SITE.phones.uk.flag}</span>
                    <h3 className="font-display text-lg font-semibold text-ink">United Kingdom</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted">London &amp; Manchester offices</p>
                  <a href={`tel:${SITE.phones.uk.tel}`} className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-gold-antique">
                    <IconPhone className="h-4 w-4 text-gold" /> {SITE.phones.uk.number}
                  </a>
                  <a href={`mailto:${SITE.email}`} className="mt-1 block text-sm text-muted hover:text-gold-antique">{SITE.email}</a>
                  <Link href="/locations/london" className="mt-3 block text-sm font-semibold text-navy hover:text-gold">View London office →</Link>
                  <Link href="/locations/manchester" className="mt-1 block text-sm font-semibold text-navy hover:text-gold">View Manchester office →</Link>
                </div>

                <div className="rounded-card border border-mist bg-porcelain p-6">
                  <div className="flex items-center gap-2">
                    <span className="text-xl" aria-hidden>{SITE.phones.us.flag}</span>
                    <h3 className="font-display text-lg font-semibold text-ink">United States</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted">New York office</p>
                  <a href={`tel:${SITE.phones.us.tel}`} className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-gold-antique">
                    <IconPhone className="h-4 w-4 text-gold" /> {SITE.phones.us.number}
                  </a>
                  <a href={`mailto:${SITE.email}`} className="mt-1 block text-sm text-muted hover:text-gold-antique">{SITE.email}</a>
                  <Link href="/locations/new-york" className="mt-3 block text-sm font-semibold text-navy hover:text-gold">View New York office →</Link>
                </div>

                <Link href="/book" className="group flex items-center justify-between rounded-card bg-navy-ink p-6 text-white transition-colors hover:bg-navy-royal">
                  <span>
                    <span className="block font-display text-lg font-semibold">Paid consultation</span>
                    <span className="mt-1 block text-sm text-softwhite/70">Optional, 30 minutes, from £350</span>
                  </span>
                  <IconArrowRight className="h-5 w-5 text-gold transition-transform group-hover:translate-x-0.5" />
                </Link>
              </aside>
            </div>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted">We handle enquiries by email, which keeps everything documented, and reply within one business day with the scope of work and a written quote. If your matter needs personalised tax advice or a detailed discussion, a paid consultation with one of our specialists is available.</p>
          <p className="mt-10 text-center text-xs text-muted">US UK Accountants Ltd · Registered in England &amp; Wales, Company No. 17336015</p>
          </Container>
        </div>
        {/* FIND US: office locations. Manchester has a verified Google Business Profile. */}
        <section className="bg-navy-ink py-16 md:py-20">
          <Container>
            <p className="kicker kicker-light">
              Find us
            </p>
            <h2 className="mt-3 font-display text-display-md text-white">
              Our offices
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-softwhite/80">
              We work with clients across the UK and US, in person by arrangement and securely online.
              Our locations are below, and you can reach the team wherever you are.
            </p>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {staffedOffices.map((office) => {
                const addressLine = [office.street, office.locality, office.region, office.postalCode]
                  .filter(Boolean)
                  .join(', ');
                const mapQuery = encodeURIComponent(
                  `${office.gbpName ?? 'US UK Accountants'}, ${addressLine}`
                );

                return (
                  <div
                    key={office.id}
                    className="flex flex-col rounded-card border border-white/10 bg-white/[0.03] p-6 sm:p-8"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-lg" aria-hidden>
                        {office.flag}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {office.label} office
                      </h3>
                    </div>

                    <address className="mt-3 not-italic text-sm leading-relaxed text-softwhite/70">
                      {office.street}
                      <br />
                      {office.locality}
                      {office.region ? `, ${office.region}` : ''} {office.postalCode}
                      <br />
                      {office.country === 'GB' ? 'United Kingdom' : 'United States'}
                    </address>

                    {/* Keyless address map for every staffed office. Google reviews link only where a verified GBP exists. */}
                    <div className="mt-5 overflow-hidden rounded-xl border border-white/10">
                      <iframe
                        title={`Map of our ${office.label} office`}
                        src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-56 w-full border-0"
                      />
                    </div>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:gap-6">
                      <a
                        href={office.gbpUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors hover:text-gold/80"
                      >
                        Open in Google Maps <IconArrowRight className="h-3.5 w-3.5" />
                      </a>
                      {office.gbpUrl ? (
                        <a
                          href={office.gbpUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-softwhite transition-colors hover:text-white"
                        >
                          Read our Google reviews <IconArrowRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

      </main>
      <Footer />
    </>
  );
}
