# New-industry checklist

How to turn Template 1 into a site for a different home-services industry (plumbing, roofing, electrical, pest
control…). Work through the steps in order; each step names the exact files to change. Shared components, layouts and
page templates should **not** need editing. If you find industry wording in `src/components/`, `src/layouts/` or
`src/pages/`, move it into `src/config/industry.ts` instead of editing it in place.

The demo you're replacing has **3 service pages** (one blog post each), **2 service-area pages** and **2 offices**.

Rules that apply throughout (details in [SEO-STRATEGY.md](SEO-STRATEGY.md)):

- Every sentence is unique to its page (§16). Never copy a page and swap the keyword or city.
- No unsupported claims: warranties, financing, prices, licensing, guarantees, brands, years in business,
  response times or "24/7" unless the client has confirmed them.
- Every photo is viewed full-size before it's used; no logos, brand names or unprofessional work (IMAGE-SOURCES.md).

---

## 1. Industry settings — `src/config/industry.ts`

| Setting | What it controls | Example (plumbing) |
|---|---|---|
| `category` | Home H1 ("{category} Company in {City}"), titles, fallback titles | `Plumbing` |
| `categoryLong` | Prose mentions | `plumbing` |
| `areaH1Label` | Service-area H1: "{areaH1Label} in {City}, {ST}" | `Plumbing Services` |
| `formMessagePlaceholder` | Message box in every schedule form | `What's going on with your plumbing?` |
| `schemaType` | schema.org business type, used on Home and service pages | `Plumber` (others: `RoofingContractor`, `Electrician`, `HomeAndConstructionBusiness`) |
| `serviceSchemaType` | Generic Service type text | `Plumbing service` |
| `blogTitle` / `blogLead` | Blog index H1 (must contain "Blog") and intro | `Plumbing Blog for Central Florida Homeowners` |
| `trust` | Homepage trust strip (4 items) | rewrite for the industry |
| `home` | Hero lead and image, problem section, why-us, process, service-area intro, FAQs (with `{{service:slug\|text}}` links), final CTA | rewrite all |
| `about` | About hero, approach, credentials, how-we-work, local roots, CTA | rewrite all |
| `contact` | Contact lead, form heading, "what happens next", directions intro | rewrite |
| `blogCta` | Blog index CTA | rewrite |

Region wording ("Central Florida", humidity, storms) also lives here and in the content files. Change it if the client
is elsewhere.

**Icons:** `src/lib/icons.ts` holds the line icons used by trust strips and "what's included" lists. Add
industry-specific icons there (as inline SVG strings) and reference them by name in content.

## 2. Services — `src/content/services/*.md`

1. Delete the three HVAC files (`ac-repair.md`, `ac-installation.md`, `ac-maintenance.md`).
2. Create three new files. The file name is the URL (`/services/<file-name>/`), so use the keyword, e.g.
   `drain-cleaning.md`.
3. Use `ac-repair.md` as the **field reference only** — every field is required when `page: true`, and the build fails
   with a clear message if one is missing. Write every value fresh.
4. Per file, check: `name`, `order`, `navDescription`, `blockDescription`, `blockImage`, `focusKeyword`, `seoTitle`,
   `metaDescription`, `schemaServiceType`, `heroLead`, `heroImage` (may reuse the block photo), `ctaLabel`, `trust`,
   `process`, `signs` (+ `urgent`), `included`, `comparison`, `pricing`, `why`, `local` (+ its own photo), `faq`, `cta`,
   `blogHeading`.
5. Link related services with `{{service:<slug>|anchor text}}` in FAQs and the urgent note. Unknown slugs fail the
   build.
6. Update `home.estimateHelper.service` in `industry.ts` to a new service slug.

## 3. Blog — `src/content/blog/*.md`

1. Delete the three HVAC posts.
2. Write one post per service: `category:` = the service slug, a featured image, **at least one in-content image**
   (the build fails without one), a post-specific `cta`, and a plain Markdown link to its service page.
3. Set `featured: true` on exactly one post.

## 4. Service-area pages — `src/content/areas/*.md`

1. Delete or rewrite `winter-park.md` and `oviedo.md`.
2. Per city: `city`, `region`, `order`, `page: true`, `office:` (slug of the **nearest** office), `lat`/`lng`
   (for the dispatch map), `seoTitle`, `metaDescription`, `heroLead` (must say which office dispatches), `formHeading`,
   `overview`, `servicesHeading`, one `serviceBlurbs` entry **per service slug**, `needs` (+ photo), `why`, `process`,
   `cta`, `directions`.
3. Never name an office city as a service area (the build fails). Never imply an office or address in the area.
4. Use `{city}` for the dispatching office's city; it's filled per area.

## 5. Client details — `src/config/site.ts` and `src/config/branding.ts`

- `site.ts`: name, legal name, tagline, phone (display + E.164), email, license, GBP rating/count, hours (24-hour
  `HH:MM`), `schema` extras (only verified values), and each office: slug, city, region, street, zip, country,
  `lat`/`lng`, `mapEmbedUrl`, `gbpUrl`, `intro`, two `directions` routes naming local non-chain businesses (named, not
  linked).
- `branding.ts`: fonts, colors, theme color. The logo is `logoMark` (text) or `logoImage` (file) in `site.ts`.
- With one office, delete the second office; Contact becomes the location page automatically.

## 6. Reviews and legal

- `src/data/testimonials.json`: the client's real Google reviews (one set, shown sitewide).
- `src/content/legal/*.md`: privacy policy and terms, reviewed by a professional.

## 7. Images — `tools/image-manifest.json`

1. Remove the HVAC entries and their placeholder files in `public/images/`.
2. For every new image slot referenced in content, add an entry: `slot`, `width`, `height`, `source`
   (`pexels` | `unsplash` | `pixabay`), `id`, `url`, `cdn` (Unsplash only), `photographer`, `alt`, `usedOn`.
3. Copy an existing placeholder file to `public/images/<slot>` so the build knows to download it.
4. View every photo full-size first. No duplicates: the same photo ID never appears twice.
5. Regenerate the table in `docs/IMAGE-SOURCES.md`.

## 8. Verify

1. Push and let Vercel build. Fix anything the build reports (missing fields, unknown link slugs, missing in-content
   images, office/area conflicts, malformed schema values).
2. After a local build, run `npm run check:duplicates` (7-word duplicate copy and unfilled `{city}`-style tokens).
3. On the live preview, check every page for: broken internal links or images, images over 100 KB, missing alt text,
   `og:image` and canonical on the live domain, and one JSON-LD graph on Home and each service page.
4. Look at Home, one service page, one area page, a location page, Contact and a blog post on desktop and mobile.
5. Work through [QA-CHECKLIST.md](QA-CHECKLIST.md).
