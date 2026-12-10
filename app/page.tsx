import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Clock,
  FileCheck2,
  Stethoscope,
} from 'lucide-react';
import { clinicInfo, homeFaqs, homeTestimonials } from '@/app/data/clinic';
import { servicesList } from '@/app/data/services';
import { imageBlurData } from '@/app/data/imageBlur';
import { buildFaqJsonLd } from '@/app/lib/seo';
import { ServiceIcon } from '@/app/components/ServiceIcon';
import { FaqAccordion } from '@/app/components/FaqAccordion';
import { AppointmentForm } from '@/app/components/AppointmentForm';
import { ClosingBookingSection } from '@/app/components/ClosingBookingSection';

const clinicalPillars = [
  {
    icon: Stethoscope,
    title: 'Root-Cause Diagnosis',
    desc: 'We assess how your joints, muscles, and daily habits interact rather than chasing symptoms.',
  },
  {
    icon: Clock,
    title: 'One-to-One Sessions',
    desc: 'Dedicated time with a licensed physiotherapist—never rushed across multiple beds.',
  },
  {
    icon: ShieldCheck,
    title: 'Direct Insurance Billing',
    desc: 'Straightforward direct billing to most major extended health insurance providers.',
  },
  {
    icon: FileCheck2,
    title: 'No Referral Required',
    desc: 'Book directly when you need care without waiting for a physician referral.',
  },
];

