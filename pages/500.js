import Link from 'next/link';
import Layout from '@/components/Layout';
import Button from '@/components/Button';

/**
 * Custom 500 error page.
 */
export default function Custom500() {
  return (
    <Layout title="500 - Server Error | Reno Notice Board">
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="relative mb-8">
          <span className="text-[150px] font-extrabold text-gray-100 leading-none select-none">
            500
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-gradient-to-br from-red-100 to-orange-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-3">Server Error</h1>
        <p className="text-gray-500 text-center max-w-md mb-8">
          Something went wrong on our end. Please try again later.
        </p>

        <Link href="/">
          <Button variant="primary" size="lg">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Back to Home
          </Button>
        </Link>
      </div>
    </Layout>
  );
}
