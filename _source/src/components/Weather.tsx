import { useState } from 'react'
import { cm, deg, headline, SOURCE, stamp, ticker, useWeather, WX_CITIES, type CityWx, type Wx } from '../lib/weather'
import { SITE } from '../data/site'
import { SkyIcon, sky } from './Header'

const TONE: Record<Wx['state'], string> = { clear: 'Clear', coming: 'Snow coming', active: 'Storm active', warning: 'Weather alert' }

/** Live dot + state label. Amber when anything is falling or forecast, blue when clear. */
function Dot({ state }: { state?: Wx['state'] }) {
  const hot = state && state !== 'clear'
  return <span className={`wx-dot ${hot ? 'wx-dot--hot' : ''}`} aria-hidden="true" />
}

/**
 * Hero status bar. Server HTML and the failure state are the same static line (24/7 standby + phone, both from
 * nationalsnowremoval.ca), so nothing shifts and no error ever shows. Live data swaps the text in place.
 */
export function StormBar({ className = '', link = false }: { className?: string; link?: boolean }) {
  const wx = useWeather()
  return (
    <div className={`stormbar ${className}`} role="status" aria-live="polite">
      <div className="wrap flex h-[7.9rem] flex-wrap content-start items-start gap-x-6 gap-y-1 overflow-hidden py-3 md:h-auto md:min-h-[3.5rem] md:flex-nowrap md:items-center md:overflow-visible">
        <p className="meta m-0 inline-flex w-full shrink-0 items-center gap-2.5 text-white md:w-auto"><Dot state={wx?.state} />{wx ? `Live · ${TONE[wx.state]}` : 'Storm status'}</p>
        {wx ? (
          <p className="m-0 line-clamp-2 min-w-0 flex-1 basis-full text-[0.95rem] text-white/90 md:line-clamp-none md:basis-0">
            {ticker(wx).map((t, i) => <span key={i} className={i === 1 ? 'hidden xl:inline' : i === 3 ? 'hidden lg:inline' : undefined}>{i ? <span className="mx-2.5 text-white/35" aria-hidden="true">/</span> : null}<span className={i === 0 ? 'font-[650] text-white tabular-nums' : 'tabular-nums'}>{i > 0 && i < 3 ? t : i === 3 ? 'Crews on standby' : t}</span></span>)}
          </p>
        ) : (
          <p className="m-0 line-clamp-2 min-w-0 flex-1 basis-full text-[0.95rem] text-white/90 md:line-clamp-none md:basis-0">Crews on standby 24/7 through the winter<span className="mx-2.5 text-white/35" aria-hidden="true">/</span>Dispatch {SITE.phone}</p>
        )}
        <p className="m-0 min-h-[1.3em] w-full shrink-0 text-[0.8125rem] text-white/70 md:w-auto">
          {wx ? <>Updated {stamp(wx.at)}{link ? <a href="#conditions" className="ml-3 hidden font-[600] text-white lg:inline"><span className="ul ul-on">48-hour forecast</span></a> : null}</> : null}
        </p>
      </div>
    </div>
  )
}

/** 48 hourly bars. Empty hours keep a baseline tick so a dry forecast still reads as a timeline. */
function Timeline({ c, max }: { c: CityWx; max: number }) {
  const [index,setIndex] = useState(0)
  const point=c.hours[index]
  const local = new Date(point.t+'Z').toLocaleString('en-CA',{weekday:'short',hour:'numeric',timeZone:'UTC'})
  const readout = `${local} ET · ${deg(point.temp)} · ${cm(point.cm)} snow`
  return (
    <div className="wx-tl wx-interactive">
      <div className="wx-readout">{readout}</div>
      <input type="range" min="0" max={c.hours.length-1} value={index} aria-label={`${c.name} hourly forecast`} aria-valuetext={readout} onChange={e=>setIndex(+e.target.value)}/>
      <span className="wx-guide" style={{left:`${(index+0.5)/c.hours.length*100}%`}}/>
      <div className="wx-bars">
        {c.hours.map((h, i) => <span key={h.t+i} className={h.cm > 0 ? (h.cm >= 1 ? 'b b--heavy' : 'b b--snow') : 'b'} style={h.cm > 0 ? { height: `${Math.max(10, Math.min(100, (h.cm / max) * 100))}%`, ['--i' as string]: i } : { ['--i' as string]: i }} />)}
      </div>
      <div className="wx-axis" aria-hidden="true"><span>Now</span><span>+12 h</span><span>+24 h</span><span>+36 h</span><span>+48 h</span></div>
    </div>
  )
}

