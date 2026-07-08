import Head from 'next/head';
import Navbar from './Navbar';

/**
 * Main layout wrapper providing consistent page structure.
 * Includes the Navbar, SEO head tags, and main content area.
 */
export default function Layout({ children, title = 'Reno Notice Board', description = 'A professional notice board application for managing announcements, exams, and events.' }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="min-h-screen bg-[#020617] text-slate-100 relative overflow-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
        {/* Background Grid Accent */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-40" />

        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-indigo-500/10 to-purple-500/0 rounded-full blur-[120px] pointer-events-none" />

        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          {children}
        </main>
      </div>
    </>
  );
}
