import type { Metadata, Viewport } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/app/components/SiteHeader';
import { SiteFooter } from '@/app/components/SiteFooter';
import { clinicInfo, getSiteUrl } from '@/app/data/clinic';
import { buildClinicJsonLd, buildWebSiteJsonLd } from '@/app/lib/seo';

export const viewport: Viewport = {
  themeColor: '#FAF9F6',
  width: 'device-width',
  initialScale: 1,
};

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Peak Physio | Physiotherapy Clinic in Toronto, ON',
    template: '%s | Peak Physio',
  },
  description:
    'Evidence-based physiotherapy in Toronto for sports injuries, post-surgery recovery, manual therapy, and chronic pain. Transparent $127 initial assessments.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: siteUrl,
    siteName: clinicInfo.name,
    title: 'Peak Physio | Physiotherapy Clinic in Toronto, ON',
    description:
      'One-to-one physiotherapy in Toronto focused on clear diagnosis, hands-on treatment, and lasting mobility. Book a 60-minute initial assessment.',
    images: [
      {
        url: '/images/hero-studio.jpg',
        width: 1200,
        height: 900,
        alt: 'Physiotherapist guiding a shoulder mobility assessment at Peak Physio in Toronto',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Peak Physio | Physiotherapy Clinic in Toronto, ON',
    description:
      'Evidence-based physiotherapy in Toronto for sports injuries, post-surgery recovery, manual therapy, and chronic pain.',
    images: ['/images/hero-studio.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'WFrBTXi81XWT7n8UJNtVou2zH0epqAJqsmem3Z7y3S4',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const clinicSchema = buildClinicJsonLd();
  const websiteSchema = buildWebSiteJsonLd();

  return (
    <html lang="en-CA" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body
        className="font-sans antialiased bg-canvas text-ink-muted selection:bg-forest selection:text-white"
        suppressHydrationWarning
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([clinicSchema, websiteSchema]),
          }}
        />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
