import Link from 'next/link';
import Button from './Button';

/**
 * Empty state component displayed when no notices exist.
 * Includes an illustration and a call-to-action button.
 */
export default function EmptyState({ hasFilters = false }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 bg-slate-900/20 border border-slate-900 rounded-2xl max-w-xl mx-auto backdrop-blur-sm">
      {/* Icon Frame */}
      <div className="w-24 h-24 mb-6 relative flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl rotate-6 animate-pulse" />
        <div className="absolute inset-0 bg-slate-900/60 border border-slate-800 rounded-2xl -rotate-3" />
        <svg
          className="w-10 h-10 text-indigo-400 relative z-10"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
      </div>

      <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
        {hasFilters ? 'No announcements match your search' : 'Notice Board is Empty'}
      </h3>
      <p className="text-slate-400 text-center text-sm leading-relaxed max-w-sm mb-8">
        {hasFilters
          ? 'Try refining your search text or clear the categories/priorities filters to see all notices.'
          : 'Get started by creating your first notice. Once created, they will display here immediately.'}
      </p>

      {!hasFilters && (
        <Link href="/notice/new">
          <Button variant="primary" size="md" className="shadow-[0_0_20px_rgba(99,102,241,0.25)]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Create Notice
          </Button>
        </Link>
      )}
    </div>
  );
}
