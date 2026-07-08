import Link from 'next/link';
import { format } from 'date-fns';
import Badge from './Badge';
import Button from './Button';

/**
 * Notice card component displaying all notice details.
 * Features image display, badges, formatted dates, and action buttons.
 */
export default function NoticeCard({ notice, onDelete }) {
  const formattedDate = format(new Date(notice.publishDate), 'MMM dd, yyyy');
  const formattedCreatedAt = format(new Date(notice.createdAt), 'MMM dd, yyyy');

  const isUrgent = notice.priority === 'Urgent';

  return (
    <div className={`group relative bg-slate-900/45 border rounded-2xl overflow-hidden hover:shadow-[0_0_35px_rgba(99,102,241,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col ${
      isUrgent
        ? 'border-rose-500/20 hover:border-rose-500/40'
        : 'border-slate-800/80 hover:border-indigo-500/30'
    }`}>
      {/* Top glowing accent line for Urgent notices */}
      {isUrgent && (
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 shadow-[0_1px_10px_rgba(244,63,94,0.5)] z-10" />
      )}

      {/* Image Section */}
      <div className="relative h-48 overflow-hidden bg-slate-950 border-b border-slate-900 flex items-center justify-center">
        {notice.image ? (
          <>
            <img
              src={notice.image}
              alt={notice.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            {/* Soft dark overlay on image */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 pointer-events-none" />
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-900 to-indigo-950/40 flex flex-col items-center justify-center p-6 text-indigo-400/20 group-hover:text-indigo-400/35 transition-colors duration-300">
            <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Floating Category/Priority Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
          <Badge type="category" value={notice.category} />
          <Badge type="priority" value={notice.priority} />
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-1 relative">
        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-2.5 line-clamp-2 leading-snug group-hover:text-indigo-300 transition-colors duration-300">
          {notice.title}
        </h3>

        {/* Body */}
        <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-1 font-normal">
          {notice.body}
        </p>

        {/* Date Info */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6 pt-4 border-t border-slate-800/40">
          <span className="flex items-center gap-1.5" title="Publish Date">
            <svg className="w-4 h-4 text-slate-400/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="font-medium text-slate-400">{formattedDate}</span>
          </span>
          <span className="flex items-center gap-1.5" title="Created Date">
            <svg className="w-4 h-4 text-slate-400/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-slate-500">{formattedCreatedAt}</span>
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-auto">
          <Link href={`/notice/${notice.id}`} className="flex-1">
            <Button variant="secondary" size="sm" className="w-full text-xs">
              <svg className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit
            </Button>
          </Link>
          <Button variant="danger" size="sm" className="flex-1 text-xs" onClick={() => onDelete(notice)}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
