import type { APIRoute } from 'astro';
import { site } from '../config/site';

/** Preview environments (PUBLIC_NOINDEX=true) block all crawling. Production allows crawling + sitemap. */
export const GET: APIRoute = ({ site: origin }) => {
  const sitemap = new URL('/sitemap-index.xml', origin).href;
  const body = site.noindex
    ? `# Template preview — crawling disabled (PUBLIC_NOINDEX=true)\nUser-agent: *\nDisallow: /\n`
    : `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
