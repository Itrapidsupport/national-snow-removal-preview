// Facts and copy. Every fact comes from nationalsnowremoval.ca (harvest/ in the work folder, crawled 2026-12-20).
// Copy is rewritten in plain language; nothing here is invented. Open questions for NK: ../../NOTES-FOR-NK.md

export const SITE = {
  name: 'National Snow Removal',
  legal: 'National Snow Removal Inc.',
  phone: '1 (888) 707-8484',
  phoneHref: 'tel:+18887078484',
  phoneShort: '1 888 707 8484',
  email: 'info@nationalsnowremoval.ca',
  legalEmail: 'legal@nationalsnowremoval.ca',
  street: '30 Intermodal Drive, Unit 8',
  city: 'Brampton',
  region: 'ON',
  regionLong: 'Ontario',
  postal: 'L6T 5K1',
  since: 2010,
  homes: '500+',
  season: '2026/27',
  social: {
    facebook: 'https://www.facebook.com/nationalsnowremoval',
    instagram: 'https://www.instagram.com/nationalsnowremoval/',
    x: 'https://twitter.com/nationalsnows',
    google: 'https://www.google.com/maps?cid=5854300621892281481',
    homestars: 'https://homestars.com/companies/2921877-national-snow-removal',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=30+Intermodal+Drive+Unit+8+Brampton+ON+L6T+5K1',
}

/** Snow Log crew/office app for NSR (header account icon). */
export const CREW_APP = 'https://itrapidsupport.github.io/snow-log-apps/national-snow-removal-pro/'

/** NSR's Jobber client hub (live site privacy policy + request form embed). */
export const JOBBER = {
  hub: 'https://clienthub.getjobber.com/client_hubs/2075b3ca-8735-499e-9a3f-e4c32f61a9b2/login/new',
  request: 'https://clienthub.getjobber.com/client_hubs/2075b3ca-8735-499e-9a3f-e4c32f61a9b2/public/work_request/new',
  id: '2075b3ca-8735-499e-9a3f-e4c32f61a9b2',
  embedForm: 'https://clienthub.getjobber.com/client_hubs/2075b3ca-8735-499e-9a3f-e4c32f61a9b2/public/work_request/embedded_work_request_form',
  embedJs: 'https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js',
  embedCss: 'https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css',
}

export type NavLink = { label: string; to: string; note?: string; external?: boolean }
export type NavItem = NavLink & { children?: (NavLink & { sub?: NavLink[] })[] }
/** Menu after Nicholas's change request (2026-12-21). */
export const NAV: NavItem[] = [
  {
    label: 'Company info', to: '/about-us', children: [
      { label: 'About us', to: '/about-us' },
      { label: 'Equipment & products', to: '/products' },
      { label: 'FAQ', to: '/faq', sub: [
        { label: 'Service questions', to: '/faq#service' },
        { label: 'Billing questions', to: '/faq#billing' },
        { label: 'General questions', to: '/faq#general' },
      ] },
    ],
  },
  {
    label: 'Services', to: '/services', children: [
      { label: 'Residential', to: '/residential' },
      { label: 'Commercial', to: '/commercial' },
      { label: 'Ice management', to: '/ice-management-services-in-brampton' },
      { label: 'Sidewalks & walkways', to: '/sidewalk-snow-clearing-services-in-brampton' },
      { label: 'Snow relocation (on and off site)', to: '/snow-relocation-services-in-brampton' },
    ],
  },
  {
    label: 'Service areas', to: '/service-areas', children: [
      { label: 'Brampton', to: '/service-areas/brampton' },
      { label: 'Mississauga', to: '/service-areas/mississauga' },
      { label: 'Caledon', to: '/service-areas/caledon' },
      { label: 'Vaughan', to: '/service-areas/vaughan', note: 'Woodbridge and Kleinburg: coming 2027/2028 season' },
      { label: 'Etobicoke', to: '/service-areas/etobicoke', note: 'Coming 2027/2028 season' },
    ],
  },
  { label: 'Client hub', to: JOBBER.hub, external: true },
]

/** Real Google reviews shown on nationalsnowremoval.ca (Trustindex widget), quoted as written. */
export const REVIEWS = [
  { name: 'milad hanna', when: 'February 2026', text: "Always on time !! Never disappointing. Salting and removal. Even at times we don't move the cars from the drive way, they manage all around on their own. Thank you guys." },
  { name: '401 Glock', when: 'September 2026', text: "Great job every time. I highly recommend National Snow Removal. I just signed up for our third season at our grandmas place, was very impressed with the care and work." },
  { name: 'Vithushan Kavimithihan', when: 'September 2026', text: 'Great service every year, prices are great and looking forward to the services this year to my commercial property.' },
  { name: 'Panchali Herath', when: 'September 2026', text: 'Got a quote from them for my properties and was really happy with the quote. Exceptional services as well. Looking forward to using them every year!' },
  { name: 'Tharul Wijerathne', when: 'September 2026', text: 'Used them for our residential property last winter and had no complaints. Looking forward to using them again this year.' },
  { name: 'Makil Matheesan', when: 'September 2026', text: 'Great service as usual every year and great prices, looking forward to this year!' },
  { name: 'Oscar samyr Mayo Aliaga', when: 'January 2026', text: 'Great service and very professional. Everything was done properly and on time.' },
]

/** FAQ in Nicholas's three sections. Answers restate the live site; new ones only describe how the service works (no prices,
 *  guarantees or certifications). Anchors: /faq#service, #billing, #general. */
export const FAQ: { id: string; group: string; items: { q: string; a: string }[] }[] = [
  {
    id: 'service',
    group: 'Service questions',
    items: [
      { q: 'What services do you offer?', a: 'Residential snow removal and salting, commercial snow plowing and ice management, sidewalk and walkway clearing, and snow relocation on site or hauled off site.' },
      { q: 'Do I need to call when it snows?', a: 'No. On a seasonal contract we come back every time it snows, without a call from you.' },
      { q: 'What if cars are parked in my driveway?', a: 'Crews clear around parked vehicles. Tight driveways with several cars get hand shovelling so the space around them is clear.' },
      { q: 'Do you provide emergency snow removal?', a: "Yes. Call 1 (888) 707-8484 and we'll dispatch a crew." },
      { q: 'Are there eco-friendly options for ice management?', a: 'Yes. You can upgrade to Meltco Premium, an eco-friendly de-icer that is safe for interlock, concrete and natural stone. The Equipment and products page has the details.' },
      { q: 'Can you move or haul away large snow piles?', a: 'Yes. We relocate piles away from entrances and parking spaces, and when there is no room left on the property we load the snow and haul it off site.' },
    ],
  },
  {
    id: 'billing',
    group: 'Billing questions',
    items: [
      { q: 'Do you offer payment plans?', a: 'Yes. You can spread the cost of a seasonal contract over monthly payments instead of paying it all at once. Call 1 (888) 707-8484 to set one up.' },
      { q: 'When is payment due?', a: 'Full payment is due November 1st, or you can split it into monthly instalments on a payment plan.' },
      { q: 'Do I still pay the full contract if it barely snows?', a: "Yes. A seasonal contract covers the whole winter regardless of snowfall. You're paying for a crew that is ready all season, not per snowfall, so when it does snow we're already mobilized." },
      { q: 'Are there extra charges for heavy snowfalls?', a: 'No. Your seasonal rate covers the whole winter, major storms included.' },
      { q: 'Where can I see my invoices and payments?', a: 'In the client hub. Sign in with the email on your account to see quotes, invoices, requests and payments.' },
    ],
  },
  {
    id: 'general',
    group: 'General questions',
    items: [
      { q: 'What areas do you service?', a: 'Homes in Brampton, Mississauga and Caledon, and commercial properties across the GTA. Vaughan (Woodbridge and Kleinburg) and Etobicoke are coming for the 2027/2028 season.' },
      { q: "What's the quickest way to reach you for a quote?", a: 'Call 1 (888) 707-8484 or email info@nationalsnowremoval.ca.' },
      { q: 'How do I request a quote online?', a: "Fill out the request form on the Request a quote page. Tell us as much as you can about the property and we'll send the quote to your email." },
      { q: 'How long have you been in business?', a: 'We have been clearing snow in Peel Region and the GTA since 2010.' },
      { q: 'How do existing clients reach their account?', a: 'Use Client hub in the menu. It opens our Jobber client hub, where you sign in with your email.' },
    ],
  },
]

export const PRODUCTS = [
  { id: 'salt', name: 'Rock salt', img: 'salter', body: "Rock salt goes down after every visit unless you choose the Meltco Premium upgrade. It's the right call for walkways with heavy foot traffic and it gives driveways traction for cars." },
  { id: 'meltco', name: 'Meltco™ Premium', img: 'truck-rear', body: 'Our eco-friendly de-icer, a good fit for homes with pets and children. Enriched with MCi3, mild on vegetation, safe for concrete, asphalt, sidewalks and pavers, lower corrosion, and biodegradable with a green colour so you can see where it went.' },
  { id: 'toro', name: 'Toro snowblowers', img: 'blower', body: 'Our crews run Toro snowblowers. The scraper adjusts, so we can protect a gravel or paved driveway while we clear it.' },
  { id: 'shovels', name: 'Hand shovels', img: 'shovel', body: "Some driveways are too tight for a machine, or have several cars parked on them. Those get shovelled by hand until they're properly clear." },
]

/** Cities with real lat/long for the area map. kind: res = residential + commercial, com = commercial only (per /service-areas). */
export const CITIES = [
  { name: 'Brampton', lat: 43.7315, lng: -79.7624, kind: 'res' as const },
  { name: 'Mississauga', lat: 43.589, lng: -79.6441, kind: 'res' as const },
  { name: 'Caledon', lat: 43.8668, lng: -79.8586, kind: 'res' as const },
  { name: 'Toronto', lat: 43.6532, lng: -79.3832, kind: 'com' as const },
  { name: 'Etobicoke', lat: 43.64356, lng: -79.56563, kind: 'com' as const },
  { name: 'Vaughan', lat: 43.8361, lng: -79.4983, kind: 'com' as const },
  { name: 'Woodbridge', lat: 43.7849, lng: -79.59239, kind: 'com' as const },
  { name: 'North York', lat: 43.7615, lng: -79.4111, kind: 'com' as const },
] as const
export const HQ = { lat: 43.762, lng: -79.676 } // 30 Intermodal Dr, Brampton: approximate pin near the CN Brampton Intermodal Terminal (confirm, see notes)
