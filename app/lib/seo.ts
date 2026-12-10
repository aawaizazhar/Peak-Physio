import { clinicInfo, getSiteUrl } from '@/app/data/clinic';
import type { Service } from '@/app/data/services';

export function buildClinicJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Physiotherapy',
    '@id': `${siteUrl}/#clinic`,
    name: clinicInfo.name,
    description: clinicInfo.tagline,
    url: siteUrl,
    telephone: clinicInfo.phone,
    email: clinicInfo.email,
    priceRange: '$127 Initial Assessment',
    address: {
      '@type': 'PostalAddress',
      streetAddress: clinicInfo.address.street,
      addressLocality: clinicInfo.address.city,
      addressRegion: clinicInfo.address.province,
      postalCode: clinicInfo.address.postalCode,
      addressCountry: clinicInfo.address.countryCode,
    },
    areaServed: {
      '@type': 'City',
      name: 'Toronto',
    },
    image: `${siteUrl}/images/toronto-clinic-exterior.jpg`,
  };
}

export function buildWebSiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: clinicInfo.name,
    url: siteUrl,
    publisher: {
      '@id': `${siteUrl}/#clinic`,
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildServiceJsonLd(service: Service) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.seo.description,
    url: `${siteUrl}/services/${service.slug}`,
    serviceType: 'Physiotherapy',
    provider: {
      '@id': `${siteUrl}/#clinic`,
    },
    areaServed: {
      '@type': 'City',
      name: 'Toronto',
    },
  };
}

export function buildFaqJsonLd(faqs: readonly { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
