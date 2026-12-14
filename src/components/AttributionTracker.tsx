'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { recordPageView } from '@/lib/attribution';
import { softNavigationTarget } from '@/lib/soft-nav';

/**
 * Remembers, in memory only, the first page of the visit and the page before the
 * current one, so an enquiry can say which page prompted it. No cookie or browser
 * storage is used, and nothing is sent until a form is submitted.
 *
 * Plain links inside articles would reload the whole page and lose that memory, so
 * ordinary clicks on internal links are turned into in-app navigation instead. The
 * visitor ends up on exactly the same page; it just loads without a full refresh.
 */
export default function AttributionTracker() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    recordPageView(pathname ?? '/', document.referrer, window.location.search, window.location.host);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as Element | null)?.closest?.('a');
      if (!anchor) return;
      const target = softNavigationTarget(
        { href: anchor.getAttribute('href'), target: anchor.getAttribute('target'), download: anchor.hasAttribute('download'), rel: anchor.getAttribute('rel') },
        window.location.href,
      );
      if (!target) return;
      e.preventDefault();
      router.push(target);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [router]);

  return null;
}
