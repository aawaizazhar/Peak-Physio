import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { servicesList } from '@/app/data/services';
import { imageBlurData } from '@/app/data/imageBlur';
import { buildBreadcrumbJsonLd } from '@/app/lib/seo';
import { ServiceIcon } from '@/app/components/ServiceIcon';
import { ClosingBookingSection } from '@/app/components/ClosingBookingSection';

export const metadata: Metadata = {
  title: 'Physiotherapy Services in Toronto',
  description:
    'Explore all six specialized physiotherapy services at Peak Physio Toronto: sports injury rehab, post-surgery recovery, manual therapy, chronic pain, prevention, and return-to-activity.',
  alternates: { canonical: '/services' },
};

export default function ServicesIndexPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="bg-canvas py-16 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 max-w-4xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            Physiotherapy Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-medium leading-[1.1] tracking-[-0.025em] text-ink">
            Six clinical pathways built around how your body moves.
          </h1>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
            Every appointment starts with a 60-minute assessment ($127) to pinpoint root causes and
            map out practical treatment milestones. Explore each service area below.
          </p>
        </div>
      </section>

      <section className="bg-stone py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16 lg:space-y-24">
          {servicesList.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <article
                key={service.slug}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-surface border border-hairline rounded-lg p-6 sm:p-8 lg:p-10 ${
                  index > 1 ? 'cv-auto' : ''
                }`}
              >
                <div className={`lg:col-span-6 ${isEven ? '' : 'lg:order-2'}`}>
                  <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden border border-hairline bg-stone">
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      fill
                      priority={index === 0}
                      fetchPriority={index === 0 ? 'high' : undefined}
                      placeholder="blur"
                      blurDataURL={imageBlurData[service.image.src]}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 space-y-5 ${isEven ? '' : 'lg:order-1'}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-sage/70 border border-sage-muted flex items-center justify-center shrink-0">
                      <ServiceIcon iconKey={service.iconKey} />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle tabular-nums">
                      Service {service.number}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                    {service.title}
                  </h2>

                  <p className="text-base text-ink-muted leading-relaxed">{service.desc}</p>

                  <ul className="space-y-2 text-sm text-ink-muted">
                    {service.clinicalFocus.map((focus) => (
                      <li key={focus} className="flex items-start gap-2">
                        <span className="text-forest font-bold" aria-hidden="true">
                          •
                        </span>
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-md transition-colors"
                    >
                      <span>View Program Details</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/services/${service.slug}#book`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-forest border border-forest/30 hover:bg-sage/40 rounded-md transition-colors"
                    >
                      <span>{service.hero.cta}</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ClosingBookingSection />
    </>
  );
}
