import A from './A'
import { JOBBER, NAV, SITE } from '../data/site'
import { BADGES, CLIENTS } from '../data/nsr'
import { asset } from '../lib/env'

const SOCIAL: { name: string; href: string; d: string }[] = [
  { name: 'Facebook', href: SITE.social.facebook, d: 'M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z' },
  { name: 'Instagram', href: SITE.social.instagram, d: 'M12 7.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8Zm0 7.2a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Zm4.6-8.4a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM20.9 8.4c0-1.4-.4-2.7-1.4-3.7s-2.3-1.4-3.7-1.4H8.2c-1.4 0-2.7.4-3.7 1.4S3.1 7 3.1 8.4v7.2c0 1.4.4 2.7 1.4 3.7s2.3 1.4 3.7 1.4h7.6c1.4 0 2.7-.4 3.7-1.4s1.4-2.3 1.4-3.7V8.4Zm-1.7 7.3c0 1-.3 1.8-.9 2.5-.6.6-1.5.9-2.5.9H8.2c-1 0-1.8-.3-2.5-.9-.6-.6-.9-1.5-.9-2.5V8.3c0-1 .3-1.8.9-2.5.6-.6 1.5-.9 2.5-.9h7.6c1 0 1.8.3 2.5.9.6.6.9 1.5.9 2.5v7.4Z' },
  { name: 'X', href: SITE.social.x, d: 'M17.2 3.5h2.9l-6.4 7.3 7.5 9.7h-5.9l-4.6-6-5.3 6H2.5l6.8-7.8L2.1 3.5h6l4.2 5.5 4.9-5.5Zm-1 15.3h1.6L7.9 5.1H6.2l10 13.7Z' },
  { name: 'Google reviews', href: SITE.social.google, d: 'M21.4 10.4h-9.1v3.4h5.3c-.5 2.4-2.6 3.8-5.3 3.8a5.7 5.7 0 0 1 0-11.3c1.4 0 2.7.5 3.6 1.3l2.5-2.5A9.1 9.1 0 0 0 12.3 3a9 9 0 1 0 0 18c4.5 0 8.6-3.3 8.6-9 0-.5-.1-1.1-.2-1.6Z' },
]

/** Client logos in one greyscale row that drifts sideways (still under reduced motion). Names live in data/nsr.ts. */
export function ClientStrip() {
  const row = (hide: boolean) => (
    <ul className="logos-row" aria-hidden={hide || undefined}>
      {CLIENTS.map((c) => <li key={c.name}><img src={asset(c.src)} alt={hide ? '' : c.name} width={c.w} height={c.h} loading="lazy" decoding="async" /></li>)}
    </ul>
  )
  return (
    <section className="logos" aria-labelledby="logos-h">
      <div className="wrap">
        <h2 id="logos-h" className="logos-h">Trusted by property managers and businesses across the GTA</h2>
      </div>
      <div className="logos-track">
        <div className="logos-move">{row(false)}{row(true)}{row(true)}{row(true)}</div>
      </div>
    </section>
  )
}

export default function Footer() {
  const company = NAV[0], services = NAV[1], areas = NAV[2]
  return (
    <footer className="ft">
      <div className="wrap ft-top">
        <div className="ft-brand">
          <img src={asset('brand/logo.svg')} alt="National Snow Removal" width={501} height={120} loading="lazy" className="ft-logo" />
          <p className="ft-tag">Snow removal and ice management from Brampton since {SITE.since}. Homes in Peel Region, commercial properties across the GTA.</p>
          <a href={SITE.phoneHref} className="ft-phone tabular-nums">{SITE.phone}</a>
          <ul className="ft-contact">
            <li><a href={`mailto:${SITE.email}`} className="ul">{SITE.email}</a></li>
            <li><a href={SITE.mapsUrl} className="ul" rel="noopener" target="_blank">{SITE.street}, {SITE.city}, {SITE.region} {SITE.postal}</a></li>
          </ul>
          <ul className="ft-social" aria-label="National Snow Removal on social media">
            {SOCIAL.map((s) => (
              <li key={s.name}><a href={s.href} rel="noopener" target="_blank" aria-label={s.name} title={s.name}><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={s.d} /></svg></a></li>
            ))}
          </ul>
        </div>
        <nav className="ft-cols" aria-label="Footer">
          {[company, services, areas].map((g) => (
            <div key={g.label}>
              <p className="ft-h">{g.label}</p>
              <ul>
                {g.children!.map((c) => <li key={c.to}><A to={c.to} className="ul">{c.label}</A></li>)}
              </ul>
            </div>
          ))}
          <div>
            <p className="ft-h">Clients</p>
            <ul>
              <li><A to="/request-a-quote" className="ul">Request a quote</A></li>
              <li><a href={JOBBER.hub} className="ul" rel="noopener">Client hub</a></li>
              <li><A to="/contact-us" className="ul">Contact us</A></li>
              <li><a href={SITE.social.homestars} className="ul" rel="noopener" target="_blank">HomeStars reviews</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="wrap">
        <ul className="ft-badges" aria-label="Accreditations">
          {BADGES.map((b) => (
            <li key={b.name}><a href={b.href} rel="noopener" target="_blank" title={b.name}><img src={asset(b.src)} alt={b.name} width={b.w} height={b.h} loading="lazy" /></a></li>
          ))}
          <li className="ft-aplus"><a href={BADGES[0].href} rel="noopener" target="_blank"><strong>A+</strong><span>BBB rating</span></a></li>
        </ul>
        <div className="ft-legal">
          <p>Copyright © {SITE.legal} 2026/2027.</p>
          <p><A to="/terms-of-use" className="ul">Terms of use</A><span aria-hidden="true"> / </span><A to="/privacy-policy" className="ul">Privacy policy</A></p>
        </div>
      </div>
    </footer>
  )
}
