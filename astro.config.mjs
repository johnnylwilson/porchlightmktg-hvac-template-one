// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production origin for canonicals, Open Graph URLs, schema IDs and the sitemap.
// Set SITE_URL per client. If it isn't set on Vercel, the project's production domain is used (Vercel exposes it
// as VERCEL_PROJECT_PRODUCTION_URL), so previews never point at a placeholder domain. Locally it falls back to
// a placeholder.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const SITE_URL = process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : 'https://www.example.com');

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
