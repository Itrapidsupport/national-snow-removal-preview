/** Per-route SEO, used at runtime (lib/Seo.tsx) and at build time (scripts/postbuild.mjs). Preview = noindex. */
import { FAQ, SITE, CITIES } from './site'
import { SERVICE_ROUTES } from './services'
import { AREAS, areaPath } from './nsr'

export type SeoEntry = { path: string; title: string; description: string; jsonld?: unknown; canonicalPath?: string; image?: string }

// Canonical points at the preview (this is not nationalsnowremoval.ca and must never claim to be).
export const ORIGIN = 'https://itrapidsupport.github.io/national-snow-removal-preview'
export const canonical = (path: string) => ORIGIN + (path === '/' ? '/' : path.replace(/\/+$/, '') + '/')

const ORG = {
  '@type': 'LocalBusiness',
  '@id': ORIGIN + '/#org',
  name: SITE.legal,
  alternateName: SITE.name,
  url: 'https://nationalsnowremoval.ca/',
  image: ORIGIN + '/img/night-truck-1280.webp',
  logo: ORIGIN + '/brand/logo.svg',
  email: SITE.email,
  telephone: '+1-888-707-8484',
  foundingDate: String(SITE.since),
  address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.postal, addressCountry: 'CA' },
  areaServed: CITIES.map((c) => ({ '@type': 'City', name: c.name + ', Ontario' })),
  sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.social.x, SITE.social.homestars, 'https://www.bbb.org/ca/on/brampton/profile/snow-removal-services/national-snow-removal-inc-0107-1372618'],
}
const graph = (...nodes: unknown[]) => ({ '@context': 'https://schema.org', '@graph': [ORG, ...nodes] })
const crumb = (...items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'] as [string, string], ...items].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: canonical(p) })),
})

const page = (path: string, title: string, description: string, ...nodes: unknown[]): SeoEntry => ({ path, title, description, jsonld: graph(...nodes) })

const services: SeoEntry[] = SERVICE_ROUTES.map(({ path, svc, city }) => page(
  path,
  `${svc.h1(city)} | National Snow Removal`,
  svc.lede(city).slice(0, 158).replace(/\s+\S*$/, '') + '.',
  { '@type': 'Service', name: svc.h1(city), serviceType: svc.serviceType, provider: { '@id': ORIGIN + '/#org' }, areaServed: { '@type': 'City', name: city + ', Ontario' } },
  crumb(['Services', '/services'], [svc.h1(city), path]),
))

const ABOUT_D = 'National Snow Removal has cleared snow in the GTA since 2010: 500+ homes a season in Brampton, Mississauga and Caledon, plus commercial sites across the GTA.'
const AREAS_D = 'Snow removal for homes and businesses in Brampton, Mississauga and Caledon, commercial service across the GTA, and Vaughan and Etobicoke for the 2027/2028 season.'
const areas: SeoEntry[] = AREAS.map((a) => page(areaPath(a.id), `Snow Removal in ${a.name} | National Snow Removal`, a.lede.slice(0, 158).replace(/\s+\S*$/, '') + '.', { '@type': 'Service', name: `Snow removal in ${a.name}`, serviceType: 'Snow removal', provider: { '@id': ORIGIN + '/#org' }, areaServed: { '@type': 'City', name: a.name + ', Ontario' } }, crumb(['Service areas', '/service-areas'], [a.name, areaPath(a.id)])))
const PRIV_D = 'How National Snow Removal Inc. collects, uses and protects personal information, including client records managed through Jobber.'
const TERMS_D = 'The terms that apply to using the National Snow Removal Inc. website, quotes and contracts.'

