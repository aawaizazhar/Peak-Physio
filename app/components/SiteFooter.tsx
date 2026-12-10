import Link from 'next/link';
import { clinicInfo } from '@/app/data/clinic';
import { serviceNavItems } from '@/app/data/navigation';

export function SiteFooter() {
  const currentYear = 2026;

  return (
    <footer className="bg-canvas border-t border-hairline text-ink-muted">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-hairline">
          <div className="md:col-span-4 space-y-4">
            <Link
              href="/"
              className="font-serif text-2xl font-medium tracking-[-0.02em] text-ink inline-block"
            >
              {clinicInfo.name}
            </Link>
            <p className="text-sm leading-relaxed text-ink-muted max-w-xs">
              {clinicInfo.tagline}
            </p>
            <p className="text-xs text-ink-subtle pt-1">
              Initial assessment: {clinicInfo.initialAssessment.summary}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-ink mb-4">Physiotherapy Services</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services"
                  className="text-ink font-medium hover:text-forest transition-colors"
                >
                  All Services
                </Link>
              </li>
              {serviceNavItems.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-forest transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-ink mb-4">Clinic</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-forest transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-forest transition-colors">
                  First Visit
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-forest transition-colors">
                  Pricing &amp; FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-forest transition-colors">
                  Contact &amp; Book
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-ink mb-4">Toronto Clinic</h2>
            <address className="not-italic text-sm space-y-2.5">
              <p className="leading-relaxed">
                {clinicInfo.address.street}
                <br />
                {clinicInfo.address.city}, {clinicInfo.address.province} {clinicInfo.address.postalCode}
              </p>
              <p>
                <a
                  href={clinicInfo.phoneHref}
                  className="hover:text-forest transition-colors font-medium text-ink"
                >
                  {clinicInfo.phone}
                </a>
              </p>
              <p>
                <a href={clinicInfo.emailHref} className="hover:text-forest transition-colors">
                  {clinicInfo.email}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={clinicInfo.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest font-medium underline underline-offset-4 hover:text-forest-dark transition-colors"
                >
                  Get directions
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-subtle">
          <p>&copy; {currentYear} {clinicInfo.name}. All rights reserved.</p>
          <nav aria-label="Legal policies" className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-ink transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ink transition-colors">
              Terms of Service
            </Link>
            <Link href="/cancellation-policy" className="hover:text-ink transition-colors">
              Cancellation Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
