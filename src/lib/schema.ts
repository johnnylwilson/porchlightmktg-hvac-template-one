/**
 * JSON-LD builders (docs/SEO-STRATEGY.md §18).
 *
 *   Homepage only ......... homeGraph()        Organization + one business node PER OFFICE (the full LocalBusiness graph)
 *   Each service page ..... servicePageGraph() one business node PER OFFICE (same @id, @type and url as the homepage)
 *                           + that page's Service node, whose provider lists every office
 *   Blog posts / index .... blogPostingNode() / blogNode() — reference the business by @id only
 *   Every other page ...... no Organization, LocalBusiness or Service schema
 *
 * All shared business values come from src/config/site.ts, so every page states the same name, URL, phone,
 * address, coordinates, hours, images, profiles and scheduler. Optional values left empty in site.ts are omitted
 * entirely (prune() removes empty strings, empty arrays, empty objects, null and undefined) — nothing is invented.
 */
import { site, primaryOffice, isMultiOffice, type Office } from '../config/site';
import { industry } from '../config/industry';
import { officeHref } from './urls';

type Json = string | number | boolean | null | undefined | Json[] | { [k: string]: Json };
type Node = { [k: string]: Json };

const CONTEXT = 'https://schema.org';

/** Homepage canonical URL (SITE_URL), e.g. https://www.example.com/ — the base for every stable @id. */
export function siteUrl(origin: URL | string): string {
  return new URL('/', origin).href;
}
export const orgId = (origin: URL | string) => `${siteUrl(origin)}#org`;
/** The primary office's business node (site.offices[0]). */
export const businessId = (origin: URL | string) => `${siteUrl(origin)}#localbusiness`;
/** Business node @id for any office: the primary office keeps #localbusiness, others get #localbusiness-<slug>. */
export function officeBusinessId(origin: URL | string, office: Office): string {
  return office.slug === primaryOffice.slug ? businessId(origin) : `${businessId(origin)}-${office.slug}`;
}

/** Absolute URL for a root-relative or absolute path; undefined when empty. */
function abs(path: string | undefined, origin: URL | string): string | undefined {
  return path ? new URL(path, origin).href : undefined;
}

/** Recursively drop undefined, null, '', NaN, empty arrays and empty objects so no empty property is rendered. */
export function prune<T extends Json>(value: T): T | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === 'string') return (value.trim() === '' ? undefined : value) as T;
  if (typeof value === 'number') return (Number.isFinite(value) ? value : undefined) as T | undefined;
  if (Array.isArray(value)) {
    const out = value.map((v) => prune(v)).filter((v) => v !== undefined);
    return (out.length ? out : undefined) as T | undefined;
  }
  if (typeof value === 'object') {
    const out: Node = {};
    for (const [k, v] of Object.entries(value)) {
      const p = prune(v as Json);
      if (p !== undefined) out[k] = p;
    }
    // An object holding only its @type (e.g. an address with every field empty) carries no information.
    const keys = Object.keys(out).filter((k) => k !== '@type');
    return (keys.length ? out : undefined) as T | undefined;
  }
  return value;
}

/* ----- Validation: fail the build rather than publish malformed values ----- */
function check(ok: boolean, message: string) {
  if (!ok) throw new Error(`[schema] ${message} — fix src/config/site.ts`);
}
const E164 = /^\+[1-9]\d{6,14}$/;
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;

