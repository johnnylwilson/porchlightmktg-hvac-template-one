import { getCollection, type CollectionEntry } from 'astro:content';
import { site, type Office } from '../config/site';

export async function getServices(): Promise<CollectionEntry<'services'>[]> {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}

/**
 * Service-area cities. An office city is NEVER a service area (docs/SEO-STRATEGY.md §11): it already has the
 * Contact/location page, so a service-area page for it would compete with that page. The build fails if one is.
 */
export async function getAreas(): Promise<CollectionEntry<'areas'>[]> {
  const areas = (await getCollection('areas')).sort((a, b) => a.data.order - b.data.order);
  const key = (city: string, region: string) => `${city.trim().toLowerCase()}|${region.trim().toLowerCase()}`;
  const officeCities = new Set(site.offices.map((o) => key(o.city, o.region)));
  const clash = areas.filter((a) => officeCities.has(key(a.data.city, a.data.region)));
  if (clash.length) {
    throw new Error(
      `Office cities can't be service areas. Remove ${clash.map((a) => `src/content/areas/${a.id}.md (${a.data.city}, ${a.data.region})`).join(', ')} — the office's Contact/location page covers that city.`,
    );
  }
  return areas;
}

/** Published posts, featured first, then by `order`. */
export async function getPosts(): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || a.data.order - b.data.order);
}

export async function getPostsForService(serviceId: string, limit = 3): Promise<CollectionEntry<'blog'>[]> {
  return (await getPosts()).filter((p) => p.data.category.id === serviceId).slice(0, limit);
}

/** The sitewide review set (the client's real GBP reviews). Every page shows the same reviews. */
export async function getTestimonials(limit = 3): Promise<CollectionEntry<'testimonials'>[]> {
  return (await getCollection('testimonials')).slice(0, limit);
}

export function getOffice(slug: string): Office {
  const office = site.offices.find((o) => o.slug === slug);
  if (!office) throw new Error(`Unknown office slug "${slug}" — check src/config/site.ts`);
  return office;
}
