import type { Metadata } from 'next';
import { PolicyPageShell, type PolicySection } from '@/app/components/PolicyPageShell';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Website terms of use and clinical care disclaimers for Peak Physio in Toronto, Ontario.',
  alternates: { canonical: '/terms' },
};

const sections: PolicySection[] = [
  {
    heading: '1. Educational Information Only',
    paragraphs: [
      'Content across the Peak Physio website—including service guides, recovery timelines, and frequently asked questions—is provided for general educational and informational purposes. It does not replace an individualized assessment, diagnosis, or treatment plan from a qualified healthcare professional.',
    ],
  },
  {
    heading: '2. Medical Emergencies',
    paragraphs: [
      'Online booking forms and clinic email are not monitored for medical emergencies. If you are experiencing acute trauma, chest pain, sudden neurological symptoms, or an urgent medical emergency, please call 911 or visit your nearest emergency department immediately.',
    ],
  },
  {
    heading: '3. Appointment Scheduling',
    paragraphs: [
      'Submitting an online appointment request initiates scheduling coordination with our reception team. An appointment is confirmed once clinic staff verify time availability directly with you by phone or email.',
    ],
  },
  {
    heading: '4. Fees & Direct Billing',
    paragraphs: [
      'Initial 60-minute physiotherapy assessments are billed at $127 CAD. Direct billing is offered for most major extended health insurers, though patients remain responsible for any portion not covered by their individual policy.',
    ],
  },
];

export default function TermsPage() {
  return (
    <PolicyPageShell
      title="Terms of Service"
      updatedLabel="Clinic Policy • Toronto, ON"
      description="Please review these terms governing the use of the Peak Physio website and appointment request tools."
      sections={sections}
    />
  );
}
