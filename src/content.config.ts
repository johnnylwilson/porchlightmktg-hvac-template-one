/**
 * Content collections — the repeatable, per-client/per-industry content.
 *   services/  one file per service (industry library; `page: false` = listed but no page yet)
 *   areas/     one file per service-area city WITHOUT an office (`page: false` = listed only)
 *   blog/      posts; exactly one category, which must be a service slug
 *   legal/     privacy policy and terms (placeholder copy)
 *   testimonials (src/data/testimonials.json)
 */
import { defineCollection, reference, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

const image = z.object({ src: z.string(), alt: z.string(), width: z.number(), height: z.number() });
// .strict(): an unquoted comma in a YAML `{ title: …, text: … }` entry creates an extra key. Strict objects turn
// that silent truncation into a build error.
const titled = z.object({ title: z.string(), text: z.string() }).strict();
const faq = z.object({ q: z.string(), a: z.string() }).strict();

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    /** false = no page yet; links go to the contact form with this service preselected. */
    page: z.boolean().default(false),
    navDescription: z.string(),
    blockDescription: z.string(),
    blockImage: image,
    // --- page content (required when page: true) ---
    focusKeyword: z.string().optional(),
    seoTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    heroLead: z.string().optional(),
    /** schema.org Service.serviceType (defaults to `name`). */
    schemaServiceType: z.string().optional(),
    heroImage: image.optional(),
    ctaLabel: z.string().optional(),
    /** Service-specific trust strip (4 items). Never reuse the homepage strip. */
    trust: z.array(z.object({ icon: z.string(), title: z.string(), note: z.string() }).strict()).optional(),
    process: z.object({ eyebrow: z.string(), heading: z.string(), intro: z.string(), formHeading: z.string(), steps: z.array(titled) }).optional(),
    signs: z.object({ eyebrow: z.string(), heading: z.string(), intro: z.string(), items: z.array(titled), urgent: z.string() }).optional(),
    included: z.object({ eyebrow: z.string(), heading: z.string(), lead: z.string(), items: z.array(z.object({ icon: z.string(), title: z.string(), text: z.string() }).strict()) }).optional(),
    comparison: z.object({ eyebrow: z.string(), heading: z.string(), intro: z.string(), caption: z.string(), columns: z.array(z.string()), rows: z.array(z.object({ label: z.string(), cells: z.array(z.string()) })) }).optional(),
    pricing: z.object({ eyebrow: z.string(), heading: z.string(), factors: z.array(titled), note: z.string() }).optional(),
    why: z.object({ eyebrow: z.string(), heading: z.string(), items: z.array(titled) }).optional(),
    reviewsHeading: z.string().optional(),
    local: z.object({ eyebrow: z.string(), heading: z.string(), items: z.array(titled), image }).optional(),
    faq: z.object({ eyebrow: z.string(), heading: z.string(), items: z.array(faq) }).optional(),
    cta: z.object({ heading: z.string(), text: z.string() }).optional(),
    blogHeading: z.string().optional(),
  }),
});

const areas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/areas' }),
  schema: z.object({
    city: z.string(),
    region: z.string().default('FL'),
    order: z.number(),
    page: z.boolean().default(false),
    /** Slug of the nearest office in site.ts. */
    office: z.string(),
    /** Approximate city-center coordinates; required for pages (dispatch map graphic). */
    lat: z.number().optional(),
    lng: z.number().optional(),
    // --- page content (unique per city — never copy between areas) ---
    seoTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    h1: z.string().optional(),
    heroLead: z.string().optional(),
    formHeading: z.string().optional(),
    overview: z.object({ eyebrow: z.string(), heading: z.string(), lead: z.string(), body: z.string() }).strict().optional(),
    servicesHeading: z.string().optional(),
    /** City-specific one-liners for each service block (unique copy; never reuse the homepage text). */
    serviceBlurbs: z.record(z.string(), z.string()).optional(),
    needs: z.object({ eyebrow: z.string(), heading: z.string(), image, items: z.array(titled) }).optional(),
    why: z.object({ eyebrow: z.string(), heading: z.string(), items: z.array(titled) }).optional(),
    process: z.object({ eyebrow: z.string(), heading: z.string(), steps: z.array(titled) }).optional(),
    reviewsHeading: z.string().optional(),
    cta: z.object({ heading: z.string(), text: z.string() }).optional(),
    directions: z.object({ heading: z.string(), intro: z.string(), routes: z.array(z.object({ from: z.string(), steps: z.array(z.string()) })) }).optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Exactly ONE category, and it must be a service. */
    category: reference('services'),
    author: z.string(),
    heroImage: image,
    /** Closing call-to-action written for THIS post (never shared between posts). */
    cta: z.object({ heading: z.string(), text: z.string() }).strict(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({ title: z.string(), description: z.string(), lastUpdated: z.string() }),
});

const testimonials = defineCollection({
  loader: file('./src/data/testimonials.json'),
  schema: z.object({
    /** Optional: pin this review to one page ("home" | "about" | "service:<slug>" | "area:<slug>" |
     *  "location:<slug>"). Leave it out to put the review in the shared pool shown on any page that needs reviews.
     *  Reviews are allowed to repeat across pages (exempt from the duplicate-content check). */
    placement: z.string().optional(),
    text: z.string(),
    name: z.string(),
    city: z.string(),
    service: z.string(),
    rating: z.number().min(1).max(5),
    isDemo: z.boolean().default(false),
  }),
});

export const collections = { services, areas, blog, legal, testimonials };
