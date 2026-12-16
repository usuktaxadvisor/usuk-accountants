/**
 * Loading placeholders for the portal. Shown by each loading.tsx while the
 * server gathers the client's data, so the page never sits blank.
 */
export function Skel({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  return <span aria-hidden className={`portal-skel block ${dark ? 'portal-skel-dark' : ''} ${className}`} />;
}

/** Screen-reader text for every loading state. */
export function LoadingLabel({ children = 'Loading…' }: { children?: string }) {
  return <span role="status" className="sr-only">{children}</span>;
}

/** A row of section cards, as on the client overview. */
export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <li key={i} className="rounded-md border border-mist bg-white px-5 py-5">
          <Skel className="mb-4 h-px w-8 !bg-gold/50" />
          <Skel className="h-5 w-2/3" />
          <Skel className="mt-4 h-3.5 w-5/6" />
          <Skel className="mt-2 h-3.5 w-1/2" />
          <Skel className="mt-6 h-3 w-10" />
        </li>
      ))}
    </ul>
  );
}
