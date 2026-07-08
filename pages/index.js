import { useState } from 'react';
import toast from 'react-hot-toast';
import Layout from '@/components/Layout';
import NoticeCard from '@/components/NoticeCard';
import SkeletonCard from '@/components/SkeletonCard';
import EmptyState from '@/components/EmptyState';
import ErrorMessage from '@/components/ErrorMessage';
import DeleteConfirmationModal from '@/components/DeleteConfirmationModal';
import { useNotices } from '@/hooks/useNotices';

/**
 * Home page displaying all notices as responsive cards.
 * Features search, filtering, pagination, and delete functionality.
 */
export default function Home() {
  const {
    notices,
    pagination,
    isLoading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    priority,
    setPriority,
    page,
    setPage,
    refetch,
    hasFilters,
  } = useNotices();

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!deleteTarget) return;

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/notices/${deleteTarget.id}`, { method: 'DELETE' });

      if (!res.ok && res.status !== 204) {
        throw new Error('Failed to delete notice');
      }

      toast.success('Notice deleted successfully!');
      setDeleteTarget(null);
      refetch();
    } catch {
      toast.error('Failed to delete notice. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Layout>
      {/* Page Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">
            All Announcements
          </h1>
          <p className="text-slate-400 text-sm md:text-base font-normal">
            Stay up to date with the latest exams, events, and general notice board updates.
          </p>
        </div>
      </div>

      {/* Search and Filters Glass Container */}
      <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search bar */}
          <div className="flex-1 relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search by title or content..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-800 bg-slate-950/40 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 focus:bg-slate-950/60 transition-all duration-300 text-sm"
            />
          </div>

          {/* Filters Row */}
          <div className="flex flex-wrap gap-4">
            {/* Category Dropdown */}
            <div className="relative min-w-[150px]">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-800 bg-slate-950/40 text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 focus:bg-slate-950/60 transition-all duration-300 cursor-pointer text-sm appearance-none"
              >
                <option value="">All Categories</option>
                <option value="General">General</option>
                <option value="Exam">Exam</option>
                <option value="Event">Event</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Priority Dropdown */}
            <div className="relative min-w-[150px]">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-800 bg-slate-950/40 text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 focus:bg-slate-950/60 transition-all duration-300 cursor-pointer text-sm appearance-none"
              >
                <option value="">All Priorities</option>
                <option value="Normal">Normal</option>
                <option value="Urgent">Urgent</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Clear Filters Button */}
            {hasFilters && (
              <button
                onClick={() => {
                  setSearch('');
                  setCategory('');
                  setPriority('');
                }}
                className="px-5 py-3 text-sm font-semibold text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 rounded-xl border border-indigo-500/25 transition-all duration-300"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count Info */}
      {!isLoading && !error && pagination && (
        <div className="text-sm text-slate-400 mb-6 font-medium px-1 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
          Showing {notices.length} of {pagination.total} notice{pagination.total !== 1 ? 's' : ''}
        </div>
      )}

      {/* Content Feed Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorMessage message={error} onRetry={refetch} />
      ) : notices.length === 0 ? (
        <EmptyState hasFilters={hasFilters} />
      ) : (
        <>
          {/* Notice Card List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notices.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} onDelete={setDeleteTarget} />
            ))}
          </div>

          {/* Premium Pagination Controls */}
          {pagination && pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2.5 mt-12 pt-6 border-t border-slate-900">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page <= 1}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900/60 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-400 disabled:cursor-not-allowed transition-all duration-350"
              >
                Previous
              </button>

              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`w-11 h-11 rounded-xl text-sm font-bold transition-all duration-300 ${
                    page === pageNum
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                      : 'text-slate-400 hover:text-white border border-slate-850 hover:bg-slate-900/40'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                onClick={() => setPage(page + 1)}
                disabled={page >= pagination.totalPages}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900/60 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-400 disabled:cursor-not-allowed transition-all duration-350"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* Delete Confirmation Modal Overlay */}
      <DeleteConfirmationModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Notice"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </Layout>
  );
}
