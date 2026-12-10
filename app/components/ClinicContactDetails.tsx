import Image from 'next/image';
import { Phone, Mail, MapPin, ExternalLink, CheckCircle2 } from 'lucide-react';
import { clinicInfo } from '@/app/data/clinic';
import { imageBlurData } from '@/app/data/imageBlur';
import { CopyTextButton } from '@/app/components/contact/CopyTextButton';
import { ClinicVisualPanel } from '@/app/components/contact/ClinicVisualPanel';

export function ClinicContactDetails() {
  const exteriorImage = '/images/toronto-clinic-exterior.jpg';

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-hairline rounded-lg p-6 sm:p-7 space-y-5">
        <h2 className="font-serif text-2xl font-medium text-ink">Clinic Details</h2>

        <address className="not-italic space-y-4 text-sm">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-hairline">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-forest shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-subtle mb-1">
                  Address
                </p>
                <p className="font-medium text-ink">{clinicInfo.address.street}</p>
                <p className="text-ink-muted">
                  {clinicInfo.address.city}, {clinicInfo.address.province}{' '}
                  {clinicInfo.address.postalCode}
                </p>
              </div>
            </div>
            <CopyTextButton value={clinicInfo.address.full} label="clinic address" />
          </div>

          <div className="flex items-center justify-between gap-3 pb-4 border-b border-hairline">
            <div className="flex items-start gap-3">
              <Phone size={18} className="text-forest shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-subtle mb-1">
                  Phone
                </p>
                <a
                  href={clinicInfo.phoneHref}
                  className="font-medium text-ink hover:text-forest transition-colors"
                >
                  {clinicInfo.phone}
                </a>
              </div>
            </div>
            <CopyTextButton value={clinicInfo.phone} label="phone number" />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Mail size={18} className="text-forest shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-subtle mb-1">
                  Email
                </p>
                <a
                  href={clinicInfo.emailHref}
                  className="font-medium text-ink hover:text-forest transition-colors"
                >
                  {clinicInfo.email}
                </a>
              </div>
            </div>
            <CopyTextButton value={clinicInfo.email} label="email address" />
          </div>
        </address>

        <div className="pt-2">
          <a
            href={clinicInfo.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 text-sm font-semibold text-forest border border-forest/30 bg-sage/40 hover:bg-sage/70 rounded-md transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>Open Directions in Google Maps</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <ClinicVisualPanel
        photoSlot={
          <Image
            src={exteriorImage}
            alt="Peak Physio storefront at 123 Health St, Suite 5 in Toronto"
            fill
            priority
            fetchPriority="high"
            placeholder="blur"
            blurDataURL={imageBlurData[exteriorImage]}
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        }
        addressFull={clinicInfo.address.full}
        street={clinicInfo.address.street}
        cityLine={`${clinicInfo.address.city}, ${clinicInfo.address.province} ${clinicInfo.address.postalCode}`}
        directionsUrl={clinicInfo.directionsUrl}
        practicalNotes={clinicInfo.practicalNotes}
      />

      <div className="bg-stone border border-hairline rounded-lg p-6 space-y-3">
        <h3 className="text-sm font-semibold text-ink">Before Your Visit</h3>
        <ul className="space-y-2 text-sm text-ink-muted">
          {clinicInfo.practicalNotes.map((note) => (
            <li key={note} className="flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-forest shrink-0 mt-0.5" aria-hidden="true" />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
