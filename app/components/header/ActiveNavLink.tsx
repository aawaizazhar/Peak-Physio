'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function ActiveNavLink({
  href,
  matchPrefix = false,
  children,
}: {
  href: string;
  matchPrefix?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = matchPrefix ? pathname.startsWith(href) : pathname === href;

  return (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4 rounded-xs ${
        isActive
          ? 'text-ink border-forest'
          : 'text-ink-muted hover:text-ink border-transparent hover:border-forest/40'
      }`}
    >
      {children}
    </Link>
  );
}
