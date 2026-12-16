import { CardGridSkeleton, LoadingLabel, Skel } from '@/components/portal/classic/Skeleton';

/** Shown while a staff page is gathered. */
export default function AdminLoading() {
  return (
    <div>
      <LoadingLabel />
      <Skel className="h-3 w-24" />
      <Skel className="mt-4 h-10 w-72 max-w-full" />
      <Skel className="mt-3 h-4 w-96 max-w-full" />
      <div className="mt-6 h-px bg-mist" />
      <div className="mt-8"><CardGridSkeleton /></div>
    </div>
  );
}
