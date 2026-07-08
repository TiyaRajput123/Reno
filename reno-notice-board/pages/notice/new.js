import Layout from '@/components/Layout';
import NoticeForm from '@/components/NoticeForm';
import Link from 'next/link';

/**
 * Add Notice page.
 * Uses the reusable NoticeForm component in create mode.
 */
export default function NewNotice() {
  return (
    <Layout title="Add Notice | Reno Notice Board" description="Create a new notice for the notice board.">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 px-1">
        <Link href="/" className="hover:text-indigo-400 transition-colors font-medium">
          Notices
        </Link>
        <svg className="w-3.5 h-3.5 text-slate-650" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-300 font-semibold">New Notice</span>
      </nav>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">Create Announcement</h1>
        <p className="text-slate-400 text-sm">Publish new critical alerts, events, or general info to the notice board</p>
      </div>

      {/* Form Card wrapper with Premium Glassmorphism */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 md:p-8 max-w-3xl shadow-[0_0_50px_rgba(0,0,0,0.3)]">
        <NoticeForm />
      </div>
    </Layout>
  );
}
