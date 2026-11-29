# Architecture

Static Astro site (no framework islands). The demo client has **two offices** (Orlando, Sanford), **three services**
(all with pages, one blog post each) and **two service-area cities** (one per office, both with pages). To apply the
template to another industry, follow [NEW-INDUSTRY-CHECKLIST.md](NEW-INDUSTRY-CHECKLIST.md).

```
src/
  config/        site.ts (client) · branding.ts (brand) · industry.ts (industry copy)
  content/       services/ · areas/ · blog/ · legal/   (content collections, schemas in content.config.ts)
  data/          testimonials.json · placeholder-posts.json (demo only)
  components/    shared UI (below)
  layouts/       BaseLayout.astro
  lib/           urls · content queries · schema.org builders · link tokens · H1 formulas · text fill · icons
  pages/         routes
  scripts/       main.js (nav, dropdowns, accordion, demo form validation)
  styles/        global.css (design tokens as CSS custom properties; branding.ts overrides them)
public/images/   images, map SVG, OG image
```

## Components

| Component | Used on | Rule it enforces (docs/SEO-STRATEGY.md) |
|---|---|---|
| `BaseHead` | all | unique title/description, canonical, OG, `article:section`, JSON-LD, noindex from env |
| `Header` | all | nav order; hover dropdowns; Contact dropdown only with 2+ offices; no phone text |
| `Footer` | all | minimal footer; office address → location page (Contact for one office) |
| `CtaPair` | many | every CTA = schedule + call |
| `RatingWidget`, `TrustStrip` | heroes | GBP/intake data only |
| `ServiceBlocks` | home, areas | one image block per service |
| `FormProcessSection` + `ScheduleForm` | service pages | sticky form left, process steps right |
| `ScheduleForm` | area hero | single submit, optional message, no call button |
| `ContactForm` | contact hero | lean form; balanced with left column |
| `EditorialList`, `Steps` | many | — |
| `ReviewsSection` | many | GBP reviews + summary |
| `FaqAccordion` | home, services | answers can link to other services via tokens |
| `CtaBand` | most | final CTA |
| `GbpSection` | home, about, services, areas, contact, locations | heading + link rules per page type |
| `Directions` | areas, contact, locations | named local businesses, not linked |
| `PostCards`, `BlogListing` | blog, services | category + title + read more only; strip ≤3 |
| `ServiceAreaList`, `HoursTable`, `Icon`, `Logo` | various | — |

## Content model

- **Service** (`src/content/services/*.md`): name, order, `page`, nav/block copy, block image; and when `page: true`,
  focus keyword, SEO title/description, hero, `process`, `signs`, `included`, `comparison`, `pricing`, `why`,
  `reviewsHeading`, `local`, `faq`, `cta`, `blogHeading`.
- **Area** (`src/content/areas/*.md`): city, office (nearest office slug), `page`; and when published, unique `h1`,
  hero, `overview`, `needs`, `why`, `process`, `cta`, `directions`. No address/geo fields exist by design.
- **Post** (`src/content/blog/*.md`): title, description, **category = one service slug** (validated),
  author, hero image, featured, draft. No date field.
- **Testimonial** (`src/data/testimonials.json`): text, name, city, service, rating, isDemo.

Copy tokens: `{city}`, `{region}`, `{company}`, `{phone}` are filled from `site.ts`, and
`{{service:slug|anchor}}` / `{{post:slug|anchor}}` become internal links. An unknown slug fails the build.

## Build-time guards

- A service or area with `page: true` but missing content fields throws during the build.
- An unknown link token, office slug or blog category throws.
- `PUBLIC_NOINDEX` controls robots meta + robots.txt. It's never hard-coded.

## Ideas for later

- Self-host fonts (Fontsource) and move images to `astro:assets` for responsive `srcset`.
- Lint: warn on copy similarity between service-area pages; require exactly one contextual service link per post.
