// Live winter conditions for all named service areas; the main ticker and alerts stay specific to Peel. Runs in the browser only (static hosting):
//   Open-Meteo forecast API (no key, CORS *): current temp / feels-like / wind, hourly snowfall (cm), 1 past day + 3 days
//   Environment and Climate Change Canada, MSC GeoMet OGC API "weather-alerts" (CORS *): public alerts over Peel Region
// Cached 10 minutes in localStorage. Any failure -> null and the UI falls back to static copy (never an error message).
// Wording rule: this is a forecast/status readout. It never says crews are out; only "on standby".
import { useEffect, useState } from 'react'

import { CITIES } from '../data/site'
export const LOCATIONS = CITIES
export const WX_CITIES = CITIES.filter(c => c.kind === 'res')
export type Area = typeof LOCATIONS[number]['name']
export const nextDay = (c: CityWx) => +c.hours.slice(0, 24).reduce((n, h) => n + h.cm, 0).toFixed(2)
export const residential = (name: string) => WX_CITIES.some(c => c.name === name)
export type Hour = { t: string; cm: number; temp: number }
export type CityWx = { name: string; temp: number; feels: number; wind: number; gust: number; code: number; snowNow: number; last24: number; next48: number; hours: Hour[]; first: string | null }
export type Alert = { name: string; type: string; winter: boolean }
export type WxState = 'clear' | 'coming' | 'active' | 'warning'
export type Wx = { at: number; cities: CityWx[]; mapCities: CityWx[]; alerts: Alert[] | null; state: WxState }

const KEY = 'nsr.wx.v4.1'
const TTL = 10 * 60 * 1000
const OM = 'https://api.open-meteo.com/v1/forecast?latitude=' + LOCATIONS.map((c) => c.lat).join(',') + '&longitude=' + LOCATIONS.map((c) => c.lng).join(',') +
  '&current=temperature_2m,apparent_temperature,snowfall,wind_speed_10m,wind_gusts_10m,weather_code&hourly=snowfall,temperature_2m&past_days=1&forecast_days=3&timezone=America%2FToronto&wind_speed_unit=kmh'
const ECCC = 'https://api.weather.gc.ca/collections/weather-alerts/items?f=json&bbox=-80.15,43.47,-79.52,43.99&limit=100'
const SNOW_CODES = new Set([71, 73, 75, 77, 85, 86, 66, 67])
const WINTER = /snow|winter|blizzard|freezing|ice|squall|flash freeze|blowing/i

const get = async (url: string, ms = 7000): Promise<unknown> => {
  const c = new AbortController()
  const t = setTimeout(() => c.abort(), ms)
  try {
    const r = await fetch(url, { signal: c.signal, credentials: 'omit' })
    if (!r.ok) throw new Error(String(r.status))
    return await r.json()
  } finally { clearTimeout(t) }
}
const sum = (a: number[]) => a.reduce((s, v) => s + (Number.isFinite(v) ? v : 0), 0)
const r1 = (n: number) => Math.round(n * 10) / 10

type OmLoc = { current: { time: string; temperature_2m: number; apparent_temperature: number; snowfall: number; wind_speed_10m: number; wind_gusts_10m: number; weather_code: number }; hourly: { time: string[]; snowfall: number[]; temperature_2m: number[] } }

function city(name: string, d: OmLoc): CityWx {
  const h = d.hourly
  let i = 0
  for (let k = 0; k < h.time.length; k++) if (h.time[k] <= d.current.time) i = k
  if (h.snowfall.slice(i+1,i+49).length < 48 || h.snowfall.slice(i+1,i+49).some(v => !Number.isFinite(v))) throw new Error('Incomplete forecast')
  const hours = h.time.slice(i + 1, i + 49).map((t, k) => ({ t, cm: Math.max(0, h.snowfall[i + 1 + k] ?? 0), temp: h.temperature_2m[i + 1 + k] ?? 0 }))
  const first = hours.find((x) => x.cm >= 0.1)
  return {
    name, temp: d.current.temperature_2m, feels: d.current.apparent_temperature, wind: d.current.wind_speed_10m, gust: d.current.wind_gusts_10m,
    code: d.current.weather_code, snowNow: d.current.snowfall,
    last24: r1(sum(h.snowfall.slice(Math.max(0, i - 23), i + 1))), next48: +sum(hours.map((x) => x.cm)).toFixed(2), hours, first: first ? first.t : null,
  }
}

