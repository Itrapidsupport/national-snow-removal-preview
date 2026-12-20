import A from './A'
import { CITIES, HQ } from '../data/site'

/**
 * Dispatch-style schematic of where NSR works: cities at real lat/long, the 400-series highways crews drive
 * (simplified from real coordinates), Lake Ontario hatched. Equirectangular, cos(lat) corrected.
 */
const BOX = { w: 1000, h: 726, lng0: -80.0, lng1: -79.2, lat0: 43.92, lat1: 43.5 }
const proj = (lat: number, lng: number) => [((lng - BOX.lng0) / (BOX.lng1 - BOX.lng0)) * BOX.w, ((BOX.lat0 - lat) / (BOX.lat0 - BOX.lat1)) * BOX.h] as const
const line = (pts: [number, number][]) => 'M' + pts.map(([la, ln]) => proj(la, ln).map((v) => v.toFixed(1)).join(',')).join(' L')
const SHORE: [number, number][] = [[43.5, -79.69], [43.54, -79.61], [43.58, -79.54], [43.6, -79.5], [43.625, -79.47], [43.635, -79.4], [43.63, -79.36], [43.66, -79.3], [43.69, -79.25], [43.72, -79.2]]
const HWY: { n: string; pts: [number, number][]; at: number }[] = [
  { n: '401', pts: [[43.52, -79.9], [43.6, -79.75], [43.645, -79.66], [43.68, -79.59], [43.71, -79.53], [43.725, -79.46], [43.745, -79.4], [43.77, -79.3], [43.79, -79.2]], at: 1 },
  { n: '407', pts: [[43.55, -79.94], [43.6, -79.82], [43.64, -79.74], [43.7, -79.64], [43.76, -79.55], [43.8, -79.45], [43.84, -79.33], [43.87, -79.2]], at: 2 },
  { n: '410', pts: [[43.64, -79.69], [43.69, -79.7], [43.73, -79.73], [43.79, -79.79], [43.86, -79.83]], at: 3 },
  { n: '427', pts: [[43.62, -79.55], [43.68, -79.59], [43.74, -79.61], [43.8, -79.63]], at: 2 },
  { n: '400', pts: [[43.72, -79.53], [43.79, -79.53], [43.86, -79.54], [43.92, -79.56]], at: 2 },
]
const LINKS: Record<string, string> = { Brampton: '/residential', Mississauga: '/residential-snow-removal-services-in-mississauga', Caledon: '/residential-snow-removal-services-in-caledon' }

export default function AreaMap() {
  const shore = SHORE.map(([la, ln]) => proj(la, ln))
  const lake = `M${shore.map((p) => p.join(',')).join(' L')} L${BOX.w},${BOX.h} L${shore[0][0]},${BOX.h} Z`
  const hq = proj(HQ.lat, HQ.lng)
  return (
    <figure className="map-wrap relative m-0">
      <svg viewBox={`0 0 ${BOX.w} ${BOX.h}`} className="block h-auto w-full" role="img" aria-labelledby="map-t">
        <title id="map-t">Map of National Snow Removal service areas: residential in Brampton, Mississauga and Caledon; commercial across the GTA</title>
        <defs>
          <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="7" stroke="#b9c3c8" strokeWidth="1" /></pattern>
        </defs>
        <rect x="0.5" y="0.5" width={BOX.w - 1} height={BOX.h - 1} fill="none" stroke="#d5dbde" />
        <path d={lake} fill="url(#hatch)" />
        <text x={shore[6][0] + 40} y={BOX.h - 30} fill="#56626a" style={{ font: '500 15px var(--font-sans)', letterSpacing: '0.04em' }}>Lake Ontario</text>
        {HWY.map((h) => {
          const [x, y] = proj(...h.pts[h.at])
          return (
            <g key={h.n}>
              <path d={line(h.pts)} fill="none" stroke="#9aa5ab" strokeWidth="2" strokeLinejoin="round" />
              <g transform={`translate(${x - 17},${y - 10})`}><rect width="34" height="20" rx="3" fill="#fff" stroke="#9aa5ab" /><text x="17" y="14.5" textAnchor="middle" fill="#56626a" style={{ font: '650 12px var(--font-sans)' }}>{h.n}</text></g>
            </g>
          )
        })}
        {CITIES.map((c) => {
          const [x, y] = proj(c.lat, c.lng)
          const res = c.kind === 'res'
          const label = (
            <g>
              {res ? <circle cx={x} cy={y} r="16" fill="none" stroke="#1c74a4" strokeWidth="2" /> : null}
              <circle cx={x} cy={y} r={res ? 7 : 5} fill={res ? '#1c74a4' : '#1b2125'} />
              <text x={x + (res ? 24 : 12)} y={y + (res ? 10 : 7)} fill="#1b2125" stroke="#fff" strokeWidth="5" paintOrder="stroke" style={{ font: `${res ? 700 : 560} ${res ? 30 : 22}px var(--font-sans)` }}>{c.name}</text>
            </g>
          )
          return <g key={c.name} className="map-city">{LINKS[c.name] ? <A to={LINKS[c.name]} className="map-link">{label}</A> : label}</g>
        })}
        <g>
          <rect x={hq[0] - 7} y={hq[1] - 7} width="14" height="14" fill="#f0a020" stroke="#1b2125" strokeWidth="2" />
          <text x={hq[0] + 14} y={hq[1] + 26} fill="#56626a" stroke="#fff" strokeWidth="4" paintOrder="stroke" style={{ font: '560 14px var(--font-sans)' }}>Yard, Intermodal Dr.</text>
        </g>
      </svg>
      <figcaption className="meta mt-4 flex flex-wrap gap-x-6 gap-y-2 text-mute">
        <span className="inline-flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-full bg-blue" aria-hidden="true" />Residential and commercial</span>
        <span className="inline-flex items-center gap-2"><span className="inline-block h-2.5 w-2.5 rounded-full bg-asphalt" aria-hidden="true" />Commercial</span>
        <span className="inline-flex items-center gap-2"><span className="inline-block h-3 w-3 bg-beacon ring-2 ring-asphalt" aria-hidden="true" />Our yard</span>
        <span>Schematic: highways simplified</span>
      </figcaption>
    </figure>
  )
}
