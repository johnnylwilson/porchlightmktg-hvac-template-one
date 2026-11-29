# Porchlight Template One — HVAC (master template)

The Astro master template for Porchlight Marketing's local-service sites. Demo industry: **HVAC**. Demo client:
**Kestrel Air**, a fictional company with placeholder data throughout.

This repo is the **master template**. Client sites are created *from* it later (see [Creating a client site](#creating-a-client-site)).
Don't put real client data in this repo.

> ⚠️ **Build status:** this template was converted from the static prototype in an environment that couldn't reach
> the npm registry, so `npm install` / `npm run build` have **not been run yet**. The code passed static checks
> (all `.astro` templates parse, TypeScript type-checks, content validates against the schemas, every import and
> image path resolves). Run the steps under [Local development](#local-development) and the
> [QA checklist](docs/QA-CHECKLIST.md) before using it for a client.

## Local development

Requires Node 18.20.8+ (Node 22 recommended; see `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321 with live reload
npm run build     # static site → dist/
npm run preview   # serve dist/ at http://localhost:4321
npm run images    # download the Pexels photos in tools/image-manifest.json into public/images/
```

> **Images:** `npm run build` first runs `tools/fetch-images.mjs --build`, which downloads the Pexels, Unsplash and Pixabay photos in
> `tools/image-manifest.json` over any file that is still a placeholder (on Vercel too). It never fails the build:
> if a download fails, the placeholder stays and the build log explains why. Each photo is compressed to under 100 KB. For reliable downloads, add the free
> `PEXELS_API_KEY`, `UNSPLASH_ACCESS_KEY` and `PIXABAY_API_KEY` env vars. Once you're happy with the photos, commit `public/images/` (and optionally set
> `SKIP_IMAGE_FETCH=1`).

> **Duplicate content:** after `npm run build`, run `npm run check:duplicates` to list any 7-word passage of page
> copy that appears on more than one page. It's a manual check, not part of the build. See `docs/SEO-STRATEGY.md` §16.

Copy `.env.example` to `.env` to change the preview switches locally.

## What lives where

The layout never contains client or industry copy. Each kind of content has one home:

| Content | File(s) | Changes per… |
|---|---|---|
| Company name, phone, email, license, hours, GBP rating, **offices** (address, map embed, directions) | `src/config/site.ts` | client |
| Colors, fonts, theme color | `src/config/branding.ts` | client |
| Industry copy: H1 category, home/about/contact copy, trust strip, process, home FAQs, schema type | `src/config/industry.ts` | industry |
| **Services** (one file each; `page: true` publishes `/services/<slug>/`) | `src/content/services/*.md` | industry (+ client selects) |
| **Service-area cities** (no office; `page: true` publishes `/service-areas/<slug>/`) | `src/content/areas/*.md` | client |
| Blog posts (exactly one category = a service slug) | `src/content/blog/*.md` | client |
| Testimonials | `src/data/testimonials.json` | client (from GBP) |
| Legal pages | `src/content/legal/*.md` | client (professional review) |
| Images | `public/images/` | client |
| Production domain, noindex, placeholders | env vars (`.env.example`) | environment |

Layout: shared components in `src/components/`, one base layout in `src/layouts/BaseLayout.astro`, routes in `src/pages/`.
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). **New industry?** Follow [docs/NEW-INDUSTRY-CHECKLIST.md](docs/NEW-INDUSTRY-CHECKLIST.md).

## Routes

| Route | Source | Generated when |
|---|---|---|
| `/` | `pages/index.astro` | always |
| `/about/`, `/contact/`, `/privacy-policy/`, `/terms-of-service/` | `pages/` | always |
| `/services/<slug>/` | `pages/services/[slug].astro` | service has `page: true` |
| `/service-areas/<slug>/` | `pages/service-areas/[slug].astro` | area has `page: true` |
| `/locations/<slug>/` | `pages/locations/[slug].astro` | **only with 2+ offices** (one office → Contact is the location page) |
| `/blog/`, `/blog/page/<n>/`, `/blog/<slug>/` | `pages/blog/` | posts exist (pagination past 12) |
| `/404.html`, `/robots.txt`, `/sitemap-index.xml` | `pages/404.astro`, `pages/robots.txt.ts`, `@astrojs/sitemap` | always |

There is intentionally **no** `/services/` or `/service-areas/` index page (avoids keyword cannibalization).

## SEO rules

All page rules (H1 formulas, nav, footer, CTAs, GBP sections, blog categories, directions, no dates on posts…)
are in **[docs/SEO-STRATEGY.md](docs/SEO-STRATEGY.md)**, and the components enforce them. Read it before changing layouts.

## Preview vs production switches

| Env var | Template / preview | Launched client site |
|---|---|---|
| `SITE_URL` | Vercel production domain (or `https://www.example.com` locally) | client's domain |
| `PUBLIC_NOINDEX` | `true`: every page gets `noindex, nofollow`; robots.txt disallows all | **`false`** |
| `PUBLIC_SHOW_PLACEHOLDERS` | `true`: demo tags and placeholder blog cards | **`false`** |

## Creating a client site

1. Create the client repo from this one (GitHub "Use this template", or clone and push to a new repo).
2. `src/config/site.ts`: company, phone, license, hours, GBP rating, offices (address, `mapEmbedUrl`, directions
   naming 1–2 local non-chain businesses per route).
3. `src/config/branding.ts`: colors and fonts. Replace the text logo or set `logoImage`.
4. `src/content/services/`: set `page: true` for each service the client wants to rank for, and write **unique**
   page content for it (copy the field structure from `ac-repair.md`). Delete services they don't offer.
5. `src/content/areas/`: one file per target city without an office. Unique local copy per city, never copy-paste.
6. `src/data/testimonials.json`: real GBP reviews (`isDemo: false`).
7. Images: run `npm run images` to pull the stock photos in the ledger, or swap in the client's own photos
   (see [docs/IMAGE-SOURCES.md](docs/IMAGE-SOURCES.md), `tools/image-manifest.json`, `tools/optimize-images.py`).
8. Legal pages: replace with professionally reviewed copy.
9. Wire the forms to a real endpoint (see `src/scripts/main.js` and the form components).
10. In hosting: `SITE_URL`, `PUBLIC_NOINDEX=false`, `PUBLIC_SHOW_PLACEHOLDERS=false`. Then run the QA checklist.

For another **industry**, rewrite `src/config/industry.ts` and the files in `src/content/services/`. The layout doesn't change.
