'use client';

/**
 * Site-wide stand-in for `next/link` (wired up in next.config.js).
 *
 * Next pre-loads every link as soon as it scrolls into view. On Vercel each of
 * those pre-loads is a billed page read, so a visitor scrolling the glossary
 * index cost 66 reads without clicking anything. This version waits until the
 * visitor shows intent (pointer over the link, keyboard focus, or a touch) and
 * only then lets Next pre-load, so navigation still feels instant on click.
 *
 * A link can still opt in or out explicitly with `prefetch={true|false}`.
 */
import AppRouterLink from 'next/dist/client/app-dir/link';
import type PublicLink from 'next/link';
import { useState, type ComponentProps } from 'react';

// Same props as the public `next/link` (anchor attributes included). The type import is erased
// at build time, so it does not loop back through the alias.
type Props = ComponentProps<typeof PublicLink>;
const NextLink = AppRouterLink as unknown as typeof PublicLink;

export default function Link({ prefetch, onMouseEnter, onTouchStart, onFocus, ...rest }: Props) {
  const [intent, setIntent] = useState(false);
  const explicit = prefetch === true || prefetch === false;

  return (
    <NextLink
      {...rest}
      prefetch={explicit ? prefetch : intent ? null : false}
      onMouseEnter={(e) => {
        setIntent(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setIntent(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setIntent(true);
        onFocus?.(e);
      }}
    />
  );
}

export { useLinkStatus } from 'next/dist/client/app-dir/link';
