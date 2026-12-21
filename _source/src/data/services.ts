// Service x city pages. Same slugs as nationalsnowremoval.ca. Copy rewritten from the live pages (harvest/*.md);
// every claim below appears on the live site (24/7 standby, GPS-tracked equipment, real-time dispatch, 500+ homes, since 2010).

export type ServiceKind = 'commercial' | 'residential' | 'ice' | 'sidewalks' | 'relocation'
export type City = 'Brampton' | 'Mississauga' | 'Caledon'

export type ServiceDef = {
  kind: ServiceKind
  name: string
  short: string
  img: string
  img2: string
  h1: (c: City) => string
  lede: (c: City) => string
  plan: { title: string; body: string }
  included: { t: string; b: string }[]
  who: string[]
  slug: (c: City) => string
  cities: City[]
  serviceType: string
}

const cityPath = (base: string) => (c: City) => `/${base}-${c.toLowerCase()}`

export const SERVICES: ServiceDef[] = [
  {
    kind: 'commercial',
    name: 'Commercial',
    short: 'Plazas, warehouses, offices and industrial yards, GTA-wide.',
    img: 'plow-red',
    img2: 'lot-night',
    serviceType: 'Commercial snow removal',
    h1: (c) => `Commercial snow removal in ${c}`,
    lede: (c) => `Plowing, salting, de-icing and snow hauling for retail plazas, warehouses, office buildings and industrial yards in ${c}. Crews are on call 24/7, and our equipment is GPS-tracked and dispatched in real time.`,
    plan: {
      title: 'A plan for your site, written before the first snowfall',
      body: 'A retail plaza and an industrial yard need different things. We set up a snow and ice plan for your property: which lanes and entrances get cleared first, where the snow is pushed, and which walkways get salted before and after a storm. One location or several, the plan travels with the crew.',
    },
    included: [
      { t: 'Plowing and clearing', b: 'Parking lots, access roads, drive lanes and loading zones, cleared with high-capacity plow trucks after every snowfall. Real-time dispatch and route monitoring put a truck on your lot once snow starts to build.' },
      { t: 'Ice management and salting', b: 'Pre- and post-storm salting with road salt, sand and eco-friendly de-icers. Entrances, walkways and lot entrances get targeted treatment because that is where people slip.' },
      { t: 'Snow hauling and relocation', b: 'When piles start taking parking spaces or blocking docks and doors, we haul the snow off-site so vehicles can move freely again.' },
      { t: 'Storm response around the clock', b: 'Crews are on standby all winter. Service agreements are flexible, so we can put more equipment on your site during a big storm.' },
    ],
    who: ['Retail plazas and strip malls', 'Corporate office buildings', 'Warehouses and distribution centres', 'Industrial yards and loading bays', 'Medical and professional complexes', 'Condominium and apartment parking lots'],
    slug: (c) => (c === 'Brampton' ? '/commercial' : cityPath('commercial-snow-removal-services-in')(c)),
    cities: ['Brampton', 'Mississauga', 'Caledon'],
  },
  {
    kind: 'residential',
    name: 'Residential',
    short: 'Driveways, walkways, stairs and entrances on a seasonal contract.',
    img: 'night-truck',
    img2: 'plow-drive',
    serviceType: 'Residential snow removal',
    h1: (c) => `Residential snow removal in ${c}`,
    lede: (c) => `Driveways, walkways, stairs and entrances in ${c}, cleared and salted all winter on one seasonal contract. We have been clearing homes in Brampton, Mississauga and Caledon since 2010 and look after 500+ of them every season.`,
    plan: {
      title: 'One contract covers the whole winter',
      body: "You sign once and we come back every time it snows, light dusting or heavy storm, without a call from you. The seasonal rate covers major storms, so there is no extra charge when a big one hits. Pay in full by November 1st or spread it over monthly payments.",
    },
    included: [
      { t: 'Driveway clearing', b: 'Cleared so you can park and leave without digging out first. Tight driveways with several cars get hand shovelling around the vehicles.' },
      { t: 'Sidewalks and walkways', b: 'The paths to your door and the sidewalk out front, cleared for family, guests and delivery drivers.' },
      { t: 'Stairs and entrances', b: 'Stairs and entrances are high-risk in a storm, so they get cleared and treated on every visit.' },
      { t: 'Salting and de-icing', b: 'Rock salt after every visit, or the Meltco Premium de-icer if you have pets, kids or pavers you want to protect.' },
    ],
    who: ['Detached and semi-detached homes', 'Townhomes', 'Homes with interlock, stone or paver driveways', 'Multi-car driveways'],
    slug: (c) => (c === 'Brampton' ? '/residential' : cityPath('residential-snow-removal-services-in')(c)),
    cities: ['Brampton', 'Mississauga', 'Caledon'],
  },
  {
    kind: 'ice',
    name: 'Ice management',
    short: 'Pre-storm salting, post-storm de-icing, targeted treatment.',
    img: 'salter',
    img2: 'truck-rear',
    serviceType: 'Ice management',
    h1: (c) => `Ice management in ${c}`,
    lede: (c) => `Pre-storm salting, post-storm de-icing and targeted treatment of the places people actually fall: entrances, stairs and busy sidewalks. For commercial sites and residential properties in ${c}, 24 hours a day.`,
    plan: {
      title: 'Treat it before it bonds',
      body: 'Ice is easiest to beat before it forms. We put salt down ahead of a storm so ice cannot bond to the surface, then come back after the snow to de-ice what is left. Crews run salting machines, sidewalk machines and spreader trucks, so a big lot and a narrow walkway each get the right equipment.',
    },
    included: [
      { t: 'Pre-storm treatment', b: 'Salt and ice-prevention treatment on walkways, driveways and parking lots before the snow starts, so clearing afterwards is faster.' },
      { t: 'Post-storm de-icing', b: 'Treatment as soon as possible after the snow stops, applied without damaging your surfaces.' },
      { t: 'High-risk areas', b: 'Extra attention on entrances, stairs and the sidewalks next to busy doors.' },
      { t: 'Emergency response', b: 'Sudden freeze after a thaw? We are on call 24/7 and send a crew when ice shows up.' },
    ],
    who: ['Retail centres, offices, warehouses and industrial complexes', 'Homes, condominiums and apartment complexes', 'Parks, community walkways and municipal properties', 'Parking lots and driveways'],
    slug: cityPath('ice-management-services-in'),
    cities: ['Brampton', 'Mississauga', 'Caledon'],
  },
  {
    kind: 'sidewalks',
    name: 'Sidewalks & walkways',
    short: 'Sidewalks, walkways, stairs and entrances, cleared and salted.',
    img: 'shovel',
    img2: 'salter',
    serviceType: 'Sidewalk and walkway snow clearing',
    h1: (c) => `Sidewalk and walkway clearing in ${c}`,
    lede: (c) => `Public sidewalks, front walks, stairs and entrances in ${c}, cleared and salted after every snowfall. Sidewalk machines for long frontages, hand shovels where a machine does not fit.`,
    plan: {
      title: 'The places people walk',
      body: 'Most slips happen on the short stretch between the car and the door. We clear the sidewalk out front, the walkway to the entrance and the stairs, then treat them with salt or the Meltco Premium de-icer so they stay safe after the crew leaves.',
    },
    included: [
      { t: 'Public sidewalks', b: 'The municipal sidewalk along your frontage, cleared so neighbours, kids and delivery drivers can get past.' },
      { t: 'Walkways and paths', b: 'Front walks, side paths and the routes between buildings on commercial sites.' },
      { t: 'Stairs and entrances', b: 'Cleared by hand and treated on every visit, because steps are where people fall.' },
      { t: 'Salting and de-icing', b: 'Rock salt by default, or the eco-friendly Meltco Premium de-icer for pets, kids and pavers.' },
    ],
    who: ['Homes and townhomes', 'Retail plazas and storefronts', 'Condominium and apartment walkways', 'Offices, medical and professional buildings'],
    slug: cityPath('sidewalk-snow-clearing-services-in'),
    cities: ['Brampton', 'Mississauga', 'Caledon'],
  },
  {
    kind: 'relocation',
    name: 'Snow relocation',
    short: 'Pile removal and off-site hauling when the banks get too big.',
    img: 'snow-pile',
    img2: 'plow-lot',
    serviceType: 'Snow relocation and hauling',
    h1: (c) => `Snow relocation in ${c}`,
    lede: (c) => `When the banks get too big to push, we move them. Pile removal, relocation away from entrances and high-traffic areas, and off-site hauling for parking lots, sidewalks, driveways and loading zones in ${c}.`,
    plan: {
      title: 'Space back on your lot',
      body: 'After a few storms, plowed snow takes up parking spaces, narrows drive lanes and blocks loading docks. We plan where it can safely go on your property, and when there is no room left we load it and haul it off-site. The work is scheduled to cause as little disruption as possible.',
    },
    included: [
      { t: 'Snow pile removal', b: 'Large piles cleared from parking lots and loading areas so you get the space back.' },
      { t: 'Targeted relocation', b: 'Snow moved away from entrances, walkways and high-traffic areas where it causes problems.' },
      { t: 'Off-site hauling', b: 'When there is nowhere left to put it, we truck the snow off your property.' },
      { t: 'Emergency relocation', b: 'Available 24/7 when a storm leaves a site blocked.' },
    ],
    who: ['Retail centres, offices, warehouses and industrial complexes', 'Condominiums and apartment complexes', 'Parks, public walkways and community spaces', 'Parking lots and driveways'],
    slug: cityPath('snow-relocation-services-in'),
    cities: ['Brampton', 'Mississauga', 'Caledon'],
  },
]

export type ServiceRoute = { path: string; svc: ServiceDef; city: City }
export const SERVICE_ROUTES: ServiceRoute[] = SERVICES.flatMap((svc) => svc.cities.map((city) => ({ path: svc.slug(city), svc, city })))
export const serviceFor = (path: string) => { const p = path.replace(/\/+$/, ''); return SERVICE_ROUTES.find((r) => r.path === p) }
