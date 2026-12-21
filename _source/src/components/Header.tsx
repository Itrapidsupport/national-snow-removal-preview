import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import A from './A'
import MobileMenu from './MobileMenu'
import { CREW_APP, SITE } from '../data/site'
import { asset } from '../lib/env'
import { deg, useWeather } from '../lib/weather'

type Icon = 'sun' | 'moon' | 'cloud' | 'snow' | 'rain' | 'fog' | 'storm'
/** WMO weather code -> plain label + icon. */
function sky(code: number): { label: string; icon: Icon } {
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
function SkyIcon({ icon }: { icon: Icon }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg className="nh-wx-ico" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      {icon === 'sun' ? <g {...p}><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5" /></g> : null}
      {icon === 'moon' ? <path {...p} d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z" /> : null}
      {icon === 'cloud' ? <path {...p} d="M7 18.5h10.2a4.3 4.3 0 0 0 .6-8.56A6 6 0 0 0 6.3 11.1 3.7 3.7 0 0 0 7 18.5Z" /> : null}
      {icon === 'fog' ? <g {...p}><path d={CLOUD} /><path d="M4 18h16M6 21h12" /></g> : null}
      {icon === 'snow' ? <g {...p}><path d={CLOUD} /><path d="M8 17.2v3.6M6.4 18.1l3.2 1.8M6.4 19.9l3.2-1.8M16 17.2v3.6M14.4 18.1l3.2 1.8M14.4 19.9l3.2-1.8" strokeWidth="1.3" /></g> : null}
      {icon === 'rain' ? <g {...p}><path d={CLOUD} /><path d="m8.5 17-1 3M12.5 17l-1 3M16.5 17l-1 3" /></g> : null}
      {icon === 'storm' ? <g {...p}><path d={CLOUD} /><path d="m12.5 15.5-2 3.3h3l-2 3.2" /></g> : null}
    </svg>
  )
}

/** Six-arm snowflake used at both ends of the season bar. */
function Flake({ className = '' }: { className?: string }) {
  return (
    <svg className={`nh-flake ${className}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" />
      <path d="M9.6 3.6 12 5.8l2.4-2.2M9.6 20.4 12 18.2l2.4 2.2M4.1 10.4l3-.9-.6-3.1M19.9 13.6l-3 .9.6 3.1M4.1 13.6l3 .9-.6 3.1M19.9 10.4l-3-.9.6-3.1" />
    </svg>
  )
}

/** Current Brampton reading from the site's live forecast. Empty frame while loading; removed if the forecast fails. */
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

/** Two-row navy header after NSR's own site: weather tile + season bar, then menu, logo and the two yellow actions. */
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
          <A to="/request-a-quote" className="nh-season">
            <Flake />
            <span className="nh-season-txt nh-season-full">NOW BOOKING - Winter 2026/2027 Residential &amp; Commercial Properties - <span className="nh-season-cta">REQUEST A FREE QUOTE TODAY!</span></span>
            <span className="nh-season-txt nh-season-mid">NOW BOOKING - Winter 2026/2027 - <span className="nh-season-cta">REQUEST A FREE QUOTE TODAY!</span></span>
            <span className="nh-season-txt nh-season-short">NOW BOOKING 2026/27 - <span className="nh-season-cta">FREE QUOTE</span></span>
            <span className="nh-season-txt nh-season-xs">NOW BOOKING 2026/27 - <span className="nh-season-cta">QUOTE</span></span>
            <Flake />
          </A>
        </div>
        <div className="nh-row nh-main">
          <button type="button" className="nh-burger" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" aria-haspopup="dialog" onClick={() => setOpen(true)}>
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h16M4 12h16M4 17.5h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
          <A to="/" className="nh-logo" aria-label="National Snow Removal home">
            <img src={asset('brand/logo-white.svg')} alt="" width={501} height={120} />
          </A>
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