type Ring = number[][]
const inRing = (x: number, y: number, r: Ring) => {
  let inside = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}
const covers = (g: { type: string; coordinates: unknown } | null) => {
  if (!g) return false
  const polys = (g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []) as Ring[][]
  return polys.some((p) => WX_CITIES.some((c) => p[0] && inRing(c.lng, c.lat, p[0])))
}

async function alerts(): Promise<Alert[] | null> {
  try {
    const j = (await get(ECCC, 25000)) as { features?: { geometry: { type: string; coordinates: unknown } | null; properties: Record<string, string> }[] }
    const now = Date.now()
    const out: Alert[] = []
    for (const f of j.features ?? []) {
      const p = f.properties || {}
      const end = Date.parse(p.event_end_datetime || p.expiration_datetime || '')
      if (Number.isFinite(end) && end < now) continue
      if (!covers(f.geometry)) continue
      const name = String(p.alert_name_en || p.alert_short_name_en || '').trim()
      if (!name || out.some((a) => a.name === name)) continue
      out.push({ name, type: String(p.alert_type || ''), winter: WINTER.test(name) })
    }
    return out
  } catch { return null }
}

const stateOf = (cities: CityWx[], al: Alert[] | null): WxState => {
  const warn = (al ?? []).some((a) => a.winter && /warning|watch|advisory/.test(a.type))
  const active = cities.some((c) => c.snowNow > 0 || SNOW_CODES.has(c.code))
  const coming = cities.some((c) => c.next48 >= 0.5)
  return warn ? 'warning' : active ? 'active' : coming ? 'coming' : 'clear'
}

// Two phases: the Open-Meteo readout shows as soon as it lands; Environment Canada alerts (GeoMet can take 10 s+)
// merge in when they arrive. If GeoMet never answers, the readout simply stays "Open-Meteo forecast".
let current: Wx | null | undefined
let started = false
const subs = new Set<(w: Wx | null) => void>()
const emit = (w: Wx | null) => { current = w; subs.forEach((f) => f(w)) }
const save = (w: Wx) => { try { localStorage.setItem(KEY, JSON.stringify(w)) } catch { /* ignore */ } }

async function start() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || 'null') as Wx | null
    if (c && Date.now() - c.at < TTL && c.mapCities?.length === LOCATIONS.length) { emit(c); if (c.alerts) return }
  } catch { /* private mode / bad cache */ }
  let wx = current && Date.now() - current.at < TTL ? current : null
  if (!wx) {
    try {
      const list = (await get(OM)) as OmLoc[]
      if (!Array.isArray(list) || list.length !== LOCATIONS.length) return emit(null)
      const mapCities = list.map((d, i) => city(LOCATIONS[i].name, d))
      const cities = mapCities.filter(c => residential(c.name))
      if (mapCities.some((c) => !Number.isFinite(c.temp))) return emit(null)
      wx = { at: Date.now(), cities, mapCities, alerts: null, state: stateOf(cities, null) }
      save(wx)
      emit(wx)
    } catch { return emit(null) }
  }
  // GeoMet is slow (often 10 s+). Start it once the page has settled so it never competes with first load.
  await new Promise((r) => setTimeout(r, 5000))
  const al = await alerts()
  if (al && wx) { const next: Wx = { ...wx, alerts: al, state: stateOf(wx.cities, al) }; save(next); emit(next) }
}

