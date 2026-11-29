import { getCollection, type CollectionEntry } from 'astro:content';
import { site, type Office } from '../config/site';

export async function getServices(): Promise<CollectionEntry<'services'>[]> {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}

export async function getAreas(): Promise<CollectionEntry<'areas'>[]> {
  return (await getCollection('areas')).sort((a, b) => a.data.order - b.data.order);
}

/** Published posts, featured first, then by `order`. */
export async function getPosts(): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || a.data.order - b.data.order);
}

export async function getPostsForService(serviceId: string, limit = 3): Promise<CollectionEntry<'blog'>[]> {
  return (await getPosts()).filter((p) => p.data.category.id === serviceId).slice(0, limit);
}

/** Reviews for ONE page. A review never appears on more than one page (docs/SEO-STRATEGY.md §16). */
/**
 * Reviews for one page: those pinned to `placement` first, then unpinned reviews (no `placement`) to fill the
 * remaining slots. Reviews are the one allowed exception to the no-duplicate-content rule, because many clients
 * only have a handful, so the unpinned pool may repeat on every page.
 */
export async function getTestimonials(placement: string, limit = 3): Promise<CollectionEntry<'testimonials'>[]> {
  const all = await getCollection('testimonials');
  const pinned = all.filter((t) => t.data.placement === placement);
  const pool = all.filter((t) => !t.data.placement);
  return [...pinned, ...pool].slice(0, limit);
}

export function getOffice(slug: string): Office {
  const office = site.offices.find((o) => o.slug === slug);
  if (!office) throw new Error(`Unknown office slug "${slug}" — check src/config/site.ts`);
  return office;
}
