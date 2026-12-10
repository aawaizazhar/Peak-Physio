'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import type { ServiceNavItem } from '@/app/data/navigation';

export function ServicesDropdown({ items }: { items: readonly ServiceNavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isActive = pathname.startsWith('/services');

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [open]);

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="inline-flex items-center gap-1">
        <Link
          href="/services"
          onClick={() => setOpen(false)}
          className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4 rounded-xs ${
            isActive
              ? 'text-ink border-forest'
              : 'text-ink-muted hover:text-ink border-transparent hover:border-forest/40'
          }`}
        >
          Services
        </Link>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="true"
          aria-label="Toggle physiotherapy services menu"
          className="p-1 text-ink-muted hover:text-ink transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-xs cursor-pointer"
        >
          <ChevronDown
            size={15}
            aria-hidden="true"
            className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {open && (
        <div className="absolute left-0 top-full pt-2 w-[340px] z-50">
          <div className="bg-surface border border-hairline rounded-lg shadow-lg p-2">
            <Link
              href="/services"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-forest hover:bg-stone rounded-md transition-colors"
            >
              <span>All Physiotherapy Services</span>
              <span className="text-xs text-ink-subtle tabular-nums">01–06</span>
            </Link>
            <div className="my-1.5 border-t border-hairline" />
            <ul className="space-y-0.5">
              {items.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 px-3.5 py-2 text-sm text-ink-muted hover:text-ink hover:bg-stone rounded-md transition-colors"
                  >
                    <span className="text-xs font-medium text-ink-subtle tabular-nums">
                      {service.number}
                    </span>
                    <span className="font-medium">{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
