export const clinicInfo = {
  name: 'Peak Physio',
  legalName: 'Peak Physio',
  tagline: 'Evidence-based physiotherapy in Toronto for pain, injury recovery, and lasting mobility.',
  address: {
    street: '123 Health St, Suite 5',
    city: 'Toronto',
    province: 'ON',
    postalCode: 'M4V 2X7',
    country: 'Canada',
    countryCode: 'CA',
    full: '123 Health St, Suite 5, Toronto, ON M4V 2X7',
    short: 'Toronto, ON',
  },
  phone: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  email: 'hello@peakphysio.com',
  emailHref: 'mailto:hello@peakphysio.com',
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=123+Health+St+Suite+5+Toronto+ON+M4V+2X7',
  initialAssessment: {
    price: 127,
    currency: 'CAD',
    formattedPrice: '$127',
    duration: '60 minutes',
    summary: '$127 for a 60-minute initial assessment',
    includes: [
      'Detailed conversation about your symptoms, history, and daily goals',
      'Comprehensive physical and movement assessment',
      'Clear explanation of findings and diagnosis',
      'Hands-on treatment where appropriate and a practical home exercise plan',
    ],
  },
  practicalNotes: [
    'Free parking on site',
    'Accessible clinic access',
    'Direct billing to most major insurance providers',
    'No doctor referral required to book',
  ],
  missingInfoFlags: {
    hours: 'Clinic operating hours are confirmed upon request and have not yet been published online.',
    practitioners: 'Individual practitioner names, portraits, and College of Physiotherapists of Ontario registration details are pending clinic confirmation.',
    social: 'Official clinic social media profile URLs have not yet been provided.',
  },
} as const;

export const homeTestimonials = [
  {
    quote:
      "I came in with intense lower back pain I didn't think would go away. The team listened, explained everything, and within a few weeks I felt like myself again.",
    name: 'Priya M.',
    context: 'Lower back pain care',
  },
  {
    quote:
      "My neck and headaches were constant. After a few sessions I finally have relief and more mobility than I've had in years.",
    name: 'Mark T.',
    context: 'Neck mobility & headache relief',
  },
  {
    quote:
      "The recovery plan after my knee surgery was simple and structured. I'm back to my runs and feeling stronger every week.",
    name: 'Tom G.',
    context: 'Post-surgical knee rehabilitation',
  },
] as const;

export const homeFaqs = [
  {
    question: 'How much does an appointment cost, and does insurance cover it?',
    answer:
      'Our initial assessment is $127 for a 60-minute session. We offer direct billing to most major insurance providers to make the process straightforward.',
  },
  {
    question: 'Do I need a referral to see a physiotherapist?',
    answer:
      "No, you do not need a doctor's referral to see a physiotherapist. However, some extended health insurance plans require a referral for reimbursement, so we recommend checking your individual policy.",
  },
  {
    question: 'What happens during the first appointment?',
    answer:
      "Your first visit includes a detailed discussion of your history and symptoms, followed by a comprehensive physical assessment. We explain our findings, outline what is contributing to your symptoms, begin treatment when appropriate, and send you home with a clear plan.",
  },
  {
    question: 'How many sessions will I need?',
    answer:
      'The number of visits varies depending on your condition, goals, and how your body responds to treatment. After your initial assessment, your physiotherapist will outline a recommended treatment plan and realistic timeline.',
  },
  {
    question: 'Can physiotherapy help chronic pain?',
    answer:
      'Yes. Physiotherapy offers evidence-based strategies for managing persistent pain, including education on pain mechanisms, graded movement programs, and manual therapy techniques to improve function and daily quality of life.',
  },
] as const;

export function getSiteUrl(): string {
  const vercelHost =
    process.env.VERCEL_ENV === 'production'
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
      : process.env.VERCEL_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;

  const raw =
    process.env.APP_URL?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (vercelHost ? `https://${vercelHost}` : undefined) ||
    'https://peak-physio.vercel.app';

  return raw.replace(/\/+$/, '');
}
