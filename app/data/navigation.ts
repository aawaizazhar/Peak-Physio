export type ServiceNavItem = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
};

export const serviceNavItems: readonly ServiceNavItem[] = [
  {
    slug: 'sports-injury-rehabilitation',
    number: '01',
    title: 'Sports Injury Rehabilitation',
    shortTitle: 'Sports Injury Rehab',
  },
  {
    slug: 'post-surgery-rehabilitation',
    number: '02',
    title: 'Post-Surgery Rehabilitation',
    shortTitle: 'Post-Surgery Rehab',
  },
  {
    slug: 'manual-therapy',
    number: '03',
    title: 'Manual Therapy',
    shortTitle: 'Manual Therapy',
  },
  {
    slug: 'chronic-pain-management',
    number: '04',
    title: 'Chronic Pain Management',
    shortTitle: 'Chronic Pain Care',
  },
  {
    slug: 'injury-prevention-performance-training',
    number: '05',
    title: 'Injury Prevention & Performance Training',
    shortTitle: 'Prevention & Performance',
  },
  {
    slug: 'return-to-activity-programs',
    number: '06',
    title: 'Return-to-Activity Programs',
    shortTitle: 'Return to Activity',
  },
] as const;
