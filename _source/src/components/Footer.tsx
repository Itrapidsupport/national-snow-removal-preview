import A from './A'
import { SITE } from '../data/site'
import { SERVICES } from '../data/services'
import { asset } from '../lib/env'

export default function Footer() {
  return (
    <footer className="night relative">
      <div className="wrap pt-20 pb-10 md:pt-28">
        <p className="meta text-white/60">Questions, quotes, or a storm on the way</p>
        <a href={SITE.phoneHref} className="d1 mt-3 block tabular-nums text-white hover:text-beacon transition-colors duration-300">{SITE.phoneShort}</a>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-white/80">
          <a href={`mailto:${SITE.email}`} className="ul">{SITE.email}</a>
          <a href={SITE.mapsUrl} className="ul" rel="noopener" target="_blank">{SITE.street}, {SITE.city}, {SITE.regionLong} {SITE.postal}</a>
        </div>
        <hr className="rule mt-16" />
        <div className="grid12 mt-10 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <img src={asset('brand/logo-white.svg')} alt="National Snow Removal" width={501} height={120} loading="lazy" className="h-10 w-auto" />
            <p className="mt-5 max-w-[34ch] text-white/70">Snow removal and ice management from Brampton since {SITE.since}. Residential in Peel Region, commercial across the GTA.</p>
          </div>
          {SERVICES.map((s) => (
            <div key={s.kind} className="col-span-6 md:col-span-2">
              <p className="font-[650] text-white">{s.name}</p>
              <ul className="mt-3 space-y-2 text-[0.95rem] text-white/70">
                {s.cities.map((c) => <li key={c}><A to={s.slug(c)} className="ul hover:text-white">{c}</A></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-white/70">
          <A to="/about-us" className="ul hover:text-white">About us</A>
          <A to="/service-areas" className="ul hover:text-white">Service areas</A>
          <A to="/products" className="ul hover:text-white">Equipment and products</A>
          <A to="/faq" className="ul hover:text-white">Questions</A>
          <A to="/request-a-quote" className="ul hover:text-white">Request a quote</A>
          <A to="/client-hub" className="ul hover:text-white">Client hub</A>
          <a href={SITE.social.facebook} className="ul hover:text-white" rel="noopener" target="_blank">Facebook</a>
          <a href={SITE.social.instagram} className="ul hover:text-white" rel="noopener" target="_blank">Instagram</a>
        </div>
        <p className="wordmark mt-16" aria-hidden="true">National Snow<span>.</span></p>
        <hr className="rule mt-8" />
        <div className="mt-6 flex flex-wrap justify-between gap-4 text-[0.875rem] text-white/60">
          <p>Copyright © {SITE.legal} 2026/2027. <A to="/terms-of-use" className="ul">Terms</A> <span aria-hidden="true">/</span> <A to="/privacy-policy" className="ul">Privacy policy</A></p>
          <p>Design preview prepared by IT Rapid Support. Not the live site; forms do not send.</p>
        </div>
      </div>
    </footer>
  )
}
