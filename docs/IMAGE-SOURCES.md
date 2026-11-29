# Image Sources — Ledger

Every stock photo used by the template, with its Pexels source. The machine-readable copy is
[`tools/image-manifest.json`](../tools/image-manifest.json) (`source`, `id`, `url` per photo), which `npm run images` reads. Keep both in sync.

**Sources and licenses** (all free for commercial use, no attribution required; credit is still recorded here):
- **Pexels** ([license](https://www.pexels.com/license/)): don't sell unaltered copies or imply people shown endorse the business.
- **Unsplash** ([license](https://unsplash.com/license)): record the photo's `cdn` address (its page's og:image,
  e.g. `https://images.unsplash.com/photo-…`) in the manifest, since unsplash.com blocks scripted downloads. Free photos only, never Unsplash+ (marked "Unsplash+" on the site);
  don't compile photos to build a competing service.
- **Pixabay** ([license summary](https://pixabay.com/service/license/)): no commercial use of photos showing recognisable
  trademarks, logos or brands.

On every site the license covers the photo, not what's in it: brands, logos and people can still carry rights. Never use
a photo with a visible brand or logo.

**Size:** every photo is written as WebP at its slot size and compressed to **under 100 KB** (`tools/fetch-images.mjs`
lowers quality, then dimensions, until it fits). **Alt text:** every manifest entry has `alt`, and the same text is used
in the page content.

## Rule: look at every photo before it ships

Search descriptions are not enough; a photo described as "technician installing an AC" turned out to show a barefoot
worker lying across a branded unit. Before adding or keeping a photo:

1. View it at full size (Claude does this through Claude in Chrome on the source site and on the live preview).
2. Reject anything with visible brand logos or names, unsafe or unprofessional work, faces cropped badly, or a subject
   that doesn't match the page.
3. Check the crop on the live preview, since portrait sources are cropped to landscape slots.
4. Record the photographer from the Pexels photo page.

## Status

**Automatic:** every `npm run build` (including on Vercel) downloads these photos over any slot that still holds its
placeholder. It never overwrites real photos (it checks `tools/placeholder-hashes.json`) and never fails the build.
Add `PEXELS_API_KEY` in Vercel → Settings → Environment Variables for the most reliable downloads.

The photo files are **not yet committed to `public/images/`**. The authoring environment couldn't reach Pexels, so
those slots still hold labelled placeholders. To pull the real photos:

```bash
npm install
PEXELS_API_KEY=your_key npm run images   # recommended: confirms photographers via the API
# or without a key (uses the Pexels CDN URL pattern):
npm run images
```

The script center-crops each photo to the slot's exact size with subject-aware cropping and saves it as WebP.
**Then review each image:** check for logos or brand names, check that portrait sources cropped well,
and confirm the alt text still matches what's visible.

## Ledger

Generated from `tools/image-manifest.json`. Service pages other than AC Repair reuse their service-block photo as the
page hero (service-block photos may repeat); every other photo appears on one page only.

| Local file | Size | Source | Photo | Photographer | Notes | Used on |
|---|---|---|---|---|---|---|
| `hvac-technician-outdoor-unit.webp` | 1200×1000 | Pexels | [32497161](https://www.pexels.com/photo/technician-inspecting-outdoor-hvac-unit-32497161/) | Kathleen Austin Kuhn | 5472x3648 landscape | Home → hero |
| `home-technician-servicing-ac.webp` | 1000×1200 | Pexels | [5463580](https://www.pexels.com/photo/man-repairing-an-aircon-5463580/) | José Andrés Pacheco Cortes | 4000x6000 portrait | Home → problem/outcome section |
| `residential-ac-repair.webp` | 1200×900 | Pexels | [5463575](https://www.pexels.com/photo/man-checking-an-air-conditioner-5463575/) | José Andrés Pacheco Cortes | 5293x3760 landscape | AC Repair → hero |
| `hvac-technician-air-handler.webp` | 1200×800 | Pexels | [32588555](https://www.pexels.com/photo/technician-performing-air-conditioning-maintenance-32588555/) | Bulat843 | 2268x4032 portrait — check crop | Service blocks → AC Repair (Home, Winter Park); AC Repair → What's included |
| `ac-installation-new-system.webp` | 1200×800 | Pexels | [41253532](https://www.pexels.com/photo/41253532/) | Erik Mclean | 6000x4000 landscape; viewed before use | Service blocks → AC Installation; AC Installation → hero |
| `condenser-coil-cleaning.webp` | 1200×800 | Pexels | [6471914](https://www.pexels.com/photo/close-up-shot-of-a-man-working-6471914/) | José Andrés Pacheco Cortes | 3875x5890 portrait — check crop | Service blocks → AC Maintenance |
| `ductless-mini-split-living-room.webp` | 1200×800 | Pexels | [16592625](https://www.pexels.com/photo/air-conditioner-in-a-house-16592625/) | Airam Dato-on | 2048x3072 portrait — check crop | Service blocks → Ductless Systems |
| `commercial-rooftop-units.webp` | 1200×800 | Pexels | [30118609](https://www.pexels.com/photo/aerial-view-of-industrial-building-roof-30118609/) | Elly Sartain | 3623x5534 portrait — check crop | Service blocks → Commercial HVAC |
| `about-technician-testing-unit.webp` | 1000×1200 | Pexels | [8293646](https://www.pexels.com/photo/8293646/) | RDNE Stock project | 4500x3000 landscape; viewed before use | About → How we work |
| `central-florida-home-exterior.webp` | 1600×900 | Pexels | [8031875](https://www.pexels.com/photo/trees-behind-a-house-8031875/) | Curtis Adams | 5472x3648 landscape | AC Repair → Florida conditions section |
| `florida-summer-humidity.webp` | 1200×800 | Pexels | [8406983](https://www.pexels.com/photo/a-concrete-road-on-residential-area-8406983/) | Tara Winstead | 5691x3794 landscape | Winter Park → common local needs |
| `about-hero-technician.webp` | 1200×1000 | Pexels | [5463587](https://www.pexels.com/photo/repairman-repairing-a-air-conditioner-5463587/) | José Andrés Pacheco Cortes | 4840x4000 landscape | About → hero |
| `thermostat-comfortable-home.webp` | 1600×900 | Pexels | [27638181](https://www.pexels.com/photo/a-digital-thermostat-on-a-wall-next-to-a-window-27638181/) | rebornfilmes (Pexels username — confirm display name on the photo page) | size not yet confirmed | Blog index → featured post; Blog post → hero |
| `blog-refrigerant-gauge.webp` | 1200×800 | Pexels | [6471912](https://www.pexels.com/photo/person-holding-a-pressure-gauge-6471912/) | José Andrés Pacheco Cortes | 3823x5467 portrait — check crop | Blog post (AC blowing warm air) → in-content image |
| `blog-filter-schedule.webp` | 1200×800 | Pexels | [16695385](https://www.pexels.com/photo/man-hand-holding-remote-16695385/) | Jakub Zerdzicki | 2998x2000 landscape | Blog post "Why your house feels humid even with the AC running" → featured |
| `blog-mini-split-bonus-room.webp` | 1200×800 | Pexels | [32737485](https://www.pexels.com/photo/modern-air-conditioner-control-panel-close-up-32737485/) | Geri Tech | size not listed (landscape) | Blog post "Is a mini-split the right fix for a hot bonus room?" → featured |
| `blog-rooftop-units.webp` | 1200×800 | Pexels | [17159024](https://www.pexels.com/photo/large-air-conditioner-17159024/) | Joaquin Carfagna | 6240x4160 landscape | Blog post "Rooftop unit upkeep for small offices" → featured |
| `indoor-air-quality-monitor.webp` | 1200×800 | Pexels | [32079711](https://www.pexels.com/photo/compact-indoor-air-quality-monitor-displaying-co2-levels-32079711/) | Tim Witzdam | chosen from Pexels search description; review on preview | Service blocks → Indoor Air Quality; Indoor Air Quality → hero |
| `maintenance-florida-street.webp` | 1600×900 | Unsplash | [4T4AcGJvARQ](https://unsplash.com/photos/suburban-street-with-houses-and-palms-4T4AcGJvARQ) | FilterGrade | Unsplash License; viewed before use | AC Maintenance → local conditions |
| `ductless-wall-unit-home.webp` | 1600×900 | Pexels | [38788452](https://www.pexels.com/photo/wall-mounted-air-conditioner-in-modern-interior-38788452/) | NEOSiAM 18+ | chosen from Pexels search description; review on preview | Ductless Systems → local conditions |
| `iaq-hygrometer-humidity.webp` | 1600×900 | Pexels | [35655037](https://www.pexels.com/photo/digital-hygrometer-on-desk-displaying-temperature-and-humidity-35655037/) | FOX | chosen from Pexels search description; review on preview | Indoor Air Quality → local conditions |
| `commercial-rooftop-city.webp` | 1600×900 | Pexels | [2539462](https://www.pexels.com/photo/aerial-photography-of-brown-concrete-building-2539462/) | Sergei A | viewed on the live preview | Commercial HVAC → local conditions |
| `area-townhouses.webp` | 1200×800 | Pexels | [10628469](https://www.pexels.com/photo/home-exterior-in-a-suburban-area-10628469/) | Curtis Adams | chosen from Pexels search description; review on preview | Altamonte Springs → local needs |
| `area-neighborhood-aerial.webp` | 1200×800 | Pexels | [32270915](https://www.pexels.com/photo/aerial-view-of-residential-neighborhood-in-florida-32270915/) | Chris The Island | viewed on the live preview | Oviedo → local needs |
| `area-new-home-street.webp` | 1200×800 | Unsplash | [SBeSUc7X00o](https://unsplash.com/photos/white-and-brown-house-near-green-trees-under-blue-sky-during-daytime-SBeSUc7X00o) | E Mens | Unsplash License; viewed before use | Winter Garden → local needs |
| `area-plant-nursery.webp` | 1200×800 | Pexels | [19851407](https://www.pexels.com/photo/aerial-view-of-a-plant-nursery-19851407/) | Ahmet Kurt | viewed on the live preview | Apopka → local needs |
| `area-lakeside-homes.webp` | 1200×800 | Unsplash | [JTnSqEuIRHE](https://unsplash.com/photos/a-body-of-water-with-buildings-along-it-JTnSqEuIRHE) | Casey Lovegrove | Unsplash License; viewed before use | Maitland → local needs |
| `installation-florida-home.webp` | 1600×900 | Pexels | [12558933](https://www.pexels.com/photo/12558933/) | Christopher Moon | 3408x2252 landscape; viewed before use | AC Installation → Central Florida section |
| `post-installation-wall-unit.webp` | 1600×900 | Pexels | [39318564](https://www.pexels.com/photo/39318564/) | Nevtuğ Yalçın | viewed before use | AC installation post → featured |
| `post-installation-living-room.webp` | 1200×800 | Pexels | [7214171](https://www.pexels.com/photo/7214171/) | Max Vakhtbovych | viewed before use | AC installation post → in-content |
| `post-maintenance-filter.webp` | 1600×900 | Pexels | [7541975](https://www.pexels.com/photo/7541975/) | cottonbro studio | viewed before use | AC maintenance post → featured |
| `post-maintenance-backyard-unit.webp` | 1200×800 | Pexels | [4119844](https://www.pexels.com/photo/4119844/) | Curtis Adams | 5000x3333 landscape; viewed before use | AC maintenance post → in-content |
| `post-ductless-living-room.webp` | 1200×800 | Pexels | [8082565](https://www.pexels.com/photo/8082565/) | Max Vakhtbovych | viewed before use | Ductless post → in-content |
| `post-iaq-thermostat.webp` | 1200×800 | Pexels | [7616651](https://www.pexels.com/photo/7616651/) | Erik Mclean | viewed before use | Indoor air quality post → in-content |
| `post-commercial-office.webp` | 1200×800 | Pexels | [16370914](https://www.pexels.com/photo/16370914/) | Eric Nixon | viewed before use | Commercial post → in-content |

### Still needed

None.

### Not stock photos (kept as-is)

Service-area maps are drawn in code from city coordinates (`src/components/DispatchMap.astro`), not stored as images.


| Local file | Why |
|---|---|
| `og-placeholder.jpg` | Generated social-share card. Replace per client with a branded image. |

## Selection notes

- **No duplicates:** every slot uses a different Pexels photo (checked against the manifest). The only repeat across
  the site is the service-blocks component, which shows the same six service images on Home and on service-area pages.

- I chose photos from their Pexels descriptions and tags; none mention a visible brand or logo. I couldn't view
  the actual pixels from the authoring environment, so the post-download review step matters.
- I avoided a thermostat photo uploaded by a heater manufacturer's account (product placement) and a
  white-van photo tagged with a vehicle brand.
- Several technician photos come from one photographer (José Andrés Pacheco Cortes), which keeps the style consistent.
- `orlando-office-exterior.webp` was removed: the Contact page now has the form in the hero, so the image was unused.
- Review round 3: the van photo (looked worn) and the non-HVAC homepage photo were replaced with HVAC technician photos;
  the About hero group photo (faces cropped off) was replaced with a landscape technician photo; the team section and
  its portrait placeholders were removed.
- Images in side-by-side columns are now cropped by the browser to match the text column's height, so the
  saved file is only a starting crop. Portrait-oriented slots (1000×1200) suit tall columns.

## Adding or replacing a photo

1. Pick a landscape photo on pexels.com with no logos, no staged handshakes, no call-center shots and no AI imagery.
2. Add or edit its entry in `tools/image-manifest.json` (slot, size, Pexels ID/URL, photographer, alt, usedOn).
3. Run `npm run images -- --only <slot>`.
4. Update the alt text where the image is referenced (`src/config/industry.ts` or the content file) and this ledger.