export const SEO: SeoEntry[] = [
  page('/', 'Snow Removal in Brampton, Mississauga and Caledon | National Snow Removal',
    'Commercial and residential snow removal, salting and ice management in Peel Region and the GTA since 2010. Seasonal contracts, crews on standby 24/7. Call 1 (888) 707-8484.',
    { '@type': 'WebSite', '@id': ORIGIN + '/#website', url: canonical('/'), name: 'National Snow Removal (preview)', publisher: { '@id': ORIGIN + '/#org' }, inLanguage: 'en-CA' }),
  page('/services', 'Snow Removal, Ice Management and Snow Relocation | National Snow Removal',
    'Snow removal, ice management and snow relocation for commercial and residential properties in Peel Region and the GTA. Request a free quote or call 1 (888) 707-8484.',
    crumb(['Services', '/services'])),
  ...services,
  page('/about-us', 'About National Snow Removal | Snow Removal in the GTA Since 2010', ABOUT_D, { '@type': 'AboutPage', url: canonical('/about-us'), about: { '@id': ORIGIN + '/#org' } }, crumb(['About us', '/about-us'])),
  { ...page('/about', 'About National Snow Removal | Snow Removal in the GTA Since 2010', ABOUT_D), canonicalPath: '/about-us' },
  page('/service-areas', 'Service Areas: Brampton, Mississauga, Caledon and the GTA | National Snow Removal', AREAS_D, crumb(['Service areas', '/service-areas'])),
  ...areas,
  { ...page('/ss', 'Service Areas: Brampton, Mississauga, Caledon and the GTA | National Snow Removal', AREAS_D), canonicalPath: '/service-areas' },
  page('/faq', 'Frequently Asked Questions | National Snow Removal',
    'Service, billing and general questions: payment plans, seasonal contracts, storm charges, emergency service, eco-friendly de-icer and the areas we cover.',
    { '@type': 'FAQPage', mainEntity: FAQ.flatMap((g) => g.items).map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })) }, crumb(['FAQ', '/faq'])),
  page('/products', 'Equipment and Products | National Snow Removal',
    'Rock salt, Meltco Premium eco-friendly de-icer, Toro snowblowers and hand shovelling: the products and equipment National Snow Removal uses on your property.',
    crumb(['Equipment and products', '/products'])),
  page('/contact-us', 'Contact National Snow Removal | 1 (888) 707-8484',
    'Call 1 (888) 707-8484, email info@nationalsnowremoval.ca or visit 30 Intermodal Drive, Unit 8, Brampton, Ontario L6T 5K1.',
    { '@type': 'ContactPage', url: canonical('/contact-us'), mainEntity: { '@id': ORIGIN + '/#org' } }, crumb(['Contact', '/contact-us'])),
  page('/request-a-quote', 'Request a Free Snow Removal Quote | National Snow Removal',
    'Tell us about your property and get a free quote for residential or commercial snow removal and salting, sent to your email.',
    crumb(['Request a quote', '/request-a-quote'])),
  page('/client-hub', 'Client Hub Login | National Snow Removal', 'Existing clients: sign in to the client hub to manage quotes, invoices, requests and payments.', crumb(['Client hub', '/client-hub'])),
  page('/crew', 'Crew Sign-in | National Snow Removal', 'Crew and subcontractor sign-in for National Snow Removal staff.'),
  page('/privacy-policy', 'Privacy Policy | National Snow Removal', PRIV_D, crumb(['Privacy policy', '/privacy-policy'])),
  page('/terms-of-use', 'Terms of Use | National Snow Removal', TERMS_D, crumb(['Terms of use', '/terms-of-use'])),
  { ...page('/1854-2', 'Privacy Policy | National Snow Removal', PRIV_D), canonicalPath: '/privacy-policy' },
  { ...page('/1872-2', 'Terms of Use | National Snow Removal', TERMS_D), canonicalPath: '/terms-of-use' },
]

export const NOT_FOUND: SeoEntry = { path: '/404', title: 'Page not found | National Snow Removal', description: 'This page could not be found.' }

export function seoFor(path: string): SeoEntry {
  const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '')
  let p = path.startsWith(base) && base ? path.slice(base.length) : path
  p = p.replace(/\/+$/, '') || '/'
  return SEO.find((e) => e.path === p) ?? NOT_FOUND
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
export function headHtml(path: string): string {
  const e = seoFor(path)
  const nf = e.path === '/404'
  const url = canonical(e.canonicalPath ?? e.path)
  const ld = e.jsonld ? `\n    <script type="application/ld+json">${JSON.stringify(e.jsonld).replace(/</g, '\\u003c')}</script>` : ''
  return `<!--SEO:START-->
    <title>${esc(e.title)}</title>
    <meta name="description" content="${esc(e.description)}" />${nf ? '' : `\n    <link rel="canonical" href="${url}" />`}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="National Snow Removal" />
    <meta property="og:title" content="${esc(e.title)}" />
    <meta property="og:description" content="${esc(e.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${ORIGIN}/img/night-truck-1280.webp" />
    <meta name="twitter:card" content="summary_large_image" />${ld}
    <!--SEO:END-->`
}
