import Link from 'next/link';
import { CONSULTATION_TIERS } from '@/lib/site-data';
import { IconCheck } from '@/components/ui/icons';

/**
 * Renders the three consultation products as navy cards. The middle
 * (business) tier is raised slightly and carries the badge. The private tier
 * is deliberately unpriced and routes to a confidential enquiry, not a booking.
 */
export function ConsultationTiers({ heading = true }: { heading?: boolean }) {
  return (
    <div>
      {heading && (
        <div className="mx-auto max-w-2xl text-center">
          <p className="kicker">Consultations</p>
          <h2 className="mt-3 font-display text-display-md text-ink">
            Choose the right conversation
          </h2>
          <p className="mt-4 text-muted">
            Every consultation is a paid, private, prepared session with a specialist. For tax return preparation you
            do not need one: email us and we reply with a written quote.
          </p>
        </div>
      )}

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {CONSULTATION_TIERS.map((tier) => (
          <div
            key={tier.id}
            className={[
              'flex min-w-0 flex-col rounded-card border p-6 sm:p-7',
              'border-gold bg-navy-ink text-white shadow-xl',
              tier.featured ? 'lg:-mt-3 lg:mb-3' : '',
            ].join(' ')}
          >
            {tier.featured && (
              <span className="mb-4 inline-flex w-fit rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold uppercase tracking-eyebrow text-gold">
                Most popular for businesses
              </span>
            )}

            <h3 className={`font-display text-xl font-semibold text-white`}>
              {tier.name}
            </h3>

            <div className="mt-4 flex items-baseline gap-2">
              <span className={`font-display text-3xl font-semibold text-gold-champagne`}>
                {tier.price}
              </span>
              <span className={`text-sm text-softwhite/70`}>
                {tier.durationLabel}
              </span>
            </div>

            {tier.credited ? (
              <p className={`mt-1 text-xs text-softwhite/60`}>
                Booked and paid securely online
              </p>
            ) : (
              <p className={`mt-1 text-xs text-softwhite/60`}>
                Confidential · quoted to scope
              </p>
            )}

            <p className={`mt-4 text-sm leading-relaxed text-softwhite/85`}>
              {tier.tagline}
            </p>

            <ul className="mt-5 space-y-2.5">
              {tier.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <IconCheck className={`mt-0.5 h-4 w-4 shrink-0 text-gold`} />
                  <span className="text-softwhite/90">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 pt-1">
              <Link
                href={tier.bookHref}
                className={[
                  'inline-flex w-full items-center justify-center rounded-full px-3 py-3 text-center text-sm font-semibold transition xl:px-5',
                  'bg-gold text-navy-ink hover:bg-gold-champagne',
                ].join(' ')}
              >
                {tier.ctaLabel}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
