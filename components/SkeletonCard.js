/**
 * Skeleton loading placeholder that mimics the NoticeCard layout.
 * Uses pulse animation for a polished loading experience.
 */
export default function SkeletonCard() {
  return (
    <div className="bg-slate-900/40 rounded-2xl border border-slate-800/80 overflow-hidden animate-pulse flex flex-col">
      {/* Image placeholder */}
      <div className="h-48 bg-slate-900" />

      <div className="p-6 flex-1 flex flex-col">
        {/* Badges */}
        <div className="flex gap-2 mb-4">
          <div className="h-6 w-16 bg-slate-900 rounded-lg" />
          <div className="h-6 w-16 bg-slate-900 rounded-lg" />
        </div>

        {/* Title */}
        <div className="h-5 bg-slate-900 rounded-lg w-3/4 mb-3" />

        {/* Body lines */}
        <div className="space-y-2 mb-6 flex-1">
          <div className="h-4 bg-slate-900 rounded-lg w-full" />
          <div className="h-4 bg-slate-900 rounded-lg w-5/6" />
        </div>

        {/* Date */}
        <div className="h-4 bg-slate-900 rounded-lg w-1/3 mb-6 pt-4 border-t border-slate-800/20" />

        {/* Buttons */}
        <div className="flex gap-3">
          <div className="h-10 bg-slate-900 rounded-xl flex-1" />
          <div className="h-10 bg-slate-900 rounded-xl flex-1" />
        </div>
      </div>
    </div>
  );
}
