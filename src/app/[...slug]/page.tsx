import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';

/**
 * Catch-all for URLs with no real route. It applies the legacy redirects
 * below and returns a true 404 for everything else.
 */

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string[] }> }
): Promise<Metadata> {
  await params;
  return { title: 'Page not found', robots: { index: false, follow: true } };
}

export default async function CatchAll(
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const path = '/' + slug.join('/');

  // Legacy/phantom URLs redirected here because next.config redirects are
  // not applied on this deployment; this layer provably serves these paths.
  const LEGACY: Record<string, string> = {
    '/why-us': '/about/team',
    '/booking': '/book',
    '/consultation': '/book',
    '/team': '/about/team',
    '/services/us-expat-tax/international-business-structuring': '/services/cross-border-advisory/business-structuring',
    // Short URL Google discovered; the real page lives at the long slug.
    '/services/us-expat-tax/feie': '/services/us-expat-tax/foreign-earned-income-exclusion',
    // Consolidated 19 Oct 2026: duplicated the 25% lump-sum article below.
    '/resources/blog/uk-pension-lump-sum-us-tax': '/resources/blog/is-the-25-percent-uk-lump-sum-taxable-in-the-us',
  };
  if (LEGACY[path]) permanentRedirect(LEGACY[path]);

  // Malformed addresses that Google picked up and reported under "Not found (404)"
  // in Search Console (December 2026). Neither was ever a real page.
  // 1) An image address with a stray "-<number>" on the end, for example
  //    /images/atlantic/loc-london.jpg-0. Send it to the real image.
  const strayImage = path.match(/^(\/images\/.+\.(?:jpe?g|png|webp|avif|svg))-\d+$/i);
  if (strayImage) permanentRedirect(strayImage[1]);
  // 2) The home page address with a stray "&" on the end.
  if (path === '/&' || path === '/%26') permanentRedirect('/');
  if (path.startsWith('/services/us-tax-returns')) {
    permanentRedirect('/services/us-expat-tax/us-tax-returns');
  }

  // Every route linked from the site now has a real page, so anything that
  // reaches this point is a URL that does not exist. Return a true 404. The old
  // behaviour served a "coming soon" page with HTTP 200 and noindex, which is
  // what filled Search Console's "Excluded by noindex" group.
  notFound();
}
