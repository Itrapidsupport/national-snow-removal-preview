import { asset } from './env'
import { LOCATIONS, residential, type Area } from './weather'
import type { FeatureCollection, Polygon, Point } from 'geojson'

export type Coords = [number, number]
export type Coverage = FeatureCollection<Polygon | Point, { name: string; region: boolean; home: boolean }>
export type Match = { point: Coords; area: Area; text: string; other: boolean; outside: boolean }
let boundaries: Promise<Coverage> | undefined
export function loadCoverage() {
  return (boundaries ??= fetch(asset('coverage.geojson'))
    .then((r) => {
      if (!r.ok) throw Error()
      return r.json() as Promise<Coverage>
    })
    .catch((e) => {
      boundaries = undefined
      throw e
    }))
}
function inRing([x, y]: Coords, ring: number[][]) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i],
      [c, d] = ring[j]
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) inside = !inside
  }
  return inside
}
export function classify(data: Coverage, point: Coords, wood: boolean, label: string): Match {
  // Districts come last in the data, so a hit in Etobicoke beats its parent Toronto.
  const hit = [...data.features]
    .reverse()
    .find(
      ({ geometry: g }) =>
        g.type === 'Polygon' &&
        inRing(point, g.coordinates[0]) &&
        !g.coordinates.slice(1).some((r) => inRing(point, r)),
    )
  const rad = Math.PI / 180
  const dist = (c: (typeof LOCATIONS)[number]) =>
    Math.sin(((point[1] - c.lat) * rad) / 2) ** 2 +
    Math.cos(point[1] * rad) * Math.cos(c.lat * rad) * Math.sin(((point[0] - c.lng) * rad) / 2) ** 2
  const nearest = LOCATIONS.reduce((a, b) => (dist(a) < dist(b) ? a : b)).name
  const name = hit?.properties.name,
    other = !!hit?.properties.region
  const area = wood && name === 'Vaughan' ? 'Woodbridge' : (LOCATIONS.find((c) => c.name === name)?.name ?? nearest)
  const answer = !hit
    ? `No, outside the GTA. Nearest mapped area: ${nearest}.`
    : other
      ? `Yes, commercial service in ${name} Region. Nearest mapped area: ${nearest}.`
      : `Yes, ${residential(area) ? 'homes and commercial properties' : 'commercial properties only'} in ${area}.`
  return { area, point, text: `${label} — ${answer}`, other, outside: !hit }
}
const cache = new Map<string, Match>()
let nextAllowed = 0
export async function searchArea(raw: string): Promise<Match | null> {
  const query = raw.trim(),
    key = query.toUpperCase(),
    postal = key.replace(/\s+/g, '')
  const prior = cache.get(key)
  if (prior) return prior
  const data = await loadCoverage()
  let result: Match
  if (/^(L\d|M[1-9])[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTVXY]\d$/.test(postal)) {
    const rows = await fetch(asset(`postal/${postal.slice(0, 2)}.json`)).then((r) => r.json())
    const row = Object.hasOwn(rows, postal.slice(2)) && rows[postal.slice(2)]
    if (!row) return null
    result = classify(
      data,
      [row[0], row[1]],
      row[2] === 'Woodbridge',
      `${postal.slice(0, 3)} ${postal.slice(3)} (approx.)`,
    )
  } else {
    // Only explicit submits, never autocomplete. No persistence of addresses or coordinates.
    if (Date.now() < nextAllowed) throw Error('slow')
    nextAllowed = Date.now() + 1500
    const params = new URLSearchParams({
      q: query,
      format: 'jsonv2',
      limit: '1',
      countrycodes: 'ca',
      addressdetails: '1',
      viewbox: '-80.2,44.3,-78.6,43.3',
    })
    const r = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, {
      credentials: 'omit',
      referrerPolicy: 'origin',
      signal: AbortSignal.timeout(9000),
    })
    if (!r.ok) throw Error()
    const [item] = await r.json()
    if (!item || item.place_rank < 12) return null
    const point: Coords = [Number(item.lon), Number(item.lat)]
    if (!point.every(Number.isFinite)) return null
    const addr = item.address ?? {}
    const label = [
      [addr.house_number, addr.road].filter(Boolean).join(' '),
      addr.city || addr.town || addr.village || item.name,
      addr.state,
    ]
      .filter(Boolean)
      .join(', ')
    result = classify(data, point, /Woodbridge/i.test(item.display_name), label || item.display_name)
  }
  cache.set(key, result)
  return result
}
