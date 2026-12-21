import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import A from './A'
import MobileMenu from './MobileMenu'
import { CREW_APP, NAV, SITE, type NavItem } from '../data/site'
import { DEFAULT_STATUS, STATUS_API, type StatusMsg, type StatusTone } from '../data/nsr'
import { asset, prefersReduced } from '../lib/env'
import { deg, useWeather } from '../lib/weather'

type Icon = 'sun' | 'moon' | 'cloud' | 'snow' | 'rain' | 'fog' | 'storm'
/** WMO weather code -> plain label + icon. Night = before 7 AM / after 5 PM Toronto time. */
export function sky(code: number): { label: string; icon: Icon } {
  const h = Number(new Intl.DateTimeFormat('en-CA', { hour: 'numeric', hour12: false, timeZone: 'America/Toronto' }).format(Date.now()))
  const night = h >= 17 || h < 7
  if (code === 0 || code === 1) return { label: code === 0 ? 'Clear' : 'Mostly clear', icon: night ? 'moon' : 'sun' }
  if (code === 2) return { label: 'Partly cloudy', icon: 'cloud' }
  if (code === 3) return { label: 'Cloudy', icon: 'cloud' }
  if (code === 45 || code === 48) return { label: 'Fog', icon: 'fog' }
  if (code === 56 || code === 57 || code === 66 || code === 67) return { label: 'Freezing rain', icon: 'rain' }
  if (code >= 51 && code <= 55) return { label: 'Drizzle', icon: 'rain' }
  if ((code >= 61 && code <= 65) || (code >= 80 && code <= 82)) return { label: 'Rain', icon: 'rain' }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: 'Snowy', icon: 'snow' }
  if (code >= 95) return { label: 'Storms', icon: 'storm' }
  return { label: 'Cloudy', icon: 'cloud' }
}

