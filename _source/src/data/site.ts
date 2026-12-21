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
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=30+Intermodal+Drive+Unit+8+Brampton+ON+L6T+5K1',
}

/** Snow Log crew/office app for NSR (header account icon). */
export const CREW_APP = 'https://itrapidsupport.github.io/snow-log-apps/national-snow-removal-pro/'

export type NavItem = { label: string; to: string; children?: { label: string; to: string }[] }
export const NAV: NavItem[] = [
  {
    label: 'Services', to: '/services', children: [
      { label: 'Commercial', to: '/commercial' },
      { label: 'Residential', to: '/residential' },
      { label: 'Ice management', to: '/ice-management-services-in-brampton' },
      { label: 'Snow relocation', to: '/snow-relocation-services-in-brampton' },
    ],
  },
  { label: 'Service areas', to: '/service-areas' },
  {
    label: 'About', to: '/about-us', children: [
      { label: 'About us', to: '/about-us' },
      { label: 'Equipment and products', to: '/products' },
      { label: 'Questions', to: '/faq' },
    ],
  },
  { label: 'Contact', to: '/contact-us' },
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

export const FAQ: { group: string; items: { q: string; a: string }[] }[] = [
  {
    group: 'Billing',
    items: [
      { q: 'Do you offer payment plans?', a: 'Yes. You can spread the cost of a seasonal contract over monthly payments instead of paying it all at once. Call 1 (888) 707-8484 to set one up.' },
      { q: 'When is payment due?', a: 'Full payment is due November 1st, or you can split it into monthly instalments on a payment plan.' },
      { q: 'Do I still pay the full contract if it barely snows?', a: "Yes. A seasonal contract covers the whole winter regardless of snowfall. You're paying for a crew that is ready all season, not per snowfall, so when it does snow we're already mobilized." },
      { q: 'Are there extra charges for heavy snowfalls?', a: 'No. Your seasonal rate covers the whole winter, major storms included.' },
    ],
  },
  {
    group: 'Services',
    items: [
      { q: 'What services do you offer?', a: 'Commercial snow plowing and ice management, and residential snow removal and salting.' },
      { q: 'Do you provide emergency snow removal?', a: "Yes. Call 1 (888) 707-8484 and we'll dispatch a crew." },
      { q: 'Are there eco-friendly options for ice management?', a: 'Yes. You can upgrade to an eco-friendly de-icer that is safe for interlock, concrete and natural stone. The Equipment and products page has the details.' },
    ],
  },
  {
    group: 'General',
    items: [
      { q: 'What areas do you service?', a: 'Residential properties in Peel Region: Brampton, Mississauga and Caledon. Commercial and industrial locations anywhere in the GTA.' },
      { q: "What's the quickest way to reach you for a quote?", a: 'Call 1 (888) 707-8484 or email info@nationalsnowremoval.ca.' },
      { q: 'How do I request a quote online?', a: "Fill out the form on the Request a quote page and we'll get back to you. Quotes are processed within 3 days." },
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