/* ----- Shared business pieces (identical on the homepage and every service page) ----- */
/** Company profiles + the GBP URL of the given offices (all offices by default — the Organization's list). */
export function sameAsUrls(offices: Office[] = site.offices): string[] {
  const urls = [...site.schema.sameAs, ...offices.map((o) => o.gbpUrl)].filter((u) => u && u.trim());
  for (const u of urls) check(/^https:\/\//.test(u), `sameAs URL must be absolute HTTPS: "${u}"`);
  return [...new Set(urls)];
}

function scheduleAction(origin: URL | string): Node | undefined {
  const url = abs(site.schema.schedulerUrl, origin);
  return url ? { '@type': 'ScheduleAction', target: { '@type': 'EntryPoint', urlTemplate: url } } : undefined;
}

function postalAddress(office: Office): Node {
  check(/^[A-Z]{2}$/.test(office.country), `office "${office.slug}" country must be a two-letter code such as US`);
  return {
    '@type': 'PostalAddress',
    streetAddress: office.street,
    addressLocality: office.city,
    addressRegion: office.region,
    postalCode: office.zip,
    addressCountry: office.country,
  };
}

function geo(office: Office): Node | undefined {
  if (typeof office.lat !== 'number' || typeof office.lng !== 'number') return undefined;
  return { '@type': 'GeoCoordinates', latitude: office.lat, longitude: office.lng };
}

/** One OpeningHoursSpecification per hours grouping in site.hours; closed days are skipped. */
function openingHours(): Node[] {
  return site.hours
    .filter((h) => h.days.length)
    .map((h) => {
      check(HHMM.test(h.opens) && HHMM.test(h.closes), `hours "${h.label}" must use 24-hour HH:MM (got ${h.opens}–${h.closes})`);
      return { '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes };
    });
}

function telephone(): string {
  check(E164.test(site.phone.e164), `phone.e164 must be E.164, e.g. +14075550142 (got "${site.phone.e164}")`);
  return site.phone.e164;
}

function wrap(nodes: (Node | undefined)[]) {
  const graph = nodes.map((n) => (n ? prune(n) : undefined)).filter((n): n is Node => !!n);
  return { '@context': CONTEXT, '@graph': graph };
}

/* ----- Homepage ----- */
export interface HomeGraphInput {
  /** Every office, each with the cities it serves ("Orlando, FL") — one business node per office. */
  offices: { office: Office; areaServed: string[] }[];
  /** Services the business offers (all of them, page or not) — used for knowsAbout. */
  servicesOffered: string[];
  /** Services that have their own page — one Offer each. */
  servicePages: { name: string; url: string }[];
}

export function homeGraph(origin: URL | string, input: HomeGraphInput) {
  check(input.offices.length > 0, 'at least one office is required');
  const organization: Node = {
    '@type': 'Organization',
    '@id': orgId(origin),
    name: site.name,
    url: siteUrl(origin),
    logo: abs(site.logoImage, origin),
    sameAs: sameAsUrls(input.offices.map((o) => o.office)),
  };
  const businesses: Node[] = input.offices.map(({ office, areaServed }) => ({
    '@type': industry.schemaType,
    '@id': officeBusinessId(origin, office),
    name: site.name,
    url: officeUrl(origin, office),
    image: abs(site.schema.image, origin),
    telephone: telephone(),
    founder: site.schema.founder ? { '@type': 'Person', name: site.schema.founder } : undefined,
    potentialAction: scheduleAction(origin),
    parentOrganization: { '@id': orgId(origin) },
    address: postalAddress(office),
    geo: geo(office),
    openingHoursSpecification: openingHours(),
    areaServed: [...new Set(areaServed)].map((name) => ({ '@type': 'City', name })),
    // Single office: identical to the Organization's sameAs. Several offices: company profiles + this office's GBP.
    sameAs: sameAsUrls([office]),
    hasMap: office.gbpUrl || undefined,
    knowsAbout: input.servicesOffered,
    makesOffer: input.servicePages.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, url: s.url },
    })),
  }));
  return wrap([organization, ...businesses]);
}

/* ----- Individual service page ----- */
export interface ServicePageInput {
  name: string;
  serviceType: string;
  description: string;
  /** The page's canonical URL — also the base of the Service @id. */
  url: string;
  /** Administrative areas this service covers (one AdministrativeArea each, never a comma-joined name). */
  areaServed: string[];
}

/**
 * An office's own URL: its location page when there are 2+ offices; the homepage for single-office clients
 * (whose location page is the Contact page). Same value on the homepage and every service page.
 */
function officeUrl(origin: URL | string, office: Office): string {
  return isMultiOffice ? new URL(officeHref(office), origin).href : siteUrl(origin);
}

/**
 * One office node for a service page: same @id, @type (industry.schemaType) and url as on the homepage.
 */
function serviceOfficeNode(origin: URL | string, office: Office): Node {
  return {
    '@type': industry.schemaType,
    '@id': officeBusinessId(origin, office),
    name: site.name,
    url: officeUrl(origin, office),
    telephone: telephone(),
    image: abs(site.schema.image, origin),
    potentialAction: scheduleAction(origin),
    parentOrganization: { '@id': orgId(origin) },
    address: postalAddress(office),
    geo: geo(office),
    openingHoursSpecification: openingHours(),
    sameAs: sameAsUrls([office]),
    hasMap: office.gbpUrl || undefined,
  };
}

/** Every office as its own node, plus the page's Service node whose provider references all of them. */
export function servicePageGraph(origin: URL | string, input: ServicePageInput, offices: Office[] = site.offices) {
  check(input.url.startsWith(siteUrl(origin)), `service URL "${input.url}" must be on ${siteUrl(origin)}`);
  check(offices.length > 0, 'at least one office is required');
  const officeNodes = offices.map((office) => serviceOfficeNode(origin, office));
  const service: Node = {
    '@type': 'Service',
    '@id': `${input.url}#service`,
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: input.url,
    provider: officeNodes.map((n) => ({ '@id': n['@id'] as string })),
    areaServed: [...new Set(input.areaServed)].map((name) => ({ '@type': 'AdministrativeArea', name })),
  };
  return wrap([...officeNodes, service]);
}

/* ----- Blog (no business details repeated; references by @id) ----- */
/** BlogPosting — category in articleSection; no dates (docs/SEO-STRATEGY.md §10). */
export function blogPostingNode(
  origin: URL | string,
  opts: { title: string; description: string; url: string; image: string; author: string; category: string; serviceId?: string },
) {
  return prune({
    '@context': CONTEXT,
    '@type': 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    articleSection: opts.category,
    about: opts.serviceId ? { '@id': opts.serviceId } : undefined,
    image: opts.image,
    author: { '@type': 'Person', name: opts.author },
    publisher: { '@id': orgId(origin) },
    mainEntityOfPage: opts.url,
  }) as Node;
}

export function blogNode(origin: URL | string, opts: { name: string; url: string }) {
  return prune({ '@context': CONTEXT, '@type': 'Blog', name: opts.name, url: opts.url, publisher: { '@id': orgId(origin) } }) as Node;
}
