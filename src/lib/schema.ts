import { site, primaryOffice, type Office } from '../config/site';
import { industry } from '../config/industry';

/** Stable @id for the business entity. */
export function businessId(origin: URL | string): string {
  return new URL('/#business', origin).href;
}

/** LocalBusiness node — ONLY for Home, About, Contact and location pages (never service-area pages). */
export function businessNode(origin: URL | string, cities: string[], office: Office = primaryOffice, extra: Record<string, unknown> = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': industry.schemaType,
    '@id': businessId(origin),
    name: site.name,
    url: new URL('/', origin).href,
    telephone: site.phone.e164,
    email: site.email,
    image: new URL('/images/og-placeholder.jpg', origin).href,
    address: {
      '@type': 'PostalAddress',
      streetAddress: office.street,
      addressLocality: office.city,
      addressRegion: office.region,
      postalCode: office.zip,
      addressCountry: 'US',
    },
    geo: { '@type': 'GeoCoordinates', latitude: office.lat, longitude: office.lng },
    openingHoursSpecification: site.hours
      .filter((h) => h.days.length)
      .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    areaServed: cities.map((c) => ({ '@type': 'City', name: c })),
    aggregateRating: { '@type': 'AggregateRating', ratingValue: site.gbp.rating, reviewCount: site.gbp.reviewCount },
    ...(office.gbpUrl ? { sameAs: [office.gbpUrl] } : {}),
    ...extra,
  };
}

/** Service node — provider referenced by @id only, no address (safe for service-area pages). */
export function serviceNode(origin: URL | string, opts: { name: string; serviceType: string; url: string; areaServed: string[]; description?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    serviceType: opts.serviceType,
    ...(opts.description ? { description: opts.description } : {}),
    provider: { '@type': industry.schemaType, '@id': businessId(origin), name: site.name },
    areaServed: opts.areaServed.map((c) => ({ '@type': 'City', name: c })),
    url: opts.url,
  };
}

/** BlogPosting — category in articleSection; no dates (docs/SEO-STRATEGY.md §10). */
export function blogPostingNode(origin: URL | string, opts: { title: string; description: string; url: string; image: string; author: string; category: string; categoryUrl: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    articleSection: opts.category,
    about: { '@type': 'Service', name: opts.category, url: opts.categoryUrl },
    image: opts.image,
    author: { '@type': 'Person', name: opts.author },
    publisher: { '@type': 'Organization', '@id': businessId(origin), name: site.name },
    mainEntityOfPage: opts.url,
  };
}
