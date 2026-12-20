import A from './A'
import map from '../data/map.json'
import { asset } from '../lib/env'

/**
 * Where NSR works, on a real map: OpenStreetMap data (OpenFreeMap vector tiles) rendered with MapLibre GL at build
 * time (scripts/map.cjs), recoloured to the site palette, with the Brampton / Mississauga / Caledon municipal
 * boundaries filled in NSR blue. Markers are HTML on top, placed from the same projection (src/data/map.json).
 * Two crops: wide (desktop/tablet) and tall (phones).
 */
type Pts = Record<string, number[]>
const RES: Record<string, string> = { Brampton: '/residential', Mississauga: '/residential-snow-removal-services-in-mississauga', Caledon: '/residential-snow-removal-services-in-caledon' }
const COM = ['Toronto', 'Etobicoke', 'Vaughan', 'Woodbridge', 'North York']
const SIDE: Record<string, string> = { Brampton: 'l', Mississauga: 'l', Caledon: 'r', Toronto: 'b', Etobicoke: 'b', Vaughan: 'r', Woodbridge: 'r', 'North York': 't' }
const set = (tag: string, ws: number[], ext: string) => ws.map((w) => `${asset(`img/map-${tag}-${w}.${ext}`)} ${w}w`).join(', ')

function Pins({ pts, className }: { pts: Pts; className: string }) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      {Object.keys(RES).map((c) => (
        <A key={c} to={RES[c]} className={`map-pin map-pin--res map-pin--${SIDE[c]}`} style={{ left: `${pts[c][0]}%`, top: `${pts[c][1]}%` }}>
          <span className="dot" aria-hidden="true" /><span className="lbl">{c}<small>Homes and commercial</small></span>
        </A>
      ))}
      {COM.map((c) => (
        <span key={c} className={`map-pin map-pin--com map-pin--${SIDE[c]}`} style={{ left: `${pts[c][0]}%`, top: `${pts[c][1]}%` }}>
          <span className="dot" aria-hidden="true" /><span className="lbl">{c}</span>
        </span>
      ))}
      <span className="map-pin map-pin--hq map-pin--b" style={{ left: `${pts.HQ[0]}%`, top: `${pts.HQ[1]}%` }}>
        <span className="dot" aria-hidden="true" /><span className="lbl">Our yard</span>
      </span>
    </div>
  )
}

export default function GtaMap({ className = '' }: { className?: string }) {
  const m = map as unknown as { wide: { pts: Pts }; tall: { pts: Pts } }
  return (
    <figure className={`map-wrap m-0 ${className}`}>
      <div className="map-frame relative overflow-hidden bg-asphalt">
        <picture>
          <source media="(max-width: 767px)" type="image/avif" srcSet={set('tall', [640, 900, 1800], 'avif')} sizes="100vw" />
          <source media="(max-width: 767px)" type="image/webp" srcSet={set('tall', [640, 900, 1800], 'webp')} sizes="100vw" />
          <source type="image/avif" srcSet={set('wide', [960, 1600, 2400, 3200], 'avif')} sizes="(min-width: 1024px) 66vw, 100vw" />
          <img src={asset('img/map-wide-1600.webp')} srcSet={set('wide', [960, 1600, 2400, 3200], 'webp')} sizes="(min-width: 1024px) 66vw, 100vw" width={1600} height={1000} loading="lazy" decoding="async"
            alt="Map of the western Greater Toronto Area. Brampton, Mississauga and Caledon are shaded: National Snow Removal clears homes and commercial sites there, and commercial sites in Toronto, Etobicoke, Vaughan, Woodbridge and North York." className="map-img block h-full w-full object-cover" />
        </picture>
        <Pins pts={m.wide.pts} className="hidden md:block" />
        <Pins pts={m.tall.pts} className="md:hidden" />
      </div>
      <figcaption className="map-cap meta mt-4 flex flex-wrap gap-x-6 gap-y-2">
        <span className="inline-flex items-center gap-2"><span className="inline-block h-3 w-3 bg-blue/60 ring-1 ring-[#58aede]" aria-hidden="true" />Homes and commercial</span>
        <span className="inline-flex items-center gap-2"><span className="inline-block h-2 w-2 rounded-full bg-white ring-2 ring-white/30" aria-hidden="true" />Commercial</span>
        <span className="inline-flex items-center gap-2"><span className="inline-block h-2.5 w-2.5 bg-beacon" aria-hidden="true" />Yard, Intermodal Drive (approximate)</span>
        <span className="md:ml-auto">Map data © OpenStreetMap contributors, OpenFreeMap</span>
      </figcaption>
    </figure>
  )
}
