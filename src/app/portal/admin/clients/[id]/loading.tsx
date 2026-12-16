import { CardGridSkeleton, LoadingLabel, Skel } from '@/components/portal/classic/Skeleton';

/** Shown under the client header while a section opens. */
export default function ClientSectionLoading() {
  return (
    <div>
      <LoadingLabel />
      <div className="rounded-md border border-mist border-l-4 border-l-gold/60 bg-white px-5 py-4 sm:px-6">
        <Skel className="h-3 w-20" />
        <Skel className="mt-3 h-5 w-1/2" />
      </div>
      <div className="mt-8"><CardGridSkeleton /></div>
    </div>
  );
}
