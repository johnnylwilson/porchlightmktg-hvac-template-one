# Image Sources

## Status: placeholders — real photography still to be sourced

The environment that built this prototype has no outbound network access from its shell, so Pexels photos
**could not be downloaded**. Hotlinking was not allowed by the brief, so nothing is hotlinked either.

Instead, every image slot ships with an **original, locally generated placeholder** (a flat tone with a simple
line drawing of the intended subject and a visible "PHOTO PLACEHOLDER" label). Each placeholder already has
its final filename, final pixel dimensions, WebP format, and matching `width`/`height` attributes in the HTML,
so swapping in real photos needs no markup changes other than updating alt text.

### How to swap in a real photo

1. Search Pexels with the suggested query below and pick a horizontal image that meets the selection rules
   (no visible logos/branding, no staged handshakes, no call-centre shots, no AI imagery, natural diverse people).
2. Download the original JPEG.
3. Run: `python3 tools/optimize-images.py path/to/download.jpg <slot-filename>.webp   (writes to public/images/)`
4. Fill in the **Pexels URL** and **Photographer** columns below.
5. Update the image `alt` text where it is set: src/config/industry.ts or the content file in src/content/ to describe what the chosen photo actually shows.

---

| Local file | Size | Pexels URL | Photographer | Suggested Pexels search | Used on (page → section) |
|---|---|---|---|---|---|
| `hvac-technician-outdoor-unit.webp` | 1200×1000 | _TBD_ | _TBD_ | "hvac technician outdoor unit" | Home → Hero |
| `homeowner-hvac-consultation.webp` | 1200×900 | _TBD_ | _TBD_ | "technician talking homeowner kitchen" | Home → Problem/outcome |
| `residential-ac-repair.webp` | 1200×900 | _TBD_ | _TBD_ | "air conditioner repair hands tools" | AC Repair → What's included |
| `hvac-technician-air-handler.webp` | 1200×800 | _TBD_ | _TBD_ | "technician indoor air handler" | Service blocks → AC Repair (Home, Winter Park) |
| `ac-installation-new-system.webp` | 1200×800 | _TBD_ | _TBD_ | "new air conditioner installation outdoor" | Service blocks → AC Installation |
| `condenser-coil-cleaning.webp` | 1200×800 | _TBD_ | _TBD_ | "cleaning air conditioner condenser" | Service blocks → AC Maintenance |
| `ductless-mini-split-living-room.webp` | 1200×800 | _TBD_ | _TBD_ | "mini split air conditioner living room" | Service blocks → Ductless Systems |
| `air-filter-replacement.webp` | 1200×800 | _TBD_ | _TBD_ | "air filter replacement" | Service blocks → Indoor Air Quality |
| `commercial-rooftop-units.webp` | 1200×800 | _TBD_ | _TBD_ | "rooftop hvac units building" | Service blocks → Commercial HVAC |
| `service-van-residential-street.webp` | 1600×900 | _TBD_ | _TBD_ | "white van residential street" (check for logos) | About → How we work |
| `central-florida-home-exterior.webp` | 1600×900 | _TBD_ | _TBD_ | "florida house palm trees single story" | AC Repair → Local relevance |
| `florida-summer-humidity.webp` | 1200×800 | _TBD_ | _TBD_ | "florida summer neighborhood trees" | Winter Park → Common local needs |
| `hvac-team-placeholder.webp` | 1200×1000 | _TBD_ | _TBD_ | "construction team portrait outdoors" | About → Hero |
| `team-member-placeholder-1…4.webp` | 600×720 | _TBD_ | _TBD_ | Client's real staff photos (with consent) | About → Team (optional section) |
| `thermostat-comfortable-home.webp` | 1600×900 | _TBD_ | _TBD_ | "thermostat wall home" | Blog index → Featured; Blog post → Hero |
| `orlando-office-exterior.webp` | 1200×900 | _TBD_ | _TBD_ | Client's real office exterior | Contact → Hero; Location template → Hero |
| `og-placeholder.jpg` | 1200×630 | n/a — generated | n/a | Branded social card per client | All pages → `og:image` |
| `service-area-map.svg` | vector | n/a — original drawing | n/a | Regenerate city dots per client | Home → Service area; About → Local roots |

The six service-block images are a shared component, so they appear wherever the service blocks do (Home and
service-area pages). Each one is used only once per page. In production, give each service its own distinct photo.
