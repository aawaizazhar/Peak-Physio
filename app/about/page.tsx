import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Info } from 'lucide-react';
import { clinicInfo } from '@/app/data/clinic';
import { imageBlurData } from '@/app/data/imageBlur';
import { buildBreadcrumbJsonLd } from '@/app/lib/seo';
import { ClosingBookingSection } from '@/app/components/ClosingBookingSection';

export const metadata: Metadata = {
  title: 'About Our Toronto Physiotherapy Clinic',
  description:
    'Learn about Peak Physio’s clinical philosophy, evidence-based approach to rehabilitation, and patient-first care in Toronto.',
  alternates: { canonical: '/about' },
};

const philosophyPoints = [
  {
    title: 'Clear Explanation Before Treatment',
    body: 'Patients heal better when they understand what is happening. We explain assessment findings in plain, non-alarmist language.',
  },
  {
    title: 'Active Recovery Paired With Manual Care',
    body: 'Hands-on joint and soft tissue techniques relieve pain and restore motion, while targeted strength training locks those gains in.',
  },
  {
    title: 'Measurable Progress Over Endless Visits',
    body: 'Your treatment plan tracks clear functional milestones—from sleeping comfortably to returning cleanly to running, lifting, or work.',
  },
];

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="bg-canvas py-16 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              About Peak Physio • Toronto
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] tracking-[-0.025em] text-ink">
              Thoughtful, evidence-based care without rushed appointments.
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              Peak Physio was created around a simple clinical standard: give every patient
              dedicated one-to-one time, identify the true biomechanical drivers of pain, and build
              practical plans that fit everyday life in Toronto.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/contact#appointment-form"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-md transition-colors"
              >
                <span>Book an Assessment</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-ink border border-hairline bg-surface hover:border-forest/40 rounded-md transition-colors"
              >
                <span>View Our Services</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-hairline bg-stone">
              <Image
                src="/images/team-clinicians.jpg"
                alt="Peak Physio clinicians reviewing a rehabilitation plan together in our Toronto studio"
                fill
                priority
                fetchPriority="high"
                placeholder="blur"
                blurDataURL={imageBlurData['/images/team-clinicians.jpg']}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="cv-auto bg-stone py-16 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Clinical Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
              How we approach every assessment and treatment plan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {philosophyPoints.map((point) => (
              <div
                key={point.title}
                className="bg-surface border border-hairline rounded-lg p-7 space-y-3"
              >
                <h3 className="font-serif text-xl font-medium text-ink">{point.title}</h3>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">{point.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cv-auto bg-canvas py-16 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-hairline bg-stone">
              <Image
                src="/images/toronto-clinic-exterior.jpg"
                alt="Peak Physio clinic exterior at 123 Health St, Suite 5 in Toronto"
                fill
                placeholder="blur"
                blurDataURL={imageBlurData['/images/toronto-clinic-exterior.jpg']}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Clinician Directory &amp; Clinic Space
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
              Located at {clinicInfo.address.street} in Toronto.
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Our clinic offers private consultation space, natural daylight rehab bays, free
              on-site parking, and barrier-free entry so visits are calm and straightforward.
            </p>

            <div className="bg-stone border border-hairline rounded-lg p-5 flex items-start gap-3.5 text-sm text-ink-muted">
              <Info size={18} className="text-forest shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-ink">Clinician Profiles Notice</p>
                <p>{clinicInfo.missingInfoFlags.practitioners}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingBookingSection />
    </>
  );
}
