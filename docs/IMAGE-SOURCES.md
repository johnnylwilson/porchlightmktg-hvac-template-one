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
| `homeowner-hvac-consultation.webp` | 1200×900 | [7821735](https://www.pexels.com/photo/a-woman-guiding-the-man-while-filling-up-the-form-7821735/) | RDNE Stock project | 6520×4347 landscape | Home → problem/outcome |
| `residential-ac-repair.webp` | 1200×900 | [5463575](https://www.pexels.com/photo/man-checking-an-air-conditioner-5463575/) | José Andrés Pacheco Cortes | 5293×3760 landscape | AC Repair → hero |
| `hvac-technician-air-handler.webp` | 1200×800 | [32588555](https://www.pexels.com/photo/technician-performing-air-conditioning-maintenance-32588555/) | Bulat843 | 2268×4032 **portrait — check crop** | Service blocks → AC Repair; AC Repair → What's included |
| `ac-installation-new-system.webp` | 1200×800 | [7347538](https://www.pexels.com/photo/man-in-gray-t-shirt-fixing-the-aircon-7347538/) | Richard Low Hong | 8256×5504 landscape | Service blocks → AC Installation |
| `condenser-coil-cleaning.webp` | 1200×800 | [6471914](https://www.pexels.com/photo/close-up-shot-of-a-man-working-6471914/) | José Andrés Pacheco Cortes | 3875×5890 **portrait — check crop** | Service blocks → AC Maintenance |
| `ductless-mini-split-living-room.webp` | 1200×800 | [16592625](https://www.pexels.com/photo/air-conditioner-in-a-house-16592625/) | Airam Dato-on | 2048×3072 **portrait — check crop** | Service blocks → Ductless Systems |
| `commercial-rooftop-units.webp` | 1200×800 | [30118609](https://www.pexels.com/photo/aerial-view-of-industrial-building-roof-30118609/) | Elly Sartain | 3623×5534 **portrait — check crop** | Service blocks → Commercial HVAC |
| `service-van-residential-street.webp` | 1600×900 | [13297280](https://www.pexels.com/photo/white-van-parked-on-the-street-13297280/) | Timothy Huliselan | 4000×3000 landscape | About → How we work |
| `central-florida-home-exterior.webp` | 1600×900 | [8031875](https://www.pexels.com/photo/trees-behind-a-house-8031875/) | Curtis Adams | 5472×3648 landscape | AC Repair → Florida conditions |
| `florida-summer-humidity.webp` | 1200×800 | [8406983](https://www.pexels.com/photo/a-concrete-road-on-residential-area-8406983/) | Tara Winstead | 5691×3794 landscape | Winter Park → common local needs |
| `hvac-team-placeholder.webp` | 1200×1000 | [36574302](https://www.pexels.com/photo/diverse-construction-team-collaborating-outdoors-36574302/) | Harrun Muhammad | 3167×5631 **portrait — check crop** | About → hero (**template only**: client sites use their real team photo) |
| `thermostat-comfortable-home.webp` | 1600×900 | [27638181](https://www.pexels.com/photo/a-digital-thermostat-on-a-wall-next-to-a-window-27638181/) | rebornfilmes (username; **confirm display name**) | not yet confirmed | Blog index → featured; Blog post → hero |

### Still needed

| Local file | Size | Used on | Note |
|---|---|---|---|
| `air-filter-replacement.webp` | 1200×800 | Service blocks → Indoor Air Quality | No suitable logo-free Pexels photo found yet. Try "air purifier", "hvac filter", "clean air home", then add it to the manifest. |

### Not stock photos (kept as-is)

| Local file | Why |
|---|---|
| `team-member-placeholder-1…4.webp` | Individual staff portraits must be the client's real people. Stock faces labelled as named staff would misrepresent the business. |
| `og-placeholder.jpg` | Generated social-share card. Replace per client with a branded image. |
| `service-area-map.svg` | Original illustration. |

## Selection notes

- I chose photos from their Pexels descriptions and tags; none mention a visible brand or logo. I couldn't view
  the actual pixels from the authoring environment, so the post-download review step matters.
- I avoided a thermostat photo uploaded by a heater manufacturer's account (product placement) and a
  white-van photo tagged with a vehicle brand.
- Several technician photos come from one photographer (José Andrés Pacheco Cortes), which keeps the style consistent.
- `orlando-office-exterior.webp` was removed: the Contact page now has the form in the hero, so the image was unused.

## Adding or replacing a photo

1. Pick a landscape photo on pexels.com with no logos, no staged handshakes, no call-center shots and no AI imagery.
2. Add or edit its entry in `tools/image-manifest.json` (slot, size, Pexels ID/URL, photographer, alt, usedOn).
3. Run `npm run images -- --only <slot>`.
4. Update the alt text where the image is referenced (`src/config/industry.ts` or the content file) and this ledger.