/** undefined = still loading, null = unavailable (show the static fallback), Wx = live. */
export function useWeather(): Wx | null | undefined {
  const [wx, setWx] = useState<Wx | null | undefined>(current)
  useEffect(() => {
    subs.add(setWx)
    if (current !== undefined) setWx(current)
    if (!started) {
      started = true
      void start()
      window.setInterval(() => { if (!document.hidden && subs.size) void start() }, TTL)
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && (!current || Date.now() - current.at >= TTL)) void start()
      })
    }
    return () => { subs.delete(setWx) }
  }, [])
  return wx
}

// ---------- wording ----------
export const deg = (n: number) => `${n < -0.49 ? '\u2212' : ''}${Math.abs(Math.round(n))}\u00b0C`
export const cm = (n: number) => (n > 0 && n < 0.1 ? 'trace' : `${n >= 10 ? Math.round(n) : r1(n)} cm`)
export const stamp = (at: number) => new Intl.DateTimeFormat('en-CA', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Toronto' }).format(at) + ' ET'
/** '2026-12-21T21:00' (Toronto local) -> 'Monday around 9 PM' / 'tonight around 9 PM' */
export function when(t: string, at: number): string {
  const [d, hm] = t.split('T')
  const h = Number(hm.slice(0, 2))
  const hour = `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? 'AM' : 'PM'}`
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto' }).format(at)
  if (d === today) return `${h >= 18 ? 'tonight' : 'today'} around ${hour}`
  const day = new Intl.DateTimeFormat('en-CA', { weekday: 'long', timeZone: 'UTC' }).format(new Date(d + 'T12:00:00Z'))
  return `${day} around ${hour}`
}
export const SOURCE = (w: Wx) => (w.alerts ? 'Open-Meteo forecast and Environment Canada alerts' : 'Open-Meteo forecast')

export function headline(w: Wx): { title: string; line: string; alert: string | null } {
  const top = [...w.cities].sort((a, b) => b.next48 - a.next48)[0]
  const al = (w.alerts ?? []).find((a) => a.winter && /warning|watch|advisory/.test(a.type)) ?? (w.alerts ?? []).find((a) => a.winter) ?? null
  const alert = al ? al.name.charAt(0).toUpperCase() + al.name.slice(1) : null
  const standby = 'Our crews are on standby.'
  if (w.state === 'warning' && alert) return { title: `${alert} in effect for Peel Region.`, line: `${top.next48 >= 0.5 ? `${cm(top.next48)} of snow forecast in ${top.name} over the next 48 hours. ` : ''}${standby}`, alert }
  if (w.state === 'active') {
    const where = w.cities.filter((c) => c.snowNow > 0 || SNOW_CODES.has(c.code)).map((c) => c.name)
    return { title: `Snow is falling in ${where.length === 3 ? 'Peel Region' : where.join(' and ')}.`, line: `${top.next48 >= 0.5 ? `Another ${cm(top.next48)} forecast in ${top.name} over the next 48 hours. ` : ''}${standby}`, alert }
  }
  if (w.state === 'coming') return { title: `${cm(top.next48)} of snow on the way for ${top.name}.`, line: `${top.first ? `Forecast to start ${when(top.first, w.at)}. ` : ''}${standby}`, alert }
  return { title: top.next48>0 ? 'Light snow in the next 48 hours.' : 'No snow in the next 48 hours.', line: 'Crews stay on standby all winter, day and night.', alert }
}

/** One-line status for the hero bar. */
export function ticker(w: Wx): string[] {
  const b = w.cities[0]
  const top = [...w.cities].sort((a, b2) => b2.next48 - a.next48)[0]
  const snow = w.state === 'clear' ? (top.next48>0 ? 'light snow within 48 h' : 'no snow within 48 h') : top.next48 >= 0.5 ? `${cm(top.next48)} expected${top.first ? ` from ${when(top.first, w.at)}` : ''}${top.name !== b.name ? ` in ${top.name}` : ''}` : w.state==='warning' ? 'check weather alerts' : 'light snow now'
  return [`${b.name} ${deg(b.temp)}`, `feels like ${deg(b.feels)}`, snow, 'crews on standby']
}