import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-canvas py-24 lg:py-32">
      <div className="max-w-2xl mx-auto px-5 sm:px-8 space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
          Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          The page you requested may have moved or is no longer available. Explore our
          physiotherapy services or contact our Toronto clinic directly.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-md transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-ink border border-hairline bg-surface hover:border-forest/40 rounded-md transition-colors"
          >
            <span>View All Services</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-forest hover:underline underline-offset-4"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
