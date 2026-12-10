import type { Metadata } from 'next';
import { PolicyPageShell, type PolicySection } from '@/app/components/PolicyPageShell';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Peak Physio in Toronto collects, uses, stores, and protects personal and appointment inquiry information.',
  alternates: { canonical: '/privacy-policy' },
};

const sections: PolicySection[] = [
  {
    heading: '1. Information We Collect',
    paragraphs: [
      'When you submit an appointment request or general inquiry through our website, we collect the contact details you provide—such as your full name, email address, phone number, preferred appointment timing, and any notes you choose to share about your symptoms or goals.',
      'Please avoid submitting highly sensitive medical history numbers or confidential diagnostic documents through general online forms. Clinical intake histories are collected directly within secure patient intake systems at the time of your visit.',
    ],
  },
  {
    heading: '2. How We Use Your Information',
    paragraphs: ['We use information submitted on this site strictly to:'],
    bullets: [
      'Respond to appointment requests and general clinic inquiries.',
      'Coordinate initial assessment scheduling with a licensed physiotherapist.',
      'Provide requested information regarding direct billing, accessibility, or clinic arrival.',
    ],
  },
  {
    heading: '3. Health Privacy & Confidentiality',
    paragraphs: [
      'Physiotherapy care in Ontario is governed by the Personal Health Information Protection Act (PHIPA). Clinical records maintained by Peak Physio are kept confidential and accessed only by authorized healthcare professionals and administrative staff involved in your care.',
      'We never sell, rent, or trade your personal information to third-party marketers.',
    ],
  },
  {
    heading: '4. Your Access & Correction Rights',
    paragraphs: [
      'You may request access to, correction of, or deletion of inquiry details you have shared with us at any time by contacting our Toronto clinic team directly.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageShell
      title="Privacy Policy"
      updatedLabel="Clinic Policy • Toronto, ON"
      description="Peak Physio is committed to safeguarding the privacy and confidentiality of every patient and website visitor."
      sections={sections}
    />
  );
}
