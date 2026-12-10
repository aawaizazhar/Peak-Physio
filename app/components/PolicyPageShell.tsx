import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { clinicInfo } from '@/app/data/clinic';

export type PolicySection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export function PolicyPageShell({
  title,
  updatedLabel,
  description,
  sections,
}: {
  title: string;
  updatedLabel: string;
  description: string;
  sections: PolicySection[];
}) {
  return (
    <div className="bg-canvas py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-4 pb-8 border-b border-hairline">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:text-forest-dark transition-colors"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Contact &amp; Policies</span>
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            {updatedLabel}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-ink">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed">{description}</p>
        </div>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-serif text-2xl font-medium text-ink">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-ink-muted leading-relaxed">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="bg-stone border border-hairline rounded-lg p-6 text-sm text-ink-muted space-y-2">
          <p className="font-semibold text-ink">Questions about this policy?</p>
          <p>
            Contact {clinicInfo.name} at{' '}
            <a href={clinicInfo.emailHref} className="text-forest underline underline-offset-2">
              {clinicInfo.email}
            </a>{' '}
            or{' '}
            <a href={clinicInfo.phoneHref} className="text-forest underline underline-offset-2">
              {clinicInfo.phone}
            </a>
            , or write to {clinicInfo.address.full}.
          </p>
        </aside>
      </div>
    </div>
  );
}
