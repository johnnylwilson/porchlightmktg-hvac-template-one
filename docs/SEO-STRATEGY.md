# SEO & Content Strategy — Local-Service Template

> Implemented in the Astro template: each rule below is enforced by a component in `src/components/` (see docs/ARCHITECTURE.md). Where this doc mentions prototype files (`template-reference/…`, `.html` pages), the Astro equivalent is the route of the same name.

This is the rulebook every page in the template follows. It comes from the prototype review (Loom walkthrough)
and **replaces** the conflicting parts of the original brief's "SEO contract" (visible breadcrumbs, blanket
service-area pages, a separate location page for single-office clients).

Decisions confirmed after the first revision are marked **[Confirmed]**.

---

## 1. Content sourcing: templated by default

Many clients won't have an existing website. For them, the site may only use information we collect on the
intake form or can pull from their Google Business Profile (GBP).

**Allowed without an existing site:** business name, logo, phone, email, office address(es), hours, services offered,
service-area cities, license number, GBP star rating and review count, GBP reviews, GBP map.

**Not allowed unless the client supplies it:** years in business, founding story specifics, staff counts, fleet size,
"same-day" or response-time promises, first-visit fix rates, awards, certifications, warranty terms, pricing policies.

- Replace client-specific claims with **templated copy** that's true for any competent company in the industry
  (for example "Written estimates before work begins" rather than "15+ years in Central Florida").
