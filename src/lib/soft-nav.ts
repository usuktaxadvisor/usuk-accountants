/**
 * Decides whether a clicked link can be followed inside the app without a full page
 * reload. Returns the path to go to, or null to let the browser handle the click.
 * Only ordinary internal page links qualify. The portal, API routes, files, new-tab
 * links, downloads and same-page anchors are always left to the browser.
 */
export function softNavigationTarget(
  link: { href: string | null; target: string | null; download: boolean; rel: string | null },
  currentUrl: string,
): string | null {
  if (!link.href || link.download) return null;
  if (link.target && link.target !== '_self') return null;
  if (link.rel && /\bexternal\b/.test(link.rel)) return null;
  let url: URL; let here: URL;
  try { here = new URL(currentUrl); url = new URL(link.href, here); } catch { return null; }
  if (url.origin !== here.origin) return null;
  if (!/^https?:$/.test(url.protocol)) return null;
  const path = url.pathname;
  if (/^\/(portal|api|_next)(\/|$)/.test(path)) return null;
  if (/\.[a-z0-9]{2,5}$/i.test(path)) return null; // files such as .pdf, .xml, .txt
  if (path === here.pathname && url.search === here.search) return null; // same page or in-page anchor
  return path + url.search + url.hash;
}
