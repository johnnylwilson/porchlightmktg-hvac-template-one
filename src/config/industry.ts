/**
 * INDUSTRY CONFIGURATION — copy shared by every client in one industry (here: HVAC).
 * To build another industry, copy this file and src/content/services/, then rewrite the copy.
 *
 * Inline link tokens (resolved by src/lib/links.ts):
 *   {{service:<slug>|anchor text}}  → the service page, or the contact form preselected if that service has no page
 *   {{post:<slug>|anchor text}}     → a blog post
 * Use ${city} etc. only through the functions below so client data stays in site.ts.
 */
import { primaryOffice, site } from './site';

const city = primaryOffice.city;
// Office cities as prose: "Orlando" or "Orlando and Sanford" (works for any number of offices).
const officeCities = [...new Set(site.offices.map((o) => o.city))];
const officeList = officeCities.length > 1 ? `${officeCities.slice(0, -1).join(', ')} and ${officeCities.at(-1)}` : city;
const multi = officeCities.length > 1;

export const industry = {
  /** Used in H1 formulas: "{category} Company in {City}, {ST}". */
  category: 'HVAC',
  categoryLong: 'heating and cooling',
  /** Service-area page H1: "{areaH1Label} in {City}, {ST}" (docs/SEO-STRATEGY.md §3). */
  areaH1Label: 'AC Services',
  /** Placeholder in the message box of every schedule form. */
  formMessagePlaceholder: "What's going on with your system?",
  /** schema.org LocalBusiness subtype. */
  schemaType: 'HVACBusiness',
  serviceSchemaType: 'Heating and air conditioning service',
  blogTitle: 'HVAC Blog for Central Florida Homeowners',
  blogLead: 'Repair explainers, maintenance checklists and buying advice. Every post belongs to one service category.',

  trust: [
    { icon: 'star', title: `${site.gbp.rating}★ on Google`, note: `${site.gbp.reviewCount} reviews · pulled from GBP` },
    { icon: 'shield', title: 'Licensed & insured', note: 'License # from intake form' },
    { icon: 'clipboard', title: 'Written estimates', note: 'Price approved before work starts' },
    { icon: 'pin', title: multi ? `Offices in ${officeList}` : `Local ${city} office`, note: 'Serving nearby Central Florida cities' },
  ],

  home: {
    heroLead:
      'Air conditioning repair, replacement and maintenance for homes across Central Florida — with clear options, written estimates and technicians who explain what they find.',
    heroImage: { src: '/images/hvac-technician-outdoor-unit.webp', alt: 'Technician inspecting an outdoor air conditioning unit beside a home', width: 1200, height: 1000 },
    estimateHelper: { label: 'Planning a new system?', link: 'Request an installation estimate', service: 'ac-installation' },
    problem: {
      heading: "It's hot outside, warm inside, and nobody can tell you why.",
      lead: "A system that runs all afternoon without catching up is stressful — especially when you're not sure whether it's a quick fix or a big decision. Most homeowners want three things: the house comfortable again, a straight explanation, and no surprises on the invoice.",
      beforeTitle: 'What it usually feels like',
      before: ['Warm rooms and sticky humidity', 'Vague "could be a few things" answers', 'Waiting all day for an arrival'],
      afterTitle: 'What we aim for instead',
      after: ['Dependable comfort, room to room', 'Findings shown and written down', 'A confirmed arrival window'],
      image: { src: '/images/home-technician-servicing-ac.webp', alt: 'Technician servicing an air conditioning unit with hand tools', width: 1000, height: 1200 },
    },
    services: { eyebrow: 'Services', heading: 'Heating and cooling services' },
    why: {
      eyebrow: 'Why homeowners choose us',
      heading: 'Good HVAC work is mostly about the details nobody advertises.',
      items: [
        { title: 'Prompt scheduling', text: "Requests are answered quickly, and you'll know your appointment time before the call ends." },
        { title: 'Clear recommendations', text: "Findings in writing, with photos where they help. If something can wait, we'll say so." },
        { title: 'Trained technicians', text: 'Diagnostics, refrigerant handling and current equipment are part of ongoing training.' },
        { title: 'Upfront communication', text: 'The price is agreed before work begins. If something new turns up, we stop and ask.' },
        { title: 'Local service', text: `Your call is answered and scheduled by people in ${officeList}, not a regional call centre.` },
        { title: 'Flexible options', text: 'Repair, monitor or replace — we lay out the trade-offs so you can decide.' },
      ],
    },
    process: {
      eyebrow: 'How it works',
      heading: 'Four steps from "it\'s warm in here" to done.',
      steps: [
        { title: 'Request service', text: "Call, text or use the online form. Tell us what you're noticing and when you're home." },
        { title: 'Pick a time', text: 'We lock in a time that suits you and message you once your technician sets off.' },
        { title: 'Diagnose & explain', text: 'Your technician tests the system, shows you the issue and gives written options.' },
        { title: 'Complete the work', text: 'After your OK, the job gets finished, performance gets checked and the area gets cleaned.' },
      ],
    },
    area: {
      eyebrow: 'Service area',
      heading: `Serving ${officeCities.join(', ')} and nearby communities`,
      lead: `Technicians are dispatched from our ${multi ? `offices in ${officeList}` : `${city} office`} and cover the surrounding cities below. If you're near the edge of the map, call and we'll tell you honestly whether we can reach you.`,
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Questions we hear every week.',
      items: [
        { q: 'How quickly can someone come out?', a: "It depends on the day's schedule, but you'll have a firm time before you hang up. If your system isn't cooling at all, calling is the fastest route — or start with our {{service:ac-repair|AC repair service}} page to see what the visit includes." },
        { q: 'Do you charge for a diagnostic visit?', a: 'A diagnostic visit covers travel, testing and a written explanation of what we found. The fee is confirmed on the phone before we schedule, so there are no surprises.' },
        { q: 'How do I know whether to repair or replace my system?', a: "We compare the repair cost with the system's age, condition and refrigerant type, then lay out both paths in writing. If replacement makes sense, an {{service:ac-installation|AC installation estimate}} is free of pressure; if it doesn't, we'll say so." },
        { q: 'How often should an air conditioner be serviced in Florida?', a: 'At least once a year, ideally in spring before peak heat, because systems here run most of the year. {{service:ac-maintenance|AC maintenance visits}} are the simplest way to stay ahead of breakdowns.' },
        { q: 'What should I check before calling?', a: "Make sure the thermostat is set to cool, the breaker hasn't tripped and the filter isn't clogged. If the outdoor unit hums but its fan won't turn, shut it down and phone us." },
        { q: 'Can you help with a house that feels humid?', a: 'Often, yes. A dirty coil or weak airflow leaves extra moisture in the house, so a {{service:ac-maintenance|maintenance visit}} is a sensible first step.' },
      ],
    },
    cta: { heading: "Too warm inside? Let's fix that.", text: "Tell us what's going on and we'll confirm a time that works for you." },
  },

  about: {
    eyebrow: 'About us',
    h1: 'A local crew that',
    h1Highlight: 'explains the work.',
    lead: `We're a Central Florida heating and cooling company with ${multi ? `offices in ${officeList}` : `an office in ${city}`}, built on one simple rule: explain the problem the way you'd want it explained to your own family.`,
    heroImage: { src: '/images/about-hero-technician.webp', alt: 'Technician repairing an outdoor air conditioning unit on a rooftop', width: 1200, height: 1000 },
    approach: {
      eyebrow: 'Our approach',
      heading: 'How we run every job.',
      note: "Templated copy. Replace with the client's own story if they provide one.",
      paragraphs: [
        "Heating and cooling problems are stressful because they're hard to see. A technician tells you a part has failed, and you're left deciding whether to trust them. We think that's backwards.",
        'So we show our work: measurements recorded on every invoice, pictures of anything worth seeing, your old parts if you want them, and every option priced on paper before anything starts.',
        `We're based in ${officeList} and serve the communities around ${multi ? 'them' : 'it'}. That means we know the local housing stock, the humidity and the summer storms that shape how systems here fail.`,
        "Whether it's a single repair or a full replacement, you deal with people who answer the phone, show up in the window they give you and clean up afterwards.",
      ],
    },
    credentials: {
      eyebrow: 'Credentials',
      heading: 'Licensed, insured and accountable.',
      intro: "Values come from the intake form. Never substitute logos or claims that can't be verified.",
    },
    howWeWork: {
      eyebrow: 'How we work',
      heading: 'Small habits that add up to fewer callbacks.',
      image: { src: '/images/about-technician-testing-unit.webp', alt: 'Worker in a hard hat kneeling to inspect a floor air vent', width: 1000, height: 1200 },
      items: [
        { strong: 'One technician owns your job', text: 'from diagnosis to final test, so nothing gets lost in a hand-off.' },
        { strong: 'Parts are restocked every evening', text: "so tomorrow's repairs aren't waiting on a supply-house run." },
        { strong: 'Replacement quotes include a load calculation', text: "instead of matching the old system's size by default." },
        { strong: 'We follow up', text: 'after major repairs to make sure the system is holding.' },
      ],
    },
    localRoots: {
      eyebrow: 'Local roots',
      heading: 'Central Florida is home, not a territory.',
      paragraphs: [
        'From older Winter Park bungalows with original ductwork to newer Lake Nona builds with high-efficiency equipment, the homes we work on shape how we diagnose and what we recommend.',
        'We know which neighborhoods tend to have attic air handlers, which older homes have undersized returns, and how afternoon storms affect outdoor equipment.',
      ],
    },
    cta: { heading: 'See how we work, firsthand.', text: "Schedule a visit and see how we work. If it's not urgent, a maintenance check is a good place to start." },
  },

  contact: {
    lead: "For anything urgent — no cooling, water leaking, burning smell — please call. For everything else, send the form and we'll call or text you back.",
    formHeading: 'Request service or an estimate',
    nextSteps: {
      eyebrow: 'What happens next',
      heading: 'After you send a request.',
      items: [
        { title: 'We review it', text: 'A coordinator reads your note during business hours.' },
        { title: 'We call or text you', text: 'To confirm details and offer the earliest arrival window.' },
        { title: 'You get a reminder', text: 'A reminder lands the day before your visit, and another message when your technician is close.' },
      ],
    },
    directionsIntro: 'How to reach us from downtown Orlando and from the I-4 / Ivanhoe Village area.',
  },

  blogCta: { heading: 'Rather have a pro take a look?', text: "Schedule a visit or call — we'll explain anything we find." },
};
