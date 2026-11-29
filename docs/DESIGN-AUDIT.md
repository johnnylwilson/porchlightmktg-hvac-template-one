# Design Audit — Reference Site Review

Reference reviewed: homepage, Air Conditioning service page, About page (structure, navigation and footer on each).
Method: rendered markup was inspected through a fetch tool. The sandbox that built this prototype has no direct
browser network access, so exact hex values, font files and pixel measurements were **not** sampled — the visual
values below are this prototype's own decisions, informed by the brief's suggested tokens and the reference's structure.

Nothing in this prototype reuses the reference's code, copy, logo, photos, icons, reviews, badges, claims, phone,
address, licences or history.

---

## 1. Layout system

| Observation (reference) | Notes |
|---|---|
| Single wide container with full-bleed colored bands | Sections alternate between dark brand bands and white/light bands. |
| Two-column split heroes (text left, photo right) | Hero text stack: eyebrow → very large H1 → tagline → paragraph → CTAs → stat row. |
| Mirrored image/content splits in consecutive sections | Creates a zig-zag rhythm down the homepage. |
| Three-column card grids for services | Each card = photo, heading, short text, link. |
| Long-form, single-column service pages | Each H2 section ends in a repeated schedule + call button pair. |
| Jump-link bar under the service hero | Helps scanning long service pages. |

## 2. Typography

- Oversized, tight-leading geometric sans headings; heavy weight; short line lengths in heroes.
- Small uppercase eyebrow labels above H1/H2.
- Neutral sans body copy at comfortable size.
- Large numerals used for trust metrics (rating, founding year, fleet size).

## 3. Color approach

- Deep blue as the dominant brand surface (hero, CTA, footer).
- A single bright accent used sparingly: highlighted phrases, primary buttons.
- White and light gray for reading-heavy sections.
- Thin, low-opacity borders on dark surfaces to separate stats and cards.

## 4. Section rhythm

Homepage: hero → badge strip → service/repair split → estimate split (mirrored) → expertise card grid → promo band →
testimonials on textured background → service-area split with city chips + map → closing CTA → dense footer.
About: hero → stats → credential bar → wide team photo → story → values cards → pull quote → city cards → commitment → CTA.

## 5. Conversion patterns

- Two parallel conversion paths from the hero: *service/repair now* and *new system/estimate*.
- Phone number visible in the header at all widths, repeated as a secondary CTA after almost every section.
- Primary CTA wording is action-specific ("Book…", "Request…"), not generic "Learn more".
- Reviews section ends in a "read more reviews" + "schedule" pair.
- Footer repeats call + schedule, likely as a sticky mobile bar.

## 6. Responsive behavior (inferred from structure)

- Two-row desktop nav collapses to a menu toggle.
- Splits stack image-below-text on small screens.
- City chips wrap; card grids stack to one column.
- Call + schedule actions persist at the bottom on mobile.

## 7. Image treatment

- Real-world photography: technicians, vans, homeowner conversations, office staff.
- Rounded image frames; occasional caption overlay chip on a photo.
- Badge graphics and a map image as supporting visuals.

---

## Retained conceptually

- Deep-blue hero with a single highlighted accent phrase and an eyebrow label.
- Split hero with two distinct conversion choices and a restrained metric row.
- Zig-zag image/content splits; generous vertical spacing; pill CTAs; softly rounded frames.
- Phone in header + persistent mobile call/schedule bar.
- City list paired with a map-style graphic.
- Closing CTA band before a dense, well-organised footer.

## Intentionally changed

| Reference | This prototype |
|---|---|
| Hero CTA cards | Two pill buttons + short "which one?" helper text — lighter, reusable for any industry. |
| Badge wall (manufacturers, accreditation logos) | Text-only trust strip with simple original line icons; all values marked as placeholders. |
| Promo/offer band, savings calculator, financing | Removed (out of scope). Replaced with "pricing factors" education on the service page. |
| Uniform three-card service grid | One featured service + an editorial list with varied weight. |
| Values as three cards | Editorial numbered list with a sticky heading column. |
| Testimonial cards on photo texture | Reviews beside a result-metrics column on a light surface; every review labelled *demo content*. |
| Map image | Original simplified SVG coverage graphic (no real map tiles, no copied map). |
| Single-column service page with repeated CTA pairs | Structured sequence: signs → scope → options table → process → pricing factors → why us → reviews → local → FAQ → related. |
| FAQ as static H3 blocks | Accessible accordion with `aria-expanded` / `aria-controls`. |
| Chartreuse accent | Softer lime (`#BFE35A`) paired with a deeper, slightly greener navy (`#0B2F4E` / `#0E4A7E`). |
| Proprietary photography | Labelled local placeholders at final filenames and sizes (see IMAGE-SOURCES.md). |
