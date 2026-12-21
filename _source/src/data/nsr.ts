// Round-1 redesign data (Nicholas, 2026-12-21). NSR can change every value in this one file.
// Anything marked CONFIRM is listed in STATUS.md as "NSR to provide / confirm" before launch.

/** Live status bar: the office edits these at STATUS_EDITOR; the site reads STATUS_API and falls back to DEFAULT_STATUS. */
export const STATUS_API = 'https://nsr-site-status.pages.dev/api/status'
export const STATUS_EDITOR = 'https://nsr-site-status.pages.dev/'
export type StatusTone = 'booking' | 'storm' | 'schedule' | 'info'
export type StatusMsg = { text: string; link?: string; tone: StatusTone }
export const DEFAULT_STATUS: StatusMsg[] = [
  { text: 'Now booking winter 2026/2027 for residential and commercial properties. Request a free quote today.', link: '/request-a-quote/', tone: 'booking' },
  { text: 'Returning clients: seasonal contract renewals for 2026/2027 are open. Call 1 (888) 707-8484.', link: '/contact-us/', tone: 'booking' },
  { text: 'Crews are on standby 24/7 all winter, overnight included.', tone: 'storm' },
]

/** Stat tiles. Numbers from the live home page counters (2026-12-20) and the 15th-anniversary logo. CONFIRM all four. */
export const STATS = [
  { icon: 'home', value: 353, suffix: '+', label: 'Residential properties' },
  { icon: 'building', value: 21, suffix: '+', label: 'Commercial locations' },
  { icon: 'crew', value: 21, suffix: '+', label: 'Dedicated employees' },
  { icon: 'years', value: 15, suffix: '', label: 'Years in business' },
] as const

/** "Why choose" points: the six reasons on the live home page, plus two facts stated on the live service pages. */
export const WHY = [
  { icon: 'priority', t: 'Priority service', b: 'Priority residential and commercial service for every property on a seasonal contract.' },
  { icon: 'clock', t: '24/7 standby all winter', b: 'Crews are ready day and night from the first snowfall to the last.' },
  { icon: 'shield', t: 'Fully trained staff', b: 'Every crew member is trained, and the company is fully insured.' },
  { icon: 'calendar', t: '15+ years in Peel and the GTA', b: 'Clearing snow from our Brampton yard since 2010.' },
  { icon: 'card', t: 'Easy payment plans', b: 'Pay in full by November 1st or spread the season over monthly payments.' },
  { icon: 'truck', t: 'Dedicated crews', b: 'The same crews work the route all winter, with GPS-tracked equipment dispatched in real time.' },
] as const

/** Client-logo strip. CONFIRM: NSR to confirm each client is OK to show. Logos are the brands' official marks, shown in greyscale. */
export const CLIENTS = [
  { name: 'Tim Hortons', src: 'brand/clients/tim-hortons.svg', w: 300, h: 49 },
  { name: 'Pizza Pizza', src: 'brand/clients/pizza-pizza.svg', w: 218, h: 35 },
  { name: '7-Eleven', src: 'brand/clients/7-eleven.svg', w: 120, h: 120 },
] as const

/** Footer badges. BBB A+ and accreditation verified on bbb.org (2026-12-21). WSIB and SIMA: CONFIRM account/membership + verification link. */
export const BADGES = [
  { name: 'BBB Accredited Business, A+ rating', src: 'brand/badges/bbb.svg', w: 220, h: 84, href: 'https://www.bbb.org/ca/on/brampton/profile/snow-removal-services/national-snow-removal-inc-0107-1372618' },
  { name: 'WSIB Ontario', src: 'brand/badges/wsib.svg', w: 206, h: 72, href: 'https://www.wsib.ca/en/clearance-certificates' },
  { name: 'SIMA, Snow & Ice Management Association member', src: 'brand/badges/sima.png', w: 400, h: 163, href: 'https://www.sima.org/' },
] as const

/** Service-area pages. `properties` per city = placeholder split of the live site's 353+ / 21+ totals. CONFIRM per-city counts. */
export type AreaId = 'brampton' | 'mississauga' | 'caledon' | 'vaughan' | 'etobicoke'
export type AreaDef = {
  id: AreaId; name: 'Brampton' | 'Mississauga' | 'Caledon' | 'Vaughan' | 'Etobicoke'; properties: number; coming?: string; communities?: string[]
  lede: string; residential: boolean; img: string; alt: string
}
export const AREAS: AreaDef[] = [
  { id: 'brampton', name: 'Brampton', properties: 170, residential: true, img: 'night-truck', alt: 'A National Snow Removal pickup with amber beacons on, on a snowy road at night',
    lede: 'Our yard is on Intermodal Drive in Brampton, so Brampton homes and businesses are the first stops on the route. Residential and commercial snow removal, salting and ice management all winter.' },
  { id: 'mississauga', name: 'Mississauga', properties: 130, residential: true, img: 'lot-night', alt: 'A cleared commercial parking lot at night',
    lede: 'Driveways, walkways, plazas and parking lots across Mississauga, cleared and salted every time it snows on one seasonal contract.' },
  { id: 'caledon', name: 'Caledon', properties: 45, residential: true, img: 'plow-drive', alt: 'A pickup with a red plow blade pushing snow off a driveway',
    lede: 'Long rural driveways and village homes in Caledon, plus commercial sites. Plowing, salting and ice management through the whole winter.' },
  { id: 'vaughan', name: 'Vaughan', properties: 15, residential: false, coming: 'Woodbridge and Kleinburg: coming 2027/2028 season', communities: ['Woodbridge', 'Kleinburg'], img: 'plow-lot', alt: 'A pickup with a red plow blade clearing a parking lot',
    lede: 'Commercial snow and ice management in Vaughan today. Residential service in Woodbridge and Kleinburg starts with the 2027/2028 season.' },
  { id: 'etobicoke', name: 'Etobicoke', properties: 14, residential: false, coming: 'Coming 2027/2028 season', img: 'truck-rear', alt: 'The back of a National Snow Removal pickup with a salt spreader on a snowy road',
    lede: 'Commercial property managers in Etobicoke can request a quote now. Full service in Etobicoke starts with the 2027/2028 season.' },
]
export const areaPath = (id: AreaId) => `/service-areas/${id}`
