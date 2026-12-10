import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { clinicInfo } from '@/app/data/clinic';
import { buildBreadcrumbJsonLd } from '@/app/lib/seo';
import { AppointmentForm } from '@/app/components/AppointmentForm';
import { ClinicContactDetails } from '@/app/components/ClinicContactDetails';

export const metadata: Metadata = {
  title: 'Contact & Book an Appointment in Toronto',
  description:
    'Book a 60-minute initial physiotherapy assessment ($127) or contact Peak Physio in Toronto at 123 Health St, Suite 5 or (555) 123-4567.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="bg-canvas py-14 lg:py-20 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 max-w-4xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            Contact &amp; Booking • Toronto, ON
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] tracking-[-0.025em] text-ink">
            Book an assessment or ask our clinic team a question.
          </h1>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
            Initial 60-minute physiotherapy assessments are {clinicInfo.initialAssessment.formattedPrice}.
            Submit an appointment request or general inquiry below, or reach reception directly.
          </p>
        </div>
      </section>

      <section className="bg-stone py-16 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div
            id="appointment-form"
            className="lg:col-span-7 scroll-mt-24 lg:scroll-mt-28 space-y-6"
          >
            <AppointmentForm
              variant="full"
              allowInquiryToggle
              heading="Request an Appointment or Send a Message"
            />

            <div className="bg-surface border border-hairline rounded-lg p-5 flex items-start gap-3.5 text-sm text-ink-muted">
              <Clock size={18} className="text-forest shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-ink">Clinic Operating Hours Notice</p>
                <p>{clinicInfo.missingInfoFlags.hours}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ClinicContactDetails />
          </div>
        </div>
      </section>

      <section className="bg-canvas py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-ink-muted">
          <p>Review our clinic policies before your visit:</p>
          <nav aria-label="Clinic policies" className="flex flex-wrap gap-6 font-medium text-forest">
            <Link href="/privacy-policy" className="hover:underline underline-offset-4">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:underline underline-offset-4">
              Terms of Service
            </Link>
            <Link href="/cancellation-policy" className="hover:underline underline-offset-4">
              Cancellation Policy
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