const CLOUD = 'M7 14.2h10.2a4.1 4.1 0 0 0 .6-8.2A5.8 5.8 0 0 0 6.3 7.1 3.6 3.6 0 0 0 7 14.2Z'
/** Animated sky icon: flakes fall, drops slant, rays turn, clouds drift, the moon glows. Still under reduced motion. */
export function SkyIcon({ icon, className = 'nh-wx-ico' }: { icon: Icon; className?: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg className={`${className} sky sky--${icon}`} width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      {icon === 'sun' ? <g {...p}><circle cx="12" cy="12" r="4.2" /><g className="sky-rays"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5" /></g></g> : null}
      {icon === 'moon' ? <g {...p}><path className="sky-moon" d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z" /><path className="sky-star" d="M18 4.2v2.4M16.8 5.4h2.4" strokeWidth="1.2" /></g> : null}
      {icon === 'cloud' ? <g {...p}><path className="sky-cloud" d="M7 18.5h10.2a4.3 4.3 0 0 0 .6-8.56A6 6 0 0 0 6.3 11.1 3.7 3.7 0 0 0 7 18.5Z" /></g> : null}
      {icon === 'fog' ? <g {...p}><path d={CLOUD} /><path className="sky-fog" d="M4 18h16M6 21h12" /></g> : null}
      {icon === 'snow' ? <g {...p}><path d={CLOUD} /><g strokeWidth="1.3"><path className="sky-f sky-f1" d="M8 17.2v3.6M6.4 18.1l3.2 1.8M6.4 19.9l3.2-1.8" /><path className="sky-f sky-f2" d="M16 17.2v3.6M14.4 18.1l3.2 1.8M14.4 19.9l3.2-1.8" /></g></g> : null}
      {icon === 'rain' ? <g {...p}><path d={CLOUD} /><path className="sky-d sky-d1" d="m8.5 17-1 3" /><path className="sky-d sky-d2" d="m12.5 17-1 3" /><path className="sky-d sky-d3" d="m16.5 17-1 3" /></g> : null}
      {icon === 'storm' ? <g {...p}><path d={CLOUD} /><path className="sky-bolt" d="m12.5 15.5-2 3.3h3l-2 3.2" /></g> : null}
    </svg>
  )
}

/** Six-arm snowflake (the logo mark's shape). */
function Flake({ className = '' }: { className?: string }) {
  return (
    <svg className={`nh-flake ${className}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" />
      <path d="M9.6 3.6 12 5.8l2.4-2.2M9.6 20.4 12 18.2l2.4 2.2M4.1 10.4l3-.9-.6-3.1M19.9 13.6l-3 .9.6 3.1M4.1 13.6l3 .9-.6 3.1M19.9 10.4l-3-.9.6-3.1" />
    </svg>
  )
}
function ToneIcon({ tone }: { tone: StatusTone }) {
  const p = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, className: 'nh-tone' }
  if (tone === 'storm') return <svg {...p}><path d={CLOUD} /><path d="m12.5 15.5-2 3.3h3l-2 3.2" /></svg>
  if (tone === 'schedule') return <svg {...p}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3" /></svg>
  if (tone === 'info') return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></svg>
  return <Flake className="nh-tone" />
}

/** Current Brampton reading. Empty frame while loading; removed if the forecast fails. */
function WeatherTile() {
  const wx = useWeather()
  if (wx === null) return null
  const c = wx?.cities[0]
  const s = c ? sky(c.code) : null
  return (
    <div className={`nh-wx ${c ? 'is-on' : ''}`} aria-hidden={c ? undefined : true}>
      {c && s ? (
        <>
          <SkyIcon icon={s.icon} />
          <p className="nh-wx-txt">
            <span className="sr-only">{c.name} now: </span>
            <span className="nh-wx-temp">{deg(c.temp).replace('C', '')}<span className="sr-only">C, </span></span>
            <span className="nh-wx-cond">{s.label}</span>
          </p>
        </>
      ) : null}
    </div>
  )
}

const KEY = 'nsr.status.v1'
/** Office-edited messages (STATUS_API) with the built-in defaults as server HTML and fallback. */
function useStatus(): StatusMsg[] {
  const [msgs, setMsgs] = useState<StatusMsg[]>(DEFAULT_STATUS)
  useEffect(() => {
    let dead = false
    const ok = (v: unknown): v is StatusMsg[] => Array.isArray(v) && v.length > 0 && v.length <= 6 && v.every((m) => m && typeof m.text === 'string' && m.text.length <= 160)
    try {
      const c = JSON.parse(sessionStorage.getItem(KEY) || 'null')
      if (c && Date.now() - c.at < 120000 && ok(c.m)) { setMsgs(c.m); return }
    } catch { /* ignore */ }
    const go = () => {
      fetch(STATUS_API, { credentials: 'omit', signal: AbortSignal.timeout(5000) })
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          if (dead || !j || !ok(j.messages)) return
          setMsgs(j.messages)
          try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), m: j.messages })) } catch { /* ignore */ }
        })
        .catch(() => {})
    }
    const t = window.setTimeout(go, 600)
    return () => { dead = true; clearTimeout(t) }
  }, [])
  return msgs
}

const internal = (link: string) => link.startsWith('/')
function StatusBar() {
  const msgs = useStatus()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hold, setHold] = useState(false)
  const [still, setStill] = useState(false)
  const [tick, setTick] = useState(0)
  useEffect(() => setStill(prefersReduced()), [])
  useEffect(() => { if (i >= msgs.length) setI(0) }, [msgs, i])
  const m = msgs[Math.min(i, msgs.length - 1)]
  // Long messages slide sideways once (there and back) instead of being cut; the bar waits for the slide before rotating.
  const clip = useRef<HTMLSpanElement>(null)
  const [slide, setSlide] = useState(0)
  const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect
  useIso(() => {
    const c = clip.current, t = c?.firstElementChild as HTMLElement | null
    if (!c || !t) return
    const measure = () => setSlide(Math.max(0, Math.ceil(t.scrollWidth - c.clientWidth)))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(c)
    return () => ro.disconnect()
  }, [m.text])
  useEffect(() => {
    if (msgs.length < 2 || paused || hold || still) return
    const wait = Math.max(6500, (Math.max(3, slide / 45) * 2 + 4.5) * 1000)
    const t = window.setTimeout(() => { if (!document.hidden) setI((x) => (x + 1) % msgs.length); else setTick((n) => n + 1) }, wait)
    return () => clearTimeout(t)
  }, [msgs.length, paused, hold, still, i, slide, tick])
  const dur = Math.max(3, slide / 45)
  const body = (
    <>
      <ToneIcon tone={m.tone} />
      <span ref={clip} className={`nh-status-clip ${slide > 2 && !still ? 'marquee is-long' : ''}`} style={slide > 2 ? { ['--shift' as string]: `-${slide}px`, ['--dur' as string]: `${dur}s` } : undefined}>
        <span className="nh-status-txt" title={m.text}>{m.text}</span>
      </span>
    </>
  )
  const stop = paused || still
  return (
    <div className="nh-status" role="region" aria-label="Latest updates" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="nh-status-msg" key={i + m.text} aria-live={stop ? 'polite' : 'off'}>
        {m.link ? (internal(m.link) ? <A to={m.link} className="nh-status-link">{body}</A> : <a href={m.link} className="nh-status-link" rel="noopener">{body}</a>) : <p className="nh-status-link">{body}</p>}
      </div>
      {msgs.length > 1 ? (
        <div className="nh-status-ctl">
          <span className="nh-status-n" aria-hidden="true">{Math.min(i, msgs.length - 1) + 1}/{msgs.length}</span>
          {still ? (
            <button type="button" className="nh-status-btn" aria-label="Next update" onClick={() => setI((x) => (x + 1) % msgs.length)}>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          ) : (
            <button type="button" className="nh-status-btn" aria-label={paused ? 'Play updates' : 'Pause updates'} aria-pressed={paused} onClick={() => setPaused((x) => !x)}>
              {paused ? <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5Z" fill="currentColor" /></svg>
                : <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" fill="currentColor" /></svg>}
            </button>
          )}
        </div>
      ) : null}
    </div>
  )
}

/** Desktop menu (from 1240px): three dropdowns + Client hub. Click or hover opens; Escape / outside click closes. */
function DesktopNav() {
  const [open, setOpen] = useState('')
  const ref = useRef<HTMLElement>(null)
  const { pathname, hash } = useLocation()
  useEffect(() => setOpen(''), [pathname, hash])
  useEffect(() => {
    if (!open) return
    const out = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen('') }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { const b = ref.current?.querySelector<HTMLButtonElement>(`[data-menu="${open}"]`); setOpen(''); b?.focus() } }
    document.addEventListener('pointerdown', out)
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', key) }
  }, [open])
  const fine = useCallback(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches, [])
  return (
    <nav ref={ref} className="nh-nav" aria-label="Main">
      <ul>
        {NAV.map((n: NavItem) => n.children ? (
          <li key={n.label} onMouseEnter={() => fine() && setOpen(n.label)} onMouseLeave={() => fine() && setOpen('')}>
            <button type="button" data-menu={n.label} className="nh-nav-top" aria-expanded={open === n.label} aria-controls={`dd-${n.to.slice(1)}`} onClick={() => setOpen(open === n.label ? '' : n.label)}>
              {n.label}
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
            <div id={`dd-${n.to.slice(1)}`} className="nh-dd" hidden={open !== n.label}>
              <ul>
                {n.children.map((c) => (
                  <li key={c.to}>
                    <A to={c.to} className="nh-dd-link">
                      <span>{c.label}</span>
                      {c.note ? <small>{c.note}</small> : null}
                    </A>
                    {c.sub ? (
                      <ul className="nh-dd-sub">
                        {c.sub.map((s) => <li key={s.to}><A to={s.to} className="nh-dd-sublink">{s.label}</A></li>)}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
              <A to={n.to} className="nh-dd-all">{n.label === 'Company info' ? 'About National Snow Removal' : n.label === 'Services' ? 'All services' : 'Map of all service areas'}</A>
            </div>
          </li>
        ) : (
          <li key={n.label}>
            <a href={n.to} className="nh-nav-top" rel="noopener">
              {n.label}
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2.5h5.5V8M9.5 2.5 3 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Two-row header after NSR's own site, retoned to the logo blue: weather tile + live status bar, then menu, logo and actions. */
export default function Header() {
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const last = useRef(0)
  useEffect(() => {
    const on = () => {
      const y = window.scrollY
      setHidden(y > 420 && y > last.current + 2)
      if (y < last.current - 2) setHidden(false)
      last.current = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  return (
    <header data-header className={`nh ${hidden && !open ? 'nh--hidden' : ''}`}>
      <div className="nh-panel">
        <div className="nh-row nh-top">
          <WeatherTile />
          <StatusBar />
        </div>
        <div className="nh-row nh-main">
          <button type="button" className="nh-burger" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" aria-haspopup="dialog" onClick={() => setOpen(true)}>
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h16M4 12h16M4 17.5h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
          <A to="/" className="nh-logo" aria-label="National Snow Removal home">
            <img src={asset('brand/logo-white.svg')} alt="" width={501} height={120} />
          </A>
          <DesktopNav />
          <div className="nh-actions">
            <A to="/request-a-quote" className="nh-btn nh-quote"><span className="nh-quote-full">Request a Quote</span><span className="nh-quote-short">Quote</span></A>
            <a href={SITE.phoneHref} className="nh-btn nh-phone" aria-label={`Call ${SITE.phone}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" /></svg>
              <span className="nh-phone-num" aria-hidden="true">{SITE.phone}</span>
            </a>
            <a href={CREW_APP} className="nh-acct" aria-label="Crew and office sign-in">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="16" cy="16" r="14" /><circle cx="16" cy="13" r="4.6" /><path d="M7.4 25.4c1.9-3.5 5-5.3 8.6-5.3s6.7 1.8 8.6 5.3" strokeLinecap="round" /></svg>
            </a>
          </div>
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}
