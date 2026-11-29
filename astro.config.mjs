// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production origin for canonicals, Open Graph URLs and the sitemap.
// Set SITE_URL per client (e.g. in the hosting provider's env vars). The default is a placeholder.
const SITE_URL = process.env.SITE_URL || 'https://www.example.com';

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