- Where a client-specific value is unavoidable (license #, rating), it must come from a named intake or GBP field.
- **[Confirmed]** Use judgement on what an intake form would reasonably collect. Working list of intake fields:
  business name, logo, phone, email, office address(es), hours, services, service-area cities, license number,
  optional team photos and story. GBP supplies the rating, review count, reviews and map.

## 2. Site architecture & cannibalization

| Page type | Exists when… | Never… |
|---|---|---|
| Home | Always | — |
| Service page (`/services/<service>/`) | One per service the client wants to rank for | No blanket "all services" page |
| Service-area page (`/service-areas/<city>/`) | One per city with **no** office | No blanket "service areas" page. Never called a "location" |
| Location page (`/locations/<city>/`) | One per office, **only when the client has 2+ offices** | — |
| Contact (`/contact/`) | Always. **With one office, it is that office's location page** | Doesn't link to a separate location page for a single-office client |
| About, Blog index, Blog posts, Privacy, Terms | Always | — |

- Pages must not compete for the same keyword. A service page never contains a section about another service
  (no "Related services" blocks). Cross-linking between services happens through FAQ answers (§8).
- **No duplicate content.** Never copy and paste copy between pages, especially between service-area pages.
  Each one needs its own local context.

## 3. H1 formulas

| Page | H1 formula | Demo example |
|---|---|---|
| Home, 1 office city | `{Primary service category} Company in {City}, {ST}` | HVAC Company in Orlando, FL |
| Home, 2 office cities | `{Category} Company in {City A} & {City B}` (no state) | — |
| Home, 3+ office cities | `{Category} Company` (no cities) | — |
| Service page | `{Service} in {City}, {ST}` | AC Repair in Orlando, FL |
| Service-area page | `{industry.areaH1Label} in {City}, {ST}` (generated; not per-page copy) | AC Services in Winter Park, FL |
| Location page | `{Category} Office in {City}, {ST}` | — |
| Blog index | Must contain the word "Blog" | HVAC Blog for Central Florida Homeowners |

- **Service-area pages:** the service blocks are titled `{Service} in {City}` (e.g. "AC Repair in Winter Park").
- **[Confirmed]** "Cities" in the home-page rule means **office (GBP) cities**, not service-area cities.
- Don't repeat the H1's meaning in an eyebrow or banner label (no "Orlando heating & cooling" above
  "HVAC Company in Orlando, FL"). A service-area page may say which office it's dispatched from.
- Small labels above section headings are fine when they add context. Remove any that just restate the heading
  or serve no purpose. Examples removed: "When the house won't cool down" (homepage problem section) and
  "Find us" (GBP sections).
- No visible breadcrumbs in any banner, and **[Confirmed]** no `BreadcrumbList` schema.

## 4. Keywords in copy

- Each service page has **one focus keyword** (for example "AC repair"). Use it naturally in the H1, the intro,
  2–4 more times in body copy, one FAQ question, and the GBP-section heading. Don't stuff it.
- Weave in **secondary keywords** chosen per company and service. Example set for AC repair: air conditioner repair,
  AC not cooling, HVAC repair, AC service, emergency AC repair, air conditioning repair.
- Blog posts link back to their service page using a natural **variation** of the focus keyword as the anchor text,
  in the last couple of paragraphs. Never use "read more" or "learn more" as the anchor.

## 5. Navigation (sticky, every page)

`Home` · `Services ▾` · `About` · `Areas ▾` · `Blog` · `Contact (▾ if 2+ offices)` · **[Schedule Service]** button

- Dropdowns open on **hover** (desktop) and also on click, focus and keyboard (accessibility).
- The Services dropdown lists each service page. There's no "View all services" link.
- The Areas dropdown lists each service-area page. There's no blanket areas page.
- With 2+ offices, the Contact dropdown lists each location page.
- The header shows no phone text, only the Schedule Service button. **[Confirmed]** On mobile, the sticky bottom
  bar keeps a tap-to-call button.

## 6. Footer (minimal)

Logo (links home) · short company summary · linked phone · hours · office address(es), each linked to its location
page (single office → Contact page) · bottom row: © copyright, all rights reserved, Privacy Policy, Terms of Service.

No service, company, area or legal link columns. The sticky nav covers those.

## 7. Calls to action

- One CTA set every **2–3 sections**, wherever it fits the flow.
- **Every CTA offers both options:** a schedule/contact button **and** a call button. Exceptions:
  - The header's lone Schedule button.
  - **Forms** have a single submit button, never a call button inside them.
  - **Contact page hero:** the form is already on the page, so the hero has only the **call button (green/accent)**.
- Service and service-area pages have a **simple schedule form in the top third**, placed one of two ways:
  1. **In the hero**, beside the H1 (used on the demo service-area page).
  2. **As a form + process section** directly after the trust strip: the form sits in the left column and **stays
     pinned (sticky)** while the visitor scrolls the numbered process steps in the right column. The steps are an
     H3 + short paragraph each, with no images (used on the demo AC Repair page). On mobile the form stacks first.
     When this variant is used, it replaces the separate process section, so the process isn't repeated.
- **Schedule form fields:** name, phone, ZIP, service (preselected on service pages) and an optional **message box**.
  The full Contact-page form adds email and consent.

## 8. FAQs

- Use FAQ answers to link to **other service pages** with descriptive anchor text. Link to the relevant few,
  not every service.
- No FAQ section on service-area or location pages.

## 9. GBP section (bottom of key pages)

One office: two columns, **left** = H2 heading + "Address" label + address + Contact button; **right** = embedded GBP map.
No call button and no business name (review rounds 7–8).

| Page | H2 text | H2 links to |
|---|---|---|
| Home, About | `Office in {City}, {ST}` | Location page (single office → Contact) |
| Service page | Focus keyword + city, e.g. `AC Repair in Orlando` | Location page / Contact |
| Service-area page | `Office in {City}, {ST}` (nearest office) | Location page / Contact |
| Contact | `Office in {City}, {ST}` | Not linked |
| Location page | `Office in {City}, {ST}` | Not linked (it's this page) |

With multiple offices, each office gets its own column in **one** section: H2, address, map, and the Contact button
below the map. Two offices = two columns, three = three columns; only with four or more do offices continue in
another section (up to three columns each, split evenly: 4 → 2+2, 5 → 3+2). On the Contact page there are no buttons,
and each column ends with "Other areas served:" (also on location pages).

Page-bottom order: `… → Final CTA → [Service blog strip] → GBP section → [Directions] → Footer`.

## 10. Blog

- Every post has **exactly one category, and that category is a service** (AC Repair, AC Maintenance…).
- **Index:** the H1 contains "Blog". No eyebrow label and no category filter tabs. Cards show only category, title
  and a "Read more" link: no date, author, read time or excerpt. Pagination is allowed on the index only.
- **Service pages:** a blog strip of up to **3** posts from that service's category, with no pagination.
  It sits below the final CTA and above the GBP section.
- **Post:** ends with the contextual keyword-variation link (§4) and a CTA pair (contact + call).
- **[Confirmed]** **No dates** on posts: none visible, and no `datePublished`/`dateModified` in the schema, so a
  hidden date can't contradict the page. The author byline stays.
- **The single category is marked up for search engines three ways:**
  1. JSON-LD `BlogPosting` with `articleSection: "<Service>"` (schema.org's property for an article's category),
     plus `about` → the matching service page.
  2. `<meta property="article:section" content="<Service>">` (Open Graph article category).
  3. A visible category label above the H1 (`Category: AC Repair`, where "Category:" is screen-reader text).

## 11. Service-area pages (city with no office)

**Only cities with a finished page are shown** (Areas menu, service-area lists and schema `areaServed`). Listed-only
city files (`page: false`) stay in `src/content/areas/` as stubs but appear nowhere until their page is written.
The overview section pairs the copy with a dispatch map drawn from the city's `lat`/`lng` (no "how we serve" list).

**An office city is never a service area.** It's covered by its Contact/location page, so a service-area entry for it
(page or list-only) would compete with that page. The build fails if `src/content/areas/` contains an office city; when
a client opens an office in a city that was a service area, delete that area file.

Order: Hero (dispatched-from-office eyebrow, H1, schedule form) → overview → services as visual blocks →
local needs → why us → process → reviews → final CTA → GBP section (nearest office) →
**directions from this city to the nearest office**.

- Directions name 1–2 **local, non-chain businesses with high-traffic GBPs** along the route
  ("you'll pass ___ on your left"). Name them; don't link them.
- No nearby-areas section, no FAQ, no office address in the page body, no office schema.
- **[Demo note]** The demo office address is fictional, so the business names in the demo directions are labelled
  placeholders. For real clients they're researched from the actual route.

## 12. Location pages (and Contact for single-office clients)

- **Contact page hero (also every location page's hero):** H1 + short lead + green call button + rating widget +
  **office hours** on the left; the contact form in the right column (shared `ContactHero` component). Keep the two columns roughly equal in height: a lean form (no "required fields"
  note, no captions under phone/ZIP or the message box, short message box). No separate phone/address/hours section below, because the
  phone and address already appear in the GBP section and footer.

- No breadcrumbs. No eyebrow such as "office location · staffed…".
- A small **review widget** in the banner (stars + review count from GBP) instead of a full reviews section.
- Location page order: contact hero (hours left, form right) → GBP section with an "Other areas served:" line → 
  **directions from two nearby high-traffic areas**, each naming 1–2 local non-chain businesses.
- No services section, no "about this office" section, no reviews section, no FAQ.

## 13. About page

Order: Hero → Story → Credentials → Reviews → How we work → Local roots → Final CTA → GBP section (no team section for now).
No customer-promises section and no unverifiable metric bands.

## 14. Unchanged from the original contract

One H1 per page, logical H2–H4, unique titles and meta descriptions, placeholder canonicals, Open Graph tags,
`noindex, nofollow` on every preview page, descriptive alt text, width/height on images, and structured data as set out in §18.


## 15. Layout rules (review round 3)

- **Image beside content = same height.** Any image in a left/right column fills the height of the content column
  next to it (enforced in `global.css`; the image crops with `object-fit: cover`). On mobile, images stack with a fixed ratio.
- **Neighbouring sections never share a background.** Alternate white / light tint / dark / blue tint. The trust strip is tinted.
  Exception: the CTA band. Its lime box is already its own color, so the band continues the background of the section above it.
- **Table header rows get their own color** (navy), never the section background.
- **No duplicate images** on the site, including placeholder blog cards: each post has its own featured image.
- **Blog card images run edge to edge** in the card, with only the top corners rounded (by the card) and square bottom corners.
- **Every blog post has two images:** a featured image (shown on blog cards, the blog index and the post hero) and at
  least one in-content image. The build fails if the body has no image.
- **No team section** until team information is collected from the client.
- **No one-word copy.** Every step, card and list item has a full, specific sentence. Content schemas are strict so
  that an unquoted comma in YAML (`{ title: …, text: … }`) fails the build instead of silently truncating text.
- **Service-page sections stay simple:** "What's included" = heading, lead and CTA (left) + scope items (right), with no image.
  Pricing = heading, factors, and one note box holding the quoting explanation and the CTA pair.

## 16. No duplicate content (hard rule)

Every sentence of copy on a page must be unique to that page. Copy-pasted text across pages is a build failure, not a style issue.

- **Reviews (the one exception):** one review set sitewide (the client's real GBP reviews) under one heading, "What customers say." No service- or city-specific reviews or headings: inventing reviews per page would be misleading. Review lists are marked `data-boilerplate`.
- **Service blocks:** the images may repeat; the text may not. The homepage uses each service's `blockDescription`; each area page supplies its own `serviceBlurbs` (one per service). The build throws if a blurb is missing.
- **Trust strip:** the homepage uses `industry.trust`; each service page has its own `trust` items in front matter.
- **Post CTAs:** every blog post has its own `cta` heading and text in front matter. There is no shared post CTA.
- **New service and service-area pages:** written from scratch for that service or city, never by copying another page and swapping the keyword or city name. Every field in `src/content/services/<slug>.md` or `src/content/areas/<slug>.md` is unique, including the six per-city service blurbs, process steps, CTA and directions.
- **Images:** a service page's hero may reuse that service's block photo (block photos may repeat). Every other photo appears on one page only; `tools/image-manifest.json` must not list the same Pexels ID twice.
- **Process steps, FAQs, directions, legal pages:** written per page. Don't paste a step or answer from another page and tweak a word.
- **Allowed repeats (reviews plus structural UI):** customer reviews, nav, footer, the GBP/NAP block, hours table, rating widget, forms, CTA button rows, the area list and post-card grids. These are wrapped in `data-boilerplate` so the checker skips them. Never put paragraph copy inside a `data-boilerplate` element to get it past the check.
- **Checking:** after a build, run `npm run check:duplicates`. It compares 7-word runs of `<main>` text across every page in `dist/` and lists each passage that appears on more than one page. It is a manual check and is not part of `npm run build`, so it never blocks a deploy.

## 17. Mobile and tablet layout (review round 5)

- **Buttons end the section.** Once columns stack (≤899px; heroes and GBP blocks ≤1023px), a section's button row is always the last thing in it, below any image, map, list or form that sat in the other column on desktop. Desktop placement is unchanged. Markup: add `cta-last` to the grid container (`cta-last cta-last--wide` for heroes and GBP blocks), `cta-last__main` to the column holding the buttons, and `cta-last__cta` to the button row (`<CtaPair class="cta-last__cta" />`). Any new two-column section with buttons must use this.
- **Hero images are hidden on tablet and mobile** (≤1023px). Hero text runs full width.
- **Maps sit above the buttons** on tablet and mobile (home service-area section, About "Local roots", GBP blocks); this follows from the first rule.
- **No sticky call/schedule bar** at the bottom of mobile screens.
- **Comparison tables never side-scroll.** On phones (≤767px) each row becomes a card: the row label is a navy header and every cell shows its column name above the value (`data-label` on each `<td>`).

## 18. Structured data (JSON-LD)

Built in `src/lib/schema.ts` from the values in `src/config/site.ts`, serialized with `JSON.stringify()` and rendered by `BaseHead` (one `<script type="application/ld+json">` per graph, with `<` escaped).

| Page | JSON-LD |
| --- | --- |
| Homepage | One `@graph`: `Organization` (`SITE_URL#org`) + **one business node per office**, each with its own address, geo, map/GBP link and areaServed (its city + the service areas assigned to it), plus hours, knowsAbout and one `makesOffer` Offer per service that has its own page. The first office's node is `SITE_URL#localbusiness`; others are `SITE_URL#localbusiness-<office-slug>`. Each office node's url is its location page. All link to the Organization with `parentOrganization` |
| Each service page | One `@graph`: one business node **per office** (same `@id`, `@type` and url as on the homepage; url = the office's location page; address, geo, hours, phone and GBP links from `site.ts`) + one `Service` node with `@id` = the page's canonical URL + `#service`, page-specific name, serviceType, description (the visible hero lead), `provider` listing every office `@id`, and areaServed (one `AdministrativeArea` per city) |
| Blog posts / blog index | `BlogPosting` / `Blog`; publisher = `{ "@id": SITE_URL#org }`; a post's `about` points to its service's `#service` node when that service has a page |
| About, Contact, location pages, service-area pages, legal, 404 | None — location pages never carry schema; their offices are described on the homepage |

- **Business type:** `HVACBusiness` (from `industry.schemaType`) for every office node, on the homepage and on service pages (the work itself is the page's `Service` node). Each office node's url is its location page (the homepage for single-office clients). It is the accurate schema.org `LocalBusiness` subtype for this industry, so it is used instead of `LocalBusiness`/`ProfessionalService`. Change it per industry in `industry.ts`.
- **Never invent values.** Optional properties (`logo`, `image`, `sameAs`, `hasMap`, `founder`, `potentialAction`) are filled only from `site.logoImage`, `site.schema.*` and each office's `gbpUrl`. If one is empty, the whole property is removed (`prune()`); no empty strings, arrays, objects, `null` or `undefined` are ever rendered.
- **No ratings, reviews, prices or awards** in schema.
- **Formats are enforced at build time:** E.164 phone, two-letter country code, numeric coordinates, 24-hour `HH:MM` hours, absolute HTTPS profile URLs. A bad value fails the build with a message pointing to `site.ts`.
- **Stable IDs:** every `@id` is built from the homepage canonical URL (`SITE_URL`), so `#org` and `#localbusiness` are identical on every page.
- **sameAs:** the Organization lists the company profiles plus every office's GBP URL. Each office node lists the company profiles plus its own GBP URL, so with one office the two lists are identical.

## 19. Review round 6

- **CTA bands** sit close to the section above (small top padding); the band's colored box provides the separation.
- **Scroll fade-in:** each section's content (not its background) fades and rises in as it scrolls into view (sections already on screen fade in on load). Skipped when the visitor prefers reduced motion; never hides content if JavaScript doesn't run.
- **Blog:** every service has at least one real post. Placeholder cards are off (`src/data/placeholder-posts.json` is empty).
- **Images:** every photo is viewed before use (docs/IMAGE-SOURCES.md).

## 20. Review round 7

- **GBP sections:** no call button anywhere; the address is labelled "Address" (no business name). On the Contact page
  the GBP section has no buttons (it's already the contact page) and adds "Other areas served:" with each service-area page linked.
- **Contact page:** "What happens next" is a single full-width row of numbered steps; the service-area column is gone.
- **Images:** Pexels, Unsplash and Pixabay are all supported; each image is under 100 KB and has alt text.

## 21. Review round 8

- **Site URL fallback:** when `SITE_URL` isn't set on Vercel, the build uses the project's production domain
  (`VERCEL_PROJECT_PRODUCTION_URL`), so canonicals, `og:image`, schema IDs and the sitemap never point at example.com.
  Set `SITE_URL` to the client's real domain at launch.
- **Social image:** `og:image` (1200×630 JPEG, with width/height/alt) and `twitter:image` on every page.
- **Reviews:** one sitewide set and heading (see §16).

## 22. Template scope (before the second-industry test)

The demo is deliberately small so a new industry can be swapped in quickly: **3 service pages** (one blog post each),
**2 service-area pages** and **2 offices**, so both the multi-office layout (location pages, Contact menu, one GBP block
and business node per office) and the area-to-office assignment are exercised. Shared code contains no industry
wording; it all lives in `industry.ts` and the content files (see docs/NEW-INDUSTRY-CHECKLIST.md).
