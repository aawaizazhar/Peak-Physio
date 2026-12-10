import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { servicesList, getServiceBySlug } from '@/app/data/services';
import { imageBlurData } from '@/app/data/imageBlur';
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
  buildFaqJsonLd,
} from '@/app/lib/seo';
import { ServiceIcon } from '@/app/components/ServiceIcon';
import { FaqAccordion } from '@/app/components/FaqAccordion';
import { ClosingBookingSection } from '@/app/components/ClosingBookingSection';

export const dynamicParams = false;

export function generateStaticParams() {
  return servicesList.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.seo.title} | Peak Physio`,
      description: service.seo.description,
      images: [
        {
          url: service.image.src,
          width: 1200,
          height: 800,
          alt: service.image.alt,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const relatedServices = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
  ]);
  const serviceSchema = buildServiceJsonLd(service);
  const faqSchema = buildFaqJsonLd(service.faq);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, serviceSchema, faqSchema]),
        }}
      />

      {/* Hero */}
      <section className="bg-canvas pt-10 pb-16 lg:pt-14 lg:pb-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-ink-subtle">
            <Link href="/" className="hover:text-forest transition-colors">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link href="/services" className="hover:text-forest transition-colors">
              Services
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="text-ink font-medium">{service.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                <ServiceIcon iconKey={service.iconKey} className="w-4 h-4 text-forest" />
                <span>{service.hero.eyebrow}</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] tracking-[-0.025em] text-ink">
                {service.hero.heading}
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                {service.hero.subheading}
              </p>
              {service.hero.intro && (
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed border-l-2 border-forest/40 pl-4">
                  {service.hero.intro}
                </p>
              )}
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="#book"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-md transition-colors"
                >
                  <span>{service.hero.cta}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-ink border border-hairline bg-surface hover:border-forest/40 rounded-md transition-colors"
                >
                  <span>Ask a Question</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-hairline bg-stone">
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  priority
                  fetchPriority="high"
                  placeholder="blur"
                  blurDataURL={imageBlurData[service.image.src]}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who This Helps & Clinical Focus */}
      <section className="cv-auto bg-stone py-16 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          <div className="bg-surface border border-hairline rounded-lg p-7 sm:p-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Is This You?
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              Common signs this program fits your needs
            </h2>
            <ul className="space-y-3.5 text-sm sm:text-base text-ink-muted">
              {service.isThisYou.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-forest shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-surface border border-hairline rounded-lg p-7 sm:p-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Clinical Scope
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              What we assess and address
            </h2>
            <ul className="space-y-3.5 text-sm sm:text-base text-ink-muted">
              {service.clinicalFocus.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-forest shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why & Approach */}
      <section className="cv-auto bg-canvas py-16 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              Understanding the Driver
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              {service.whyPeopleEndUpHere.heading}
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              {service.whyPeopleEndUpHere.body}
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              How Peak Physio Helps
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              {service.ourApproach.heading}
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">{service.ourApproach.body}</p>
          </div>
        </div>
      </section>

      {/* What to Expect + Patient Quote */}
      <section className="cv-auto bg-stone py-16 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Three-Stage Care
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
              What to expect in your sessions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface border border-hairline rounded-lg p-7 space-y-3">
              <span className="inline-flex w-8 h-8 rounded-full bg-forest text-white text-xs font-semibold items-center justify-center tabular-nums">
                01
              </span>
              <h3 className="font-serif text-xl font-medium text-ink">Assessment</h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {service.whatToExpect.step1}
              </p>
            </div>
            <div className="bg-surface border border-hairline rounded-lg p-7 space-y-3">
              <span className="inline-flex w-8 h-8 rounded-full bg-forest text-white text-xs font-semibold items-center justify-center tabular-nums">
                02
              </span>
              <h3 className="font-serif text-xl font-medium text-ink">Hands-On &amp; Loading</h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {service.whatToExpect.step2}
              </p>
            </div>
            <div className="bg-surface border border-hairline rounded-lg p-7 space-y-3">
              <span className="inline-flex w-8 h-8 rounded-full bg-forest text-white text-xs font-semibold items-center justify-center tabular-nums">
                03
              </span>
              <h3 className="font-serif text-xl font-medium text-ink">Long-Term Progression</h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {service.whatToExpect.step3}
              </p>
            </div>
          </div>

          <figure className="bg-surface border border-hairline rounded-lg p-8 sm:p-10 max-w-4xl">
            <blockquote className="font-serif text-xl sm:text-2xl text-ink leading-relaxed">
              &ldquo;{service.proof.quote}&rdquo;
            </blockquote>
            <figcaption className="pt-4 text-sm font-semibold text-forest">
              — {service.proof.author}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* FAQ + Related Services */}
      <section className="cv-auto bg-canvas py-16 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                Service Questions
              </p>
              <h2 className="font-serif text-3xl font-medium text-ink">
                Frequently asked questions
              </h2>
            </div>
            <FaqAccordion items={service.faq} />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              Related Programs
            </p>
            <div className="space-y-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="block bg-stone border border-hairline hover:border-forest/40 rounded-lg p-5 transition-colors group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-serif text-xl font-medium text-ink group-hover:text-forest transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed">{rel.desc}</p>
                    </div>
                    <ArrowRight
                      size={17}
                      className="text-ink-subtle group-hover:text-forest shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingBookingSection defaultService={service.title} />
    </>
  );
}
