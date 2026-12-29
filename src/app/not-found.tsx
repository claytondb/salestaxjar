import type { Metadata } from 'next';
import Link from 'next/link';
import MarketingHeader from '@/components/MarketingHeader';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-theme-gradient flex flex-col">
      <MarketingHeader />
      <main className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <p className="text-sm font-semibold text-theme-accent mb-2">404</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-theme-primary mb-3">We couldn&apos;t find that page</h1>
        <p className="text-theme-secondary mb-8">It may have moved, or the link may have a typo.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-theme-primary px-6 py-3 rounded-lg font-semibold">
            Go to the homepage
          </Link>
          <Link
            href="/free-scan"
            className="px-6 py-3 rounded-lg font-semibold border border-theme-secondary text-theme-secondary hover:text-theme-primary"
          >
            Run the free nexus check
          </Link>
        </div>
        <p className="mt-10 text-sm text-theme-muted">
          Looking for a state&apos;s rules? See{' '}
          <Link href="/sales-tax" className="text-theme-accent underline">
            sales tax by state
          </Link>
          .
        </p>
      </main>
      <Footer />
    </div>
  );
}
