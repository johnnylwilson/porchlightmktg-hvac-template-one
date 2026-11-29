# Image Sources — Ledger

Every stock photo used by the template, with its Pexels source. The machine-readable copy is
[`tools/image-manifest.json`](../tools/image-manifest.json), which `npm run images` reads. Keep both in sync.

**License:** all photos are from Pexels under the [Pexels License](https://www.pexels.com/license/): free for
commercial use with no attribution required. You may not sell unaltered copies, and you may not imply that
people shown endorse or work for the business.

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

| Local file | Size | Pexels photo | Photographer | Source | Used on |
|---|---|---|---|---|---|
| `hvac-technician-outdoor-unit.webp` | 1200×1000 | [32497161](https://www.pexels.com/photo/technician-inspecting-outdoor-hvac-unit-32497161/) | Kathleen Austin Kuhn | 5472×3648 landscape | Home → hero |
| `home-technician-servicing-ac.webp` | 1000×1200 | [5463580](https://www.pexels.com/photo/man-repairing-an-aircon-5463580/) | José Andrés Pacheco Cortes | 4000×6000 portrait | Home → problem/outcome |
| `residential-ac-repair.webp` | 1200×900 | [5463575](https://www.pexels.com/photo/man-checking-an-air-conditioner-5463575/) | José Andrés Pacheco Cortes | 5293×3760 landscape | AC Repair → hero |
| `hvac-technician-air-handler.webp` | 1200×800 | [32588555](https://www.pexels.com/photo/technician-performing-air-conditioning-maintenance-32588555/) | Bulat843 | 2268×4032 **portrait — check crop** | Service blocks → AC Repair; AC Repair → What's included |
| `ac-installation-new-system.webp` | 1200×800 | [7347538](https://www.pexels.com/photo/man-in-gray-t-shirt-fixing-the-aircon-7347538/) | Richard Low Hong | 8256×5504 landscape | Service blocks → AC Installation; AC Installation → hero |
| `condenser-coil-cleaning.webp` | 1200×800 | [6471914](https://www.pexels.com/photo/close-up-shot-of-a-man-working-6471914/) | José Andrés Pacheco Cortes | 3875×5890 **portrait — check crop** | Service blocks → AC Maintenance; AC Maintenance → hero |
| `ductless-mini-split-living-room.webp` | 1200×800 | [16592625](https://www.pexels.com/photo/air-conditioner-in-a-house-16592625/) | Airam Dato-on | 2048×3072 **portrait — check crop** | Service blocks → Ductless Systems; Ductless Systems → hero |
| `commercial-rooftop-units.webp` | 1200×800 | [30118609](https://www.pexels.com/photo/aerial-view-of-industrial-building-roof-30118609/) | Elly Sartain | 3623×5534 **portrait — check crop** | Service blocks → Commercial HVAC; Commercial HVAC → hero |
| `about-technician-testing-unit.webp` | 1000×1200 | [5463585](https://www.pexels.com/photo/a-person-with-a-hat-sitting-on-the-floor-holding-a-unit-switch-5463585/) | José Andrés Pacheco Cortes | 4000×6000 portrait | About → How we work |
| `central-florida-home-exterior.webp` | 1600×900 | [8031875](https://www.pexels.com/photo/trees-behind-a-house-8031875/) | Curtis Adams | 5472×3648 landscape | AC Repair → Florida conditions |
| `florida-summer-humidity.webp` | 1200×800 | [8406983](https://www.pexels.com/photo/a-concrete-road-on-residential-area-8406983/) | Tara Winstead | 5691×3794 landscape | Winter Park → common local needs |
| `about-hero-technician.webp` | 1200×1000 | [5463587](https://www.pexels.com/photo/repairman-repairing-a-air-conditioner-5463587/) | José Andrés Pacheco Cortes | 4840×4000 landscape | About → hero |
| `blog-refrigerant-gauge.webp` | 1200×800 | [6471912](https://www.pexels.com/photo/person-holding-a-pressure-gauge-6471912/) | José Andrés Pacheco Cortes | 3823×5467 **portrait — check crop** | Blog post → in-content image |
| `thermostat-comfortable-home.webp` | 1600×900 | [27638181](https://www.pexels.com/photo/a-digital-thermostat-on-a-wall-next-to-a-window-27638181/) | rebornfilmes (username; **confirm display name**) | not yet confirmed | Blog index → featured; Blog post → hero |

| `indoor-air-quality-monitor.webp` | 1200×800 | [32079711](https://www.pexels.com/photo/compact-indoor-air-quality-monitor-displaying-co2-levels-32079711/) | Tim Witzdam | 7952×5304 landscape | Service blocks → Indoor Air Quality; Indoor Air Quality → hero |
| `installation-outdoor-unit-garden.webp` | 1600×900 | [38067300](https://www.pexels.com/photo/modern-heat-pump-in-residential-setting-38067300/) | confirm on Pexels | **review on preview** | AC Installation → Central Florida section |
| `maintenance-suburban-street.webp` | 1600×900 | [9305070](https://www.pexels.com/photo/houses-in-a-residential-area-9305070/) | confirm on Pexels | **review on preview** | AC Maintenance → Central Florida section |
| `ductless-wall-unit-home.webp` | 1600×900 | [38788452](https://www.pexels.com/photo/wall-mounted-air-conditioner-in-modern-interior-38788452/) | NEOSiAM 18+ | **review on preview** | Ductless Systems → Florida homes section |
| `iaq-hygrometer-humidity.webp` | 1600×900 | [35655037](https://www.pexels.com/photo/digital-hygrometer-on-desk-displaying-temperature-and-humidity-35655037/) | FOX | 6000×3666 landscape | Indoor Air Quality → Central Florida section |
| `commercial-rooftop-city.webp` | 1600×900 | [2539462](https://www.pexels.com/photo/aerial-photography-of-brown-concrete-building-2539462/) | confirm on Pexels | **review on preview** | Commercial HVAC → Central Florida section |
| `area-lake-dock.webp` | 1200×800 | [34065353](https://www.pexels.com/photo/peaceful-lakeside-dock-at-sunrise-with-calm-water-34065353/) | confirm on Pexels | 4160×6240 **portrait — check crop** | Maitland → local needs |
| `area-townhouses.webp` | 1200×800 | [10628469](https://www.pexels.com/photo/home-exterior-in-a-suburban-area-10628469/) | Curtis Adams | **review on preview** | Altamonte Springs → local needs |
| `area-neighborhood-aerial.webp` | 1200×800 | [32270915](https://www.pexels.com/photo/aerial-view-of-residential-neighborhood-in-florida-32270915/) | confirm on Pexels | **review on preview** | Oviedo → local needs |
| `area-new-home-framing.webp` | 1200×800 | [27938317](https://www.pexels.com/photo/new-home-constructions-27938317/) | confirm on Pexels | **review on preview** | Winter Garden → local needs |
| `area-plant-nursery.webp` | 1200×800 | [19851407](https://www.pexels.com/photo/aerial-view-of-a-plant-nursery-19851407/) | confirm on Pexels | **review on preview** | Apopka → local needs |

Service pages other than AC Repair use their service-block photo as the page hero (service-block photos may repeat;
every other photo appears on one page only). The new rows above were chosen from Pexels search descriptions, so check
each one on the preview for logos, crops and alt-text accuracy.

**Placeholder blog post cards** (demo only, shown while `PUBLIC_SHOW_PLACEHOLDERS=true`; each has its own photo):

| Local file | Size | Pexels photo | Photographer | Source | Used on |
|---|---|---|---|---|---|
| `blog-ac-tune-up.webp` | 1200×800 | [5463576](https://www.pexels.com/photo/man-taping-a-hose-5463576/) | José Andrés Pacheco Cortes | 4000x6000 portrait — check crop | Placeholder blog post card — "What a professional AC tune-up actually includes" (demo only) |
| `blog-filter-schedule.webp` | 1200×800 | [16695385](https://www.pexels.com/photo/man-hand-holding-remote-16695385/) | Jakub Zerdzicki | 2998x2000 landscape | Placeholder blog post card — "How often should you change your AC filter in Florida?" (demo only) |
| `blog-ac-sounds.webp` | 1200×800 | [5463582](https://www.pexels.com/photo/technician-fixing-an-aircon-5463582/) | José Andrés Pacheco Cortes | 4000x6000 portrait — check crop | Placeholder blog post card — "Five sounds your air conditioner shouldn't make" (demo only) |
| `blog-mini-split-bonus-room.webp` | 1200×800 | [32737485](https://www.pexels.com/photo/modern-air-conditioner-control-panel-close-up-32737485/) | Geri Tech | size not listed (landscape) | Placeholder blog post card — "Is a mini-split the right fix for a hot bonus room?" (demo only) |
| `blog-rooftop-units.webp` | 1200×800 | [17159024](https://www.pexels.com/photo/large-air-conditioner-17159024/) | Joaquin Carfagna | 6240x4160 landscape | Placeholder blog post card — "Rooftop unit upkeep for small offices" (demo only) |
| `blog-before-you-call.webp` | 1200×800 | [34558052](https://www.pexels.com/photo/man-adjusting-thermostat-in-modern-home-interior-34558052/) | HONG SON | 4393x6590 portrait — check crop | Placeholder blog post card — "What to check before you call for AC repair" (demo only) |

### Still needed

None.

### Not stock photos (kept as-is)

| Local file | Why |
|---|---|
| `og-placeholder.jpg` | Generated social-share card. Replace per client with a branded image. |
| `service-area-map.svg` | Original illustration. |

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