function Row({ c, max }: { c: CityWx; max: number }) {
  return (
    <li className="wx-row">
      <div>
        <h3 className="h3 m-0 wx-city"><SkyIcon icon={sky(c.code).icon} className="wx-ico" /><span>{c.name}</span><span className="wx-sky">{sky(c.code).label}</span></h3>
        <p className="wx-temp">{deg(c.temp).replace('\u00b0C', '')}<span className="wx-unit">{'\u00b0C'}</span></p>
        <p className="m-0 min-h-[3.1em] text-[0.95rem] text-mute">Feels like {deg(c.feels)}<span className="mx-2 text-line" aria-hidden="true">/</span>Wind {Math.round(c.wind)} km/h{c.gust >= 40 ? `, gusts ${Math.round(c.gust)}` : ''}</p>
      </div>
      <dl className="wx-figs">
        <div><dt>Last 24 h</dt><dd>{cm(c.last24)}</dd></div>
        <div><dt>Next 48 h</dt><dd className={c.next48 >= 0.5 ? 'text-beacon' : ''}>{cm(c.next48)}</dd></div>
      </dl>
      <Timeline c={c} max={max} />
    </li>
  )
}
function RowSkeleton({ name }: { name: string }) {
  return (
    <li className="wx-row" aria-hidden="true">
      <div><h3 className="h3 m-0">{name}</h3><p className="wx-temp text-salt">{'\u2013\u2013\u00b0C'}</p><p className="m-0 min-h-[3.1em] text-[0.95rem] text-mute">Reading the forecast</p></div>
      <dl className="wx-figs"><div><dt>Last 24 h</dt><dd className="text-salt">{'\u2013'}</dd></div><div><dt>Next 48 h</dt><dd className="text-salt">{'\u2013'}</dd></div></dl>
      <div className="wx-tl"><div className="wx-bars">{Array.from({ length: 48 }, (_, i) => <span key={i} className="b" />)}</div><div className="wx-axis"><span>Now</span><span>+12 h</span><span>+24 h</span><span>+36 h</span><span>+48 h</span></div></div>
    </li>
  )
}

/**
 * Live conditions for Brampton, Mississauga and Caledon: headline state, per-city readout, 48-hour snowfall timeline.
 * `only` narrows it to one city (service-area pages). Hidden entirely if the forecast cannot be loaded.
 */
export default function Conditions({ only, n }: { only?: string; n?: string }) {
  const wx = useWeather()
  if (wx === null) return null
  const cities = wx ? wx.cities.filter((c) => !only || c.name === only) : null
  const names = WX_CITIES.map((c) => c.name).filter((x) => !only || x === only)
  const max = wx ? Math.max(1.5, ...wx.cities.flatMap((c) => c.hours.map((h) => h.cm))) : 1.5
  const h = wx ? only && cities?.length ? { title:`${only}, right now`, line:`${cm(cities[0].next48)} of snow forecast in the next 48 hours.` } : headline(wx) : null
  return (
    <section id="conditions" className="wx" aria-labelledby="wx-h" data-rv>
      <div className="wrap grid12 gap-y-12 py-20 md:py-28">
        <div className="col-span-12 lg:col-span-4">
          <p className="idx"><span>{n ?? '01'}</span>Live conditions</p>
          <p className="meta mt-8 inline-flex items-center gap-2.5 text-asphalt"><Dot state={wx?.state} />{wx ? TONE[wx.state] : 'Peel Region'}</p>
          <h2 id="wx-h" className="d3 mt-4 min-h-[2.2em]">{h ? h.title : only ? `${only}, right now` : 'Peel Region, right now'}</h2>
          <p className="lede mt-5 min-h-[3.1em] text-mute">{h ? h.line : 'Crews stay on standby all winter, day and night.'}</p>
          {wx && wx.alerts && wx.alerts.length > 0 ? (
            <ul className="mt-6 space-y-2">{wx.alerts.slice(0, 3).map((a) => <li key={a.name} className="wx-alert"><span className="font-[650]">Weather alert:</span> {a.name}</li>)}</ul>
          ) : null}
          <p className="meta mt-8 min-h-[2.6em] text-mute">{wx ? <>Slide the chart for hourly conditions. Updated {stamp(wx.at)}. {SOURCE(wx)}. Forecasts change; this is not a service guarantee.</> : 'Live forecast and weather alerts'}</p>
        </div>
        <ol className="wx-list col-span-12 lg:col-span-8">
          {cities ? cities.map((c) => <Row key={c.name} c={c} max={max} />) : names.map((x) => <RowSkeleton key={x} name={x} />)}
        </ol>
      </div>
    </section>
  )
}