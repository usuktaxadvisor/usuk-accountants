'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { recordPageView } from '@/lib/attribution';

/**
 * Remembers, in memory only, the first page of the visit and the page before the
 * current one, so an enquiry can say which page prompted it. No cookie or browser
 * storage is used, and nothing is sent until a form is submitted.
 */
export default function AttributionTracker() {
  const pathname = usePathname();
  useEffect(() => {
    recordPageView(pathname ?? '/', document.referrer, window.location.search, window.location.host);
  }, [pathname]);
  return null;
}
