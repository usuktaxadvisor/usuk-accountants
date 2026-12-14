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

      {/* On large screens the three cards share one row grid (subgrid), so the badge, title, price, text, list
          and button sit on the same lines across all three cards, whatever the length of each card's text. */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_auto_1fr_auto] lg:gap-x-6 lg:gap-y-0">
        {CONSULTATION_TIERS.map((tier) => (
          <div
            key={tier.id}
            className="flex min-w-0 flex-col rounded-card border border-gold bg-navy-ink p-6 text-white shadow-xl sm:p-7 lg:row-span-6 lg:grid lg:grid-rows-subgrid lg:gap-y-0"
          >
            {/* Row 1: badge (an empty slot of the same height on the other cards, large screens only) */}
            <div>
              {tier.featured ? (
                <span className="mb-4 inline-flex w-fit rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold uppercase tracking-eyebrow text-gold">
                  Most popular for businesses
                </span>
              ) : (
                <span aria-hidden className="mb-4 hidden rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-eyebrow lg:invisible lg:inline-flex">
                  &nbsp;
                </span>
              )}
            </div>

            {/* Row 2: name */}
            <h3 className="font-display text-xl font-semibold text-white">{tier.name}</h3>

            {/* Row 3: price */}
            <div className="mt-4">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-display text-3xl font-semibold text-gold-champagne">{tier.price}</span>
                <span className="text-sm text-softwhite/70">{tier.durationLabel}</span>
              </div>
              <p className="mt-1 text-xs text-softwhite/60">
                {tier.credited ? 'Booked and paid securely online' : 'Confidential · quoted to scope'}
              </p>
            </div>

            {/* Row 4: description */}
            <p className="mt-4 text-sm leading-relaxed text-softwhite/85">{tier.tagline}</p>

            {/* Row 5: who it suits */}
            <ul className="mt-5 space-y-2.5">
              {tier.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-softwhite/90">{item}</span>
                </li>
              ))}
            </ul>

            {/* Row 6: button, pinned to the bottom */}
            <div className="mt-auto pt-8 lg:mt-0">
              <Link
                href={tier.bookHref}
                className="inline-flex w-full items-center justify-center rounded-full bg-gold px-3 py-3 text-center text-sm font-semibold text-navy-ink transition hover:bg-gold-champagne xl:px-5"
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
