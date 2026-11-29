# QA checklist (run after `npm run build && npm run preview`)

Check at 1440, 1024, 768 and 390 px.

## Build
- [ ] `npm install` and `npm run build` finish with no errors or warnings about content schemas
- [ ] `dist/` contains: `index.html`, `about/`, `contact/`, `privacy-policy/`, `terms-of-service/`,
      `services/ac-repair/`, `service-areas/winter-park/`, `blog/`, `blog/ac-blowing-warm-air/`, `404.html`,
      `robots.txt`, `sitemap-index.xml`, `sitemap-0.xml`
- [ ] `locations/orlando/` and `locations/sanford/` exist (two-office demo); remove an office in `site.ts` to test the
      single-office layout (Contact becomes the location page and `locations/` disappears).

## Every page
- [ ] Exactly one H1; no skipped heading levels
- [ ] Unique `<title>` and meta description
- [ ] `<link rel="canonical">` = `SITE_URL` + path with trailing slash
- [ ] OG title, description, URL and image
- [ ] `noindex, nofollow` present while `PUBLIC_NOINDEX=true`, absent when `false`
- [ ] JSON-LD validates (https://validator.schema.org and Google's Rich Results Test): Organization + one HVACBusiness
      node per office on the homepage only (exactly one script); one business + Service graph on each service page (Service
      `@id` = canonical + `#service`, provider = `SITE_URL#localbusiness`); none on About, Contact, location or
      service-area pages; BlogPosting with `articleSection` on posts; no dates; no empty values or relative URLs
- [ ] No horizontal scroll; images load; no console errors

## Navigation & interaction
- [ ] Nav order: Home · Services▾ · About · Areas▾ · Blog · Contact · Schedule Service
- [ ] Dropdowns open on hover (desktop) and with Enter/Escape on the keyboard; mobile menu opens and closes
- [ ] Services without pages link to `/contact/?service=<slug>#request-form` and preselect the form
- [ ] FAQ accordion works by keyboard
- [ ] Forms: empty submit shows errors and focuses the first one; valid submit shows the prototype message
- [ ] Mobile/tablet: every section's buttons are the last thing in the section (below images, maps, lists, forms); no hero images; no sticky bottom bar; comparison table shows as cards with nothing cut off
- [ ] Every CTA pair has schedule + call; forms have one submit button; contact hero has only the green call button

## SEO specifics
- [ ] Home H1 "HVAC Company in Orlando, FL"; service H1 "AC Repair in Orlando, FL"
- [ ] AC Repair page: sticky form + process near the top, blog strip (≤3) above the GBP section, GBP H2 "AC Repair in Orlando"
- [ ] Blog post: category label visible, `article:section` meta present, no date, contextual link to /services/ac-repair/
- [ ] No office city appears as a service area (the build enforces this)
- [ ] Winter Park: no address/hours/office schema; GBP section + directions at the bottom
- [ ] `robots.txt` disallows all in preview, and allows + lists the sitemap when `PUBLIC_NOINDEX=false`
- [ ] `/this-page-does-not-exist/` shows the 404 page in `npm run preview`
- [ ] Sitemap lists every page except 404
- [ ] `npm run check:duplicates` (after a build) shows `✓ No duplicate copy` (each service blurb, trust item and post CTA is unique to one page; reviews may repeat)
