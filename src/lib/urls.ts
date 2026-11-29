import type { CollectionEntry } from 'astro:content';
import { isMultiOffice, type Office } from '../config/site';

/** Contact form URL, optionally with a service preselected. */
export function contactHref(service?: string): string {
  return `/contact/${service ? `?service=${encodeURIComponent(service)}` : ''}#request-form`;
}

/** Service page, or the preselected contact form when the service has no page (yet). */
export function serviceHref(entry: CollectionEntry<'services'>): string {
  return entry.data.page ? `/services/${entry.id}/` : contactHref(entry.id);
}

/** Service-area page, or null when the city has no page. */
export function areaHref(entry: CollectionEntry<'areas'>): string | null {
  return entry.data.page ? `/service-areas/${entry.id}/` : null;
}

/** An office's location page. Single-office clients: the Contact page IS the location page. */
export function officeHref(office: Office): string {
  return isMultiOffice ? `/locations/${office.slug}/` : '/contact/';
}

export function postHref(entry: CollectionEntry<'blog'>): string {
  return `/blog/${entry.id}/`;
}

export function telHref(e164: string): string {
  return `tel:${e164}`;
}