export default function HomePage() {
  const faqSchema = buildFaqJsonLd(homeFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Editorial Hero */}
      <section className="bg-canvas pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Physiotherapy Clinic • Toronto, ON
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] tracking-[-0.025em] text-ink">
              Evidence-based physiotherapy to help you move without limits.
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
              From sports injuries and post-surgical recovery to persistent neck or lower back
              pain, we pair hands-on care with practical, progressive strength training built around
              your real life.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact#appointment-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-md transition-colors"
              >
                <span>Book 60-Min Assessment ($127)</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-ink border border-hairline bg-surface hover:border-forest/40 rounded-md transition-colors"
              >
                <span>Explore Services</span>
              </Link>
            </div>

            <div className="pt-4 border-t border-hairline flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-subtle">
              <span>{clinicInfo.address.full}</span>
              <span aria-hidden="true">•</span>
              <span>Free on-site parking &amp; accessible clinic access</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-hairline bg-stone">
              <Image
                src="/images/hero-studio.jpg"
                alt="Physiotherapist guiding an overhead shoulder mobility assessment at Peak Physio in Toronto"
                fill
                priority
                fetchPriority="high"
                placeholder="blur"
                blurDataURL={imageBlurData['/images/hero-studio.jpg']}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Clinical Pillars Strip */}
      <section aria-label="Clinic standards" className="bg-stone border-b border-hairline py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {clinicalPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="space-y-2">
                <div className="flex items-center gap-2.5 text-ink">
                  <Icon size={18} className="text-forest shrink-0" aria-hidden="true" />
                  <h2 className="text-sm font-semibold">{pillar.title}</h2>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Asymmetric Services Index */}
      <section className="cv-auto bg-canvas py-20 lg:py-28 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Six Specialized Areas of Care
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.15] tracking-[-0.02em] text-ink">
              Targeted physiotherapy tailored to your injury, stage, and goals.
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Whether you are calming an acute flare-up, rebuilding strength after orthopedic
              surgery, or preparing for a return to competitive sport, each treatment plan adapts
              as you progress.
            </p>
            <div className="relative aspect-[3/4] w-full max-w-md rounded-lg overflow-hidden border border-hairline bg-stone">
              <Image
                src="/images/treatment-hands-on.jpg"
                alt="Physiotherapist providing hands-on upper-back and shoulder mobilization"
                fill
                placeholder="blur"
                blurDataURL={imageBlurData['/images/treatment-hands-on.jpg']}
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-hairline border-y border-hairline">
            {servicesList.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group py-7 flex items-start justify-between gap-6 transition-colors hover:bg-stone/50 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-md"
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-10 h-10 rounded-md bg-sage/70 border border-sage-muted flex items-center justify-center shrink-0 mt-0.5">
                    <ServiceIcon iconKey={service.iconKey} />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold text-ink-subtle tabular-nums">
                        {service.number}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-ink group-hover:text-forest transition-colors">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={18}
                  className="text-ink-subtle group-hover:text-forest group-hover:translate-x-0.5 transition-all shrink-0 mt-2"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. First Visit & Quick Request */}
      <section
        id="how-it-works"
        className="scroll-mt-20 cv-auto bg-stone py-20 lg:py-28 border-b border-hairline"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                What Happens at Your First Visit
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.15] tracking-[-0.02em] text-ink">
                Clarity from day one, without rushed appointments.
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                Every new patient begins with an unhurried 60-minute initial assessment so we
                understand the full story behind your symptoms before designing a plan.
              </p>
            </div>

            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-hairline bg-surface">
              <Image
                src="/images/consultation.jpg"
                alt="Physiotherapist listening closely during a one-on-one patient consultation"
                fill
                placeholder="blur"
                blurDataURL={imageBlurData['/images/consultation.jpg']}
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <ol className="space-y-4">
              <li className="flex gap-4">
                <span className="w-7 h-7 rounded-full bg-forest text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  1
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">Listen &amp; Assess</h3>
                  <p className="text-sm text-ink-muted leading-relaxed mt-1">
                    We review your history, injury timeline, and physical movement patterns to
                    identify what is driving your symptoms.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="w-7 h-7 rounded-full bg-forest text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  2
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">Explain &amp; Treat</h3>
                  <p className="text-sm text-ink-muted leading-relaxed mt-1">
                    You leave with a clear explanation in plain language, hands-on treatment where
                    appropriate, and realistic milestones.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="w-7 h-7 rounded-full bg-forest text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  3
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">Rebuild &amp; Sustain</h3>
                  <p className="text-sm text-ink-muted leading-relaxed mt-1">
                    Your home exercise and progressive loading plan builds durable resilience so
                    relief lasts beyond the treatment room.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <AppointmentForm
              variant="compact"
              heading="Request an Appointment"
            />
          </div>
        </div>
      </section>

      {/* 5. Clinical Philosophy & Team Strip */}
      <section className="cv-auto bg-canvas py-20 lg:py-28 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-hairline bg-stone">
              <Image
                src="/images/team-clinicians.jpg"
                alt="Peak Physio clinicians reviewing a patient movement rehabilitation plan in the Toronto clinic"
                fill
                placeholder="blur"
                blurDataURL={imageBlurData['/images/team-clinicians.jpg']}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Our Clinical Approach
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.15] tracking-[-0.02em] text-ink">
              Calm, evidence-informed care centered on long-term independence.
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Good physiotherapy should never feel mysterious or endless. We focus on teaching you
              why symptoms appear, using skilled manual care thoughtfully, and progressing movement
              load until you feel confident managing your body independently.
            </p>
            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark underline underline-offset-4"
              >
                <span>Read About Our Clinic Philosophy</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Patient Testimonials */}
      <section className="cv-auto bg-stone py-20 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Patient Stories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-ink">
              What patients say about working with Peak Physio.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {homeTestimonials.map((item) => (
              <figure
                key={item.name}
                className="bg-surface border border-hairline rounded-lg p-7 flex flex-col justify-between gap-6"
              >
                <blockquote className="text-base text-ink leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="pt-4 border-t border-hairline text-sm">
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="text-xs text-ink-subtle mt-0.5">{item.context}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Transparent Pricing & FAQ */}
      <section
        id="faq"
        className="scroll-mt-20 cv-auto bg-canvas py-20 lg:py-28 border-b border-hairline"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 bg-stone border border-hairline rounded-lg p-7 sm:p-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Transparent Pricing
            </p>
            <div className="space-y-2">
              <p className="font-serif text-4xl font-medium text-ink tabular-nums">
                {clinicInfo.initialAssessment.formattedPrice}
              </p>
              <p className="text-sm font-medium text-ink">
                60-Minute Initial Physiotherapy Assessment
              </p>
            </div>
            <ul className="space-y-2.5 text-sm text-ink-muted pt-2 border-t border-hairline">
              {clinicInfo.initialAssessment.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="text-forest shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-ink-subtle pt-1">
              Direct billing available to most major insurance providers. No doctor referral required.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                Common Questions
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-ink">
                Answers before you book.
              </h2>
            </div>
            <FaqAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      {/* 8. Toronto Location Section */}
      <section className="cv-auto bg-stone py-20 lg:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Visit Our Clinic
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-ink">
              Located in Toronto with on-site parking and accessible entry.
            </h2>
            <div className="space-y-2.5 text-sm text-ink-muted">
              <p className="flex items-center gap-2.5 font-medium text-ink">
                <MapPin size={17} className="text-forest shrink-0" aria-hidden="true" />
                <span>{clinicInfo.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={17} className="text-forest shrink-0" aria-hidden="true" />
                <a href={clinicInfo.phoneHref} className="hover:text-forest font-medium text-ink">
                  {clinicInfo.phone}
                </a>
              </p>
            </div>
            <ul className="space-y-1.5 text-sm text-ink-muted pt-1">
              {clinicInfo.practicalNotes.map((note) => (
                <li key={note} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-forest shrink-0" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={clinicInfo.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-forest hover:bg-forest-dark rounded-md transition-colors"
              >
                <span>Get Directions</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-ink border border-hairline bg-surface hover:border-forest/40 rounded-md transition-colors"
              >
                <span>Contact Details</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-hairline bg-surface">
              <Image
                src="/images/toronto-clinic-exterior.jpg"
                alt="Peak Physio exterior storefront at 123 Health St, Suite 5 in Toronto"
                fill
                placeholder="blur"
                blurDataURL={imageBlurData['/images/toronto-clinic-exterior.jpg']}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Closing Booking Band */}
      <ClosingBookingSection />
    </>
  );
}
