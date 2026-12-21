import { useEffect, useRef, useState } from 'react'
import type Atlas from './Atlas'
import type { View, Layer } from './Atlas'
import { LOCATIONS, residential, cm, nextDay, deg, stamp, useWeather, type Area } from '../lib/weather'
import { prefersReduced } from '../motion/env'
import { asset } from '../lib/env'
import { SERVICES, type City } from '../data/services'
import { AREAS, areaPath } from '../data/nsr'
import A from './A'
import { L } from './Lines'
import { Idx } from './Blocks'

const modes: Layer[] = ['Coverage', '24 h snow', 'Live radar']
export default function GtaMap({ mini, n = '01', count }: { mini?: Area; n?: string; count?: number }) {
  const wx = useWeather()
  const [view, setView] = useState<View>({ area: mini })
  const [hot, hover] = useState('')
  const [layer, setLayer] = useState<Layer>('Coverage')
  const [Renderer, setRenderer] = useState<typeof Atlas | null>(null)
  const [failed, fail] = useState(false)
  const [status, say] = useState('')
  const [busy, wait] = useState(false)
  const frame = useRef<HTMLDivElement>(null),
    input = useRef<HTMLInputElement>(null),
    ticket = useRef(0)
  const area = view.area || 'Brampton',
    home = residential(area),
    local = wx?.mapCities.find((c) => c.name === area)
  const note = view.match?.other || view.match?.outside
  const start = () => import('./Atlas').then((m) => setRenderer(() => m.default)).catch(() => fail(true))
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      void start()
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect()
          void start()
        }
      },
      { rootMargin: '60px' },
    )
    io.observe(frame.current!)
    return () => io.disconnect()
  }, [])
  function choose(name?: Area) {
    ticket.current++
    wait(false)
    say('')
    hover('')
    setView({ area: name })
    if (input.current) input.current.value = ''
    if (!Renderer && !failed) void start()
    if (!mini && window.innerWidth < 1000) {
      const target = frame.current
      if (target && name) {
        const y = target.getBoundingClientRect().bottom + window.scrollY - Math.min(310, window.innerHeight * 0.38)
        if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.55 })
        else window.scrollTo({ top: y, behavior: prefersReduced() ? 'instant' : 'smooth' })
      }
    }
  }
  async function lookup(e: React.FormEvent) {
    e.preventDefault()
    const id = ++ticket.current,
      query = input.current!.value.trim()
    if (!query || busy) return
    say('Checking the map…')
    wait(true)
    hover('')
    setView({})
    try {
      const { searchArea } = await import('../lib/coverage')
      const match = await searchArea(query)
      if (ticket.current !== id) return
      if (!match) {
        say('No match. Try a full postal code or a street address with the city.')
        return
      }
      setView({ match, area: match.area })
      say(match.text)
      input.current?.blur()
    } catch (err) {
      if (ticket.current === id)
        say(
          err instanceof Error && err.message === 'slow'
            ? 'Wait a moment before searching again.'
            : 'Address search is unavailable. Try a GTA postal code or choose an area.',
        )
    } finally {
      if (ticket.current === id) wait(false)
    }
  }
  return (
    <section
      id="coverage"
      tabIndex={-1}
      className={`coverage ${mini ? 'local-map' : ''}`}
      data-rv
      aria-labelledby="coverage-title"
    >
      <div className="wrap">
        <div className="coverage-head">
          <div>
            {!mini && <Idx n={n}>Where we work</Idx>}
            <h2 id="coverage-title" className={mini ? 'd3' : 'd2 mt-5'}>
              <L>{mini ? `Snow service in ${mini}` : 'Are you in our area?'}</L>
            </h2>
          </div>
          {!mini ? (
            <form className="locate" onSubmit={lookup} role="search" aria-label="Check service coverage">
              <div>
                <input
                  ref={input}
                  type="search"
                  required
                  maxLength={120}
                  minLength={3}
                  aria-label="Canadian postal code or address and city"
                  placeholder="Enter your postal code"
                />
                <button className="btn" disabled={busy}>
                  Check
                </button>
              </div>
            </form>
          ) : (
            <A className="ul ul-on" to="/service-areas">
              See all service areas
            </A>
          )}
        </div>
        <p className="map-status" role="status">
          {status}
        </p>
        <div className="coverage-body">
          <div className="map-stage">
            <div className="map-tools">
              {failed ? (
                <span>Map preview · choose an area below</span>
              ) : (
                <div role="group" aria-label="Map layer">
                  {modes.map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={layer === m}
                      onClick={() => {
                        setLayer(m)
                        if (!Renderer) void start()
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
              <button type="button" className="map-reset" aria-label="Reset map view" onClick={() => choose(mini)}>
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M3 10a9 9 0 1 1 2 8M3 3v7h7" />
                </svg>
                <span>Reset</span>
              </button>
            </div>
            <div ref={frame} className="viewport" data-lenis-prevent-touch>
              {!Renderer || failed ? (
                <img
                  alt="Western GTA with Peel Region shaded in blue"
                  src={asset('img/map-wide-960.webp')}
                  loading="lazy"
                  className="atlas-poster"
                />
              ) : (
                <Renderer
                  mini={mini}
                  view={view}
                  layer={layer}
                  wx={wx}
                  pick={choose}
                  hot={hot}
                  hover={hover}
                  fallback={() => fail(true)}
                />
              )}
            </div>
            <div className="map-key">
              {layer === '24 h snow' && !failed ? (
                wx ? (
                  <>
                    <span>Next 24 h (cm)</span>
                    {['0', '<1', '1–5', '5–10', '10+'].map((s, i) => (
                      <span key={s}>
                        <i className={'snow-' + i} />
                        {s}
                      </span>
                    ))}
                  </>
                ) : (
                  'Forecast unavailable'
                )
              ) : layer === 'Live radar' && !failed ? (
                <>
                  Latest precipitation · snow and rain
                </>
              ) : (
                <>
                  {mini ? (
                    <span>
                      <i className="dot" />
                      Approximate property locations
                    </span>
                  ) : (
                    <span>
                      <i />
                      Homes &amp; commercial
                    </span>
                  )}
                  {!mini && (
                    <span>
                      <i className="com" />
                      Commercial only
                    </span>
                  )}
                </>
              )}
            </div>
          </div>
          <div className="map-side">
            {!mini && (
              <label className="map-select">
                Explore by city
                <select value={view.area || ''} onChange={(e) => choose((e.target.value as Area) || undefined)}>
                  <option value="">All areas</option>
                  {LOCATIONS.map((c) => (
                    <option key={c.name}>{c.name}</option>
                  ))}
                </select>
              </label>
            )}
            {!view.area ? (
              <>
                <h3 className="h3">Homes in Peel, commercial across the GTA</h3>
                <p>
                  {layer === '24 h snow'
                    ? 'Snowfall forecast for the next 24 hours. Choose a city for details.'
                    : 'Choose a city to see services and local snow conditions.'}
                </p>
                <div className="places">
                  {LOCATIONS.map((c) => {
                    const fc = wx?.mapCities.find((x) => x.name === c.name)
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onMouseEnter={() => hover(c.name)}
                        onMouseLeave={() => hover('')}
                        onFocus={() => hover(c.name)}
                        onBlur={() => hover('')}
                        onClick={() => choose(c.name)}
                        className={hot === c.name ? 'is-hot' : ''}
                      >
                        <span>{c.name}</span>
                        <span>{fc ? (layer === '24 h snow' ? cm(nextDay(fc)) : deg(fc.temp)) : '→'}</span>
                      </button>
                    )
                  })}
                </div>
              </>
            ) : (
              <div className="area-detail" aria-live="polite">
                {note && <p>Nearest mapped forecast</p>}
                <h3 className="d3">{area}</h3>
                {area === 'Woodbridge' && <p>Community within Vaughan. The outline shows the municipality.</p>}
                {local && wx ? (
                  <>
                    <dl>
                      <div>
                        <dt>Now</dt>
                        <dd>{deg(local.temp)}</dd>
                      </div>
                      <div>
                        <dt>Snow · next 24 h</dt>
                        <dd>{cm(nextDay(local))}</dd>
                      </div>
                    </dl>
                    <p className="meta">Live forecast · {stamp(wx.at)}</p>
                  </>
                ) : (
                  <p>{wx === undefined ? 'Checking forecast…' : 'Local forecast unavailable'}</p>
                )}
                {mini && count ? (
                  <p className="area-count"><span className="area-count-n tabular-nums">{count}+</span> properties serviced in {mini}<br /><span className="meta">Each dot is placed by neighbourhood, never at a client's address.</span></p>
                ) : null}
                {!mini && AREAS.some((a) => a.name === area) ? (
                  <A className="ul ul-on area-page-link" to={areaPath(AREAS.find((a) => a.name === area)!.id)}>{area} service area page</A>
                ) : null}
                {!note && (
                  <>
                    <p>{home ? 'Homes and commercial properties' : AREAS.find((a) => a.name === area)?.coming ? `Commercial now. ${AREAS.find((a) => a.name === area)!.coming}` : 'Commercial properties only'}</p>
                    {home ? (
                      <div className="area-services">
                        {SERVICES.map((s) => (
                          <A className="ul ul-on" key={s.kind} to={s.slug(area as City)}>
                            {s.name}
                          </A>
                        ))}
                      </div>
                    ) : (
                      <p>Plowing, salting, ice control and snow hauling.</p>
                    )}
                  </>
                )}
                {view.match?.outside ? (
                  <A className="btn" to="/contact-us">
                    Ask about coverage
                  </A>
                ) : (
                  <A
                    className="btn"
                    to={`/request-a-quote/?city=${encodeURIComponent(note ? 'Other GTA' : area)}${!home || note ? '&type=Commercial' : ''}#quote-form`}
                  >
                    {note ? 'Get a commercial quote' : `Get a quote in ${area}`}
                  </A>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
