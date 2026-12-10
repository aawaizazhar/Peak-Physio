import { CheckCircle2, Phone, MapPin } from 'lucide-react';
import { clinicInfo } from '@/app/data/clinic';
import { AppointmentForm } from '@/app/components/AppointmentForm';

export function ClosingBookingSection({ defaultService }: { defaultService?: string }) {
  return (
    <section
      id="book"
      aria-labelledby="closing-booking-heading"
      className="scroll-mt-16 cv-auto bg-forest text-white py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-sage-muted">
            Toronto Physiotherapy Clinic
          </p>
          <h2
            id="closing-booking-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] tracking-[-0.02em] text-white"
          >
            Ready for a clear plan back to comfortable movement?
          </h2>
          <p className="text-base text-sage leading-relaxed">
            Book your 60-minute initial assessment ({clinicInfo.initialAssessment.formattedPrice})
            with a licensed physiotherapist. No doctor referral is required, and direct billing is
            available for most major extended health plans.
          </p>

          <ul className="space-y-3 pt-2 text-sm text-sage">
            {clinicInfo.initialAssessment.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={17}
                  className="text-sage-muted shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-white/15 space-y-2.5 text-sm text-sage">
            <p className="flex items-center gap-2.5">
              <MapPin size={16} className="text-sage-muted shrink-0" aria-hidden="true" />
              <span>{clinicInfo.address.full}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone size={16} className="text-sage-muted shrink-0" aria-hidden="true" />
              <a
                href={clinicInfo.phoneHref}
                className="font-semibold text-white hover:underline underline-offset-4"
              >
                {clinicInfo.phone}
              </a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AppointmentForm
            variant="full"
            defaultService={defaultService}
            heading="Request Your Initial Assessment"
          />
        </div>
      </div>
    </section>
  );
}
