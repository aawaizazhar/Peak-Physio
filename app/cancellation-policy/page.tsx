import type { Metadata } from 'next';
import { PolicyPageShell, type PolicySection } from '@/app/components/PolicyPageShell';

export const metadata: Metadata = {
  title: 'Cancellation Policy',
  description:
    'Appointment rescheduling and cancellation guidelines for Peak Physio in Toronto, ON.',
  alternates: { canonical: '/cancellation-policy' },
};

const sections: PolicySection[] = [
  {
    heading: '1. Advance Notice for Changes',
    paragraphs: [
      'Your appointment time is reserved exclusively for one-to-one care with your physiotherapist. Because late changes make it difficult to offer that time to another patient waiting for care, we ask that you notify our clinic as early as possible if you need to reschedule or cancel.',
    ],
  },
  {
    heading: '2. Notice Window & Fee Policy',
    paragraphs: [
      'We request at least 24 hours advance notice to cancel or reschedule an appointment without charge. Appointments cancelled with less than 24 hours notice or missed without notice may be subject to a late-cancellation fee, except in the case of sudden illness or genuine emergencies.',
    ],
  },
  {
    heading: '3. How to Reschedule or Cancel',
    paragraphs: [
      'Please contact our Toronto clinic directly by phone or email so we can update your booking and help arrange a new time:',
    ],
    bullets: [
      'Phone: (555) 123-4567',
      'Email: hello@peakphysio.com',
    ],
  },
];

export default function CancellationPolicyPage() {
  return (
    <PolicyPageShell
      title="Cancellation Policy"
      updatedLabel="Clinic Policy • Toronto, ON"
      description="Clear scheduling guidelines designed to keep appointment availability fair for every patient."
      sections={sections}
    />
  );
}
