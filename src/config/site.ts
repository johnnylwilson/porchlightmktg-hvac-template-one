/**
 * CLIENT CONFIGURATION — the only file that changes for every client.
 * Only intake-form and Google Business Profile (GBP) data belongs here (docs/SEO-STRATEGY.md §1).
 * Everything below is FICTIONAL demo data for the template preview.
 */

export interface Route {
  from: string;
  /** Steps. Wrap a local business name in [[double brackets]] to highlight it (named, never linked). */
  steps: string[];
}

export interface Office {
  /** URL slug for /locations/<slug>/ (only generated when there are 2+ offices). */
  slug: string;
  city: string;
  region: string;
  street: string;
  zip: string;
  /** Two-letter country code (schema addressCountry). */
  country: string;
  /** Decimal degrees, as numbers. */
  lat: number;
  lng: number;
  /** Google Business Profile map embed URL (iframe src). Empty = placeholder panel. */
  mapEmbedUrl: string;
  /** Public GBP / Google Maps URL (absolute HTTPS). Used in schema sameAs and hasMap. Empty = omitted. */
  gbpUrl: string;
  /** Short intro used on the location page (2+ offices only). */
  intro: string;
  /** Directions from two nearby high-traffic areas, naming 1–2 local non-chain businesses each. */
  directions: Route[];
}

const env = import.meta.env;

export const site = {
  name: 'Kestrel Air',
  legalName: 'Kestrel Air Heating & Cooling (fictional demo company)',
  tagline: 'Heating & Cooling',
  /** Text logo. Set `logoImage` to a /public path to use an image logo instead. */
  logoMark: 'K',
  logoImage: '' as string,
  summary: 'Residential and light-commercial heating and cooling for Orlando and nearby Central Florida communities.',

  phone: { display: '(407) 555-0142', e164: '+14075550142' },
  email: 'hello@example.com',
  license: 'FL HVAC License #CAC-0000000',

  /** From GBP. */
  gbp: { rating: '4.9', reviewCount: '87' },

  /**
   * Structured-data extras (src/lib/schema.ts). Only enter VERIFIED values; anything left empty is omitted from
   * the JSON-LD (never invented). Name, phone, address, coordinates and hours come from the fields above/below,
   * and the logo from `logoImage`.
   */
  schema: {
    /** A real photo of the business (storefront, team, branded van), /public path or absolute URL. */
    image: '',
    /** Verified public profiles (Facebook, LinkedIn, Yelp…). Each office's gbpUrl is added automatically. */
    sameAs: [] as string[],
    /** Real online booking/scheduler URL (ScheduleAction). Leave empty for a plain contact form. */
    schedulerUrl: '',
    /** Verified founder name. */
    founder: '',
  },

  hours: [
    { label: 'Monday – Friday', value: '7:30 AM – 6:00 PM', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '18:00' },
    { label: 'Saturday', value: '8:00 AM – 2:00 PM', days: ['Saturday'], opens: '08:00', closes: '14:00' },
    { label: 'Sunday', value: 'Closed', days: [] as string[], opens: '', closes: '' },
  ],

  /** Offices = GBP locations. ONE office → the Contact page is the location page. */
  offices: [
    {
      slug: 'orlando',
      city: 'Orlando',
      region: 'FL',
      street: '1200 Example Parkway, Suite 100',
      zip: '32801',
      country: 'US',
      lat: 28.5384,
      lng: -81.3789,
      mapEmbedUrl: '',
      gbpUrl: '',
      intro: 'Our Orlando office handles dispatch for Orlando, Winter Park and the neighborhoods around downtown.',
      directions: [
        {
          from: 'From downtown Orlando (Lake Eola area)',
          steps: [
            'Head north on Rosalind Avenue away from Lake Eola.',
            "Turn right onto the main east–west road; a [[long-running local diner — placeholder]] will be on your left.",
            'After two traffic lights, head onto Example Parkway (a fictional demo street) by the [[independent coffee roaster — placeholder]].',
            'Park in the front lot; our door is marked Suite 100.',
          ],
        },
        {
          from: 'From I-4 / Ivanhoe Village',
          steps: [
            'Exit I-4 toward Ivanhoe Village and head south on Orange Avenue.',
            'A [[local brewery — placeholder]] sits on your right.',
            'Go left at the next major intersection, then right toward our building, just past a [[local florist — placeholder]].',
            'We share the lot with two neighbors; look for the blue awning.',
          ],
        },
      ],
    },
    {
      slug: 'sanford',
      city: 'Sanford',
      region: 'FL',
      street: '400 Sample Avenue, Suite 200',
      zip: '32771',
      country: 'US',
      lat: 28.8003,
      lng: -81.2731,
      mapEmbedUrl: '',
      gbpUrl: '',
      intro: 'Our Sanford office covers the north side of our service area, including Oviedo and the communities around Lake Monroe.',
      directions: [
        {
          from: 'From historic downtown Sanford (First Street)',
          steps: [
            'Head south from First Street toward the main north–south road out of downtown.',
            'Pass a [[family-run hardware store — placeholder]] on your right after the second light.',
            'Turn left onto Sample Avenue (a fictional demo street) beside a [[local diner — placeholder]].',
            'Our door is Suite 200, with parking in the shared lot out front.',
          ],
        },
        {
          from: 'From I-4 / SR 46',
          steps: [
            'Exit I-4 at SR 46 and head east toward downtown Sanford.',
            'Continue past a [[neighborhood coffee shop — placeholder]] on the north side of the road.',
            'Turn right at the next major intersection, then left onto Sample Avenue by a [[local garden center — placeholder]].',
            'Look for Suite 200 in the two-story building on the right.',
          ],
        },
      ],
    },
  ] as Office[],

  /** Preview-environment switches (see .env.example). */
  noindex: (env.PUBLIC_NOINDEX ?? 'true') !== 'false',
  showPlaceholders: (env.PUBLIC_SHOW_PLACEHOLDERS ?? 'true') !== 'false',

  copyrightYear: new Date().getFullYear(),
};

export type Site = typeof site;
export const primaryOffice = site.offices[0];
export const isMultiOffice = site.offices.length > 1;
