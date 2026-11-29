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
  lat: number;
  lng: number;
  /** Google Business Profile map embed URL (iframe src). Empty = placeholder panel. */
  mapEmbedUrl: string;
  /** Public GBP URL (used in schema sameAs). */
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
      lat: 28.5384,
      lng: -81.3789,
      mapEmbedUrl: '',
      gbpUrl: '',
      intro: 'Our Orlando office handles scheduling and dispatch for our whole service area.',
      directions: [
        {
          from: 'From downtown Orlando (Lake Eola area)',
          steps: [
            'Head north on Rosalind Avenue away from Lake Eola.',
            "Turn right onto the main east–west arterial; you'll pass [[long-running local diner with a busy GBP — placeholder]] on your left.",
            'Continue two lights and turn onto Example Parkway (fictional demo street). [[independent coffee roaster — placeholder]] is on the corner.',
            'Our office is Suite 100 on the right, with parking out front.',
          ],
        },
        {
          from: 'From I-4 / Ivanhoe Village',
          steps: [
            'Exit I-4 toward Ivanhoe Village and head south on Orange Avenue.',
            'Pass [[local brewery or eatery with high GBP traffic — placeholder]] on your right.',
            'Turn left at the next major intersection, then right onto Example Parkway. Look for [[local florist or boutique — placeholder]] just before our building.',
            'Our office is Suite 100 on the right.',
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
