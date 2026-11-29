import { getCollection } from 'astro:content';
import { serviceHref, postHref } from './urls';

const TOKEN = /\{\{(service|post):([a-z0-9-]+)\|([^}]+)\}\}/g;

/**
 * Resolve inline link tokens in copy:
 *   {{service:ac-repair|AC repair service}} → <a href="/services/ac-repair/">AC repair service</a>
 *   {{post:ac-blowing-warm-air|why an AC blows warm air}} → <a href="/blog/ac-blowing-warm-air/">…</a>
 * Unknown slugs throw so broken links fail the build instead of shipping.
 */
export async function resolveLinks(text: string): Promise<string> {
  if (!text.includes('{{')) return text;
  const services = await getCollection('services');
  const posts = await getCollection('blog');
  return text.replace(TOKEN, (_m, kind: string, slug: string, anchor: string) => {
    if (kind === 'service') {
      const s = services.find((e) => e.id === slug);
      if (!s) throw new Error(`Link token references unknown service "${slug}"`);
      return `<a href="${serviceHref(s)}">${anchor}</a>`;
    }
    const p = posts.find((e) => e.id === slug);
    if (!p) throw new Error(`Link token references unknown post "${slug}"`);
    return `<a href="${postHref(p)}">${anchor}</a>`;
  });
}

/** Highlight [[local business]] names in directions (named, never linked). */
export function highlightBusinesses(step: string): string {
  return step.replace(/\[\[([^\]]+)\]\]/g, '<span class="biz-ph">[$1]</span>');
}
