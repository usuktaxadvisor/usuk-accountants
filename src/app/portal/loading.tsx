import { CardGridSkeleton, LoadingLabel, Skel } from '@/components/portal/classic/Skeleton';

/** Shown while a client's dashboard is gathered: the welcome panel and request cards take shape first. */
export default function PortalLoading() {
  return (
    <div>
      <LoadingLabel>Loading your portal…</LoadingLabel>
      <div className="overflow-hidden rounded-card bg-navy-ink px-6 py-7 sm:px-8 sm:py-8">
        <Skel dark className="h-3 w-28" />
        <Skel dark className="mt-4 h-9 w-64 max-w-full" />
        <Skel dark className="mt-3 h-4 w-80 max-w-full" />
        <Skel dark className="mt-7 h-1.5 w-full rounded-full" />
      </div>
      <div className="mt-12">
        <Skel className="mb-3 h-px w-10 !bg-gold/50" />
        <Skel className="h-6 w-60" />
        <div className="mt-5"><CardGridSkeleton count={4} /></div>
      </div>
    </div>
  );
}
