'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { ServiceNavItem } from '@/app/data/navigation';

export function MobileNavDrawer({ items }: { items: readonly ServiceNavItem[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation-drawer"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-ink hover:bg-stone transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest cursor-pointer"
      >
        {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden absolute left-0 right-0 top-full bg-surface border-b border-hairline px-5 py-5 shadow-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            <div>
              <div className="flex items-center justify-between">
                <Link
                  href="/services"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-3 px-2 text-base font-medium text-ink rounded-md hover:bg-stone"
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  aria-label="Toggle physiotherapy services submenu"
                  className="w-11 h-11 flex items-center justify-center text-ink rounded-md hover:bg-stone cursor-pointer"
                >
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`transition-transform duration-150 ${servicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>
              {servicesOpen && (
                <div className="pl-3 pb-2 space-y-1 border-l border-hairline ml-3">
                  <Link
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 px-3 text-sm font-semibold text-forest rounded-md hover:bg-stone"
                  >
                    All Services Overview
                  </Link>
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 px-3 text-sm text-ink-muted hover:text-ink rounded-md hover:bg-stone"
                    >
                      {service.number}. {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="py-3 px-2 text-base font-medium text-ink rounded-md hover:bg-stone"
            >
              About
            </Link>
            <Link
              href="/#faq"
              onClick={() => setMobileOpen(false)}
              className="py-3 px-2 text-base font-medium text-ink rounded-md hover:bg-stone"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="py-3 px-2 text-base font-medium text-ink rounded-md hover:bg-stone"
            >
              Contact
            </Link>

            <div className="pt-3">
              <Link
                href="/contact#appointment-form"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full py-3 px-5 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-md transition-colors"
              >
                Book Assessment
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
