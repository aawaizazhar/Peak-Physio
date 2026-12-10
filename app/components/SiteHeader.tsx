import Link from 'next/link';
import { serviceNavItems } from '@/app/data/navigation';
import { HeaderShell } from '@/app/components/header/HeaderShell';
import { ActiveNavLink } from '@/app/components/header/ActiveNavLink';
import { ServicesDropdown } from '@/app/components/header/ServicesDropdown';
import { MobileNavDrawer } from '@/app/components/header/MobileNavDrawer';

export function SiteHeader() {
  return (
    <HeaderShell>
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-8">
        <Link
          href="/"
          className="font-serif text-xl md:text-[22px] font-medium tracking-[-0.02em] text-ink whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4 rounded-xs"
        >
          Peak Physio
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-8">
          <ServicesDropdown items={serviceNavItems} />
          <ActiveNavLink href="/about">About</ActiveNavLink>
          <Link
            href="/#faq"
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4 rounded-xs"
          >
            FAQ
          </Link>
          <ActiveNavLink href="/contact">Contact</ActiveNavLink>
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="/contact#appointment-form"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            Book Assessment
          </Link>
        </div>

        <MobileNavDrawer items={serviceNavItems} />
      </div>
    </HeaderShell>
  );
}
