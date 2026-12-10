'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, RotateCcw } from 'lucide-react';

export default function GlobalRouteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-canvas py-24 lg:py-32">
      <div className="max-w-2xl mx-auto px-5 sm:px-8 space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
          Temporary Issue
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink">
          Something interrupted this page.
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Please try reloading this view, or contact our Toronto clinic directly by phone at (555)
          123-4567.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-md transition-colors cursor-pointer"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-ink border border-hairline bg-surface hover:border-forest/40 rounded-md transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
