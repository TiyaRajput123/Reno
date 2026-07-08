/**
 * Reusable Badge component for displaying category and priority labels.
 * Each type has distinct color coding for visual clarity and neon-glow accents.
 */
export default function Badge({ type, value }) {
  const styles = {
    category: {
      Exam: 'bg-amber-500/10 text-amber-300 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.08)]',
      Event: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.08)]',
      General: 'bg-sky-500/10 text-sky-300 border border-sky-500/30 shadow-[0_0_15px_rgba(14,165,233,0.08)]',
    },
    priority: {
      Urgent: 'bg-rose-500/15 text-rose-300 border border-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.15)] animate-pulse',
      Normal: 'bg-slate-800 text-slate-300 border border-slate-700/80',
    },
  };

  const icons = {
    priority: {
      Urgent: (
        <svg className="w-3.5 h-3.5 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      ),
      Normal: (
        <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
  };

  const colorClass = styles[type]?.[value] || 'bg-slate-800 text-slate-300 border border-slate-700';
  const icon = icons[type]?.[value];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold tracking-wide ${colorClass}`}
    >
      {icon}
      {value}
    </span>
  );
}
