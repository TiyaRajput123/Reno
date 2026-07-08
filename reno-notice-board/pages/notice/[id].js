import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Layout from '@/components/Layout';
import NoticeForm from '@/components/NoticeForm';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';

/**
 * Edit Notice page.
 * Fetches existing notice data and pre-fills the reusable NoticeForm.
 */
export default function EditNotice() {
  const router = useRouter();
  const { id } = router.query;

  const [notice, setNotice] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchNotice = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/notices/${id}`);

        if (!res.ok) {
          if (res.status === 404) {
            throw new Error('Notice not found');
          }
          throw new Error('Failed to fetch notice');
        }

        const data = await res.json();
        setNotice(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNotice();
  }, [id]);

  if (isLoading) {
    return (
      <Layout title="Edit Notice | Reno Notice Board">
        <div className="py-20">
          <LoadingSpinner label="Loading notice details..." />
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Error | Reno Notice Board">
        <ErrorMessage message={error} onRetry={() => router.reload()} />
      </Layout>
    );
  }

  return (
    <Layout title={`Edit: ${notice?.title} | Reno Notice Board`} description="Edit an existing notice.">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8 px-1">
        <Link href="/" className="hover:text-indigo-400 transition-colors font-medium">
          Notices
        </Link>
        <svg className="w-3.5 h-3.5 text-slate-655" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-300 font-semibold">Edit Notice</span>
      </nav>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">Edit Notice</h1>
        <p className="text-slate-400 text-sm">Update the announcement details below</p>
      </div>

      {/* Form Card wrapper with Premium Glassmorphism */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 md:p-8 max-w-3xl shadow-[0_0_50px_rgba(0,0,0,0.3)]">
        <NoticeForm initialData={notice} isEditing />
      </div>
    </Layout>
  );
}
