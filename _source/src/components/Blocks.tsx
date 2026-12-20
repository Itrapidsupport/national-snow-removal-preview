import { useEffect, useRef, type ReactNode } from 'react'
import A from './A'
import Img from './Img'
import { SERVICES, type City } from '../data/services'
import { REVIEWS } from '../data/site'
import { prefersReduced } from '../motion/env'

/** Numbered section label (hairline + index), the same device on every section. */
export function Idx({ n, children, className = '' }: { n: string; children: ReactNode; className?: string }) {
  return <p className={`idx ${className}`}><span>{n}</span>{children}</p>
}

/** Photo that wipes open (mask) and settles from a slight zoom when its block scrolls in. Straight motion only. */
export function Reveal({ id, alt, sizes, className = '', position, from = 'up', priority }: { id: string; alt: string; sizes?: string; className?: string; position?: string; from?: 'up' | 'left' | 'right'; priority?: boolean }) {
  return <div className={`reveal reveal--${from} ${className}`}><Img id={id} alt={alt} sizes={sizes} position={position} priority={priority} className="h-full w-full" /></div>
}

/** Count-up numeral. Server HTML carries the final value; the count only runs when it scrolls into view. */
export function Counter({ to, prefix = '', suffix = '', pad = 0 }: { to: number; prefix?: string; suffix?: string; pad?: number }) {
  const el = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const e = el.current
    if (!e || prefersReduced() || !('IntersectionObserver' in window)) return
    const fmt = (v: number) => prefix + String(Math.round(v)).padStart(pad, '0') + suffix
    let raf = 0
    const io = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return
      io.disconnect()
      const t0 = performance.now(), from = to > 1000 ? to - 16 : 0, dur = 1400
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 4)
        e.textContent = fmt(from + (to - from) * k)
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { rootMargin: '0px 0px -12% 0px' })
    io.observe(e)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, prefix, suffix, pad])
  return <span ref={el} className="tabular-nums">{prefix}{String(to).padStart(pad, '0')}{suffix}</span>
}

/** Image-led services: four tall photo cards, numbered. */
export function ServiceCards({ city = 'Brampton' }: { city?: City }) {
  return (
    <ul className="svc-grid">
      {SERVICES.map((s, i) => {
        const c = s.cities.includes(city) ? city : s.cities[0]
        return (
          <li key={s.kind}>
            <A to={s.slug(c)} className="svc-card group">
              <Img id={s.img} alt="" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="svc-card-img absolute inset-0 h-full w-full" />
              <span className="svc-card-scrim" aria-hidden="true" />
              <span className="svc-card-n" aria-hidden="true">0{i + 1}</span>
              <span className="relative mt-auto block">
                <span className="d3 block">{s.name}</span>
                <span className="mt-3 block max-w-[30ch] text-[1rem] text-white/85">{s.short}</span>
                <span className="svc-card-go"><span>See the service</span><svg width="28" height="14" viewBox="0 0 28 14" aria-hidden="true"><path d="M0 7h25M19 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></span>
              </span>
            </A>
          </li>
        )
      })}
    </ul>
  )
}

const DRIFT = [
  { id: 'truck-rear', cap: 'Tornado salt spreader on the route', alt: 'The back of a National Snow Removal pickup with a Tornado salt spreader on a snowy road at night', w: 'wide' },
  { id: 'truck-side', cap: 'Plow truck, ready in the yard', alt: 'A National Snow Removal plow truck seen from the side', w: 'tall' },
  { id: 'snow-pile', cap: 'Skid steer moving a pile', alt: 'A skid steer beside a large snow pile in a commercial lot', w: 'wide' },
  { id: 'blower', cap: 'Toro snowblower on a driveway', alt: 'A crew member running a Toro snowblower', w: 'wide' },
  { id: 'plow-lot', cap: 'Clearing a parking lot', alt: 'A pickup with a red plow blade clearing a parking lot', w: 'tall' },
  { id: 'shovel', cap: 'Hand shovelling where machines do not fit', alt: 'A crew member shovelling snow by hand', w: 'wide' },
  { id: 'night-truck', cap: 'Beacons on, overnight', alt: 'A National Snow Removal pickup with amber beacons on, on a snowy road at night', w: 'wide' },
]

/**
 * Horizontal photo strip. Fine pointers: the strip slides sideways as the section moves through the viewport
 * (scroll-linked, not pinned, so the page height never depends on it). Touch: native sideways swipe with snap.
 */
export function PhotoDrift({ label = 'Equipment and crews' }: { label?: string }) {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const r = root.current, t = track.current
    if (!r || !t || prefersReduced() || !window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches) return
    r.classList.add('drift--scrub')
    let raf = 0
    const on = () => {
      raf = 0
      const b = r.getBoundingClientRect(), vh = window.innerHeight
      if (b.bottom < -200 || b.top > vh + 200) return
      const p = Math.min(1, Math.max(0, (vh - b.top) / (vh + b.height)))
      const dist = Math.max(0, t.scrollWidth - r.clientWidth)
      t.style.transform = `translate3d(${(-dist * p).toFixed(1)}px,0,0)`
    }
    const req = () => { if (!raf) raf = requestAnimationFrame(on) }
    on()
    window.addEventListener('scroll', req, { passive: true })
    window.addEventListener('resize', req)
    return () => { window.removeEventListener('scroll', req); window.removeEventListener('resize', req); cancelAnimationFrame(raf); r.classList.remove('drift--scrub'); t.style.transform = '' }
  }, [])
  return (
    <div ref={root} className="drift" role="region" aria-label={`${label} (photo strip, scrolls sideways)`} tabIndex={0}>
      <ul ref={track} className="drift-track">
        {DRIFT.map((d) => (
          <li key={d.id} className={`drift-item drift-item--${d.w}`}>
            <figure className="m-0">
              <Img id={d.id} alt={d.alt} sizes="(min-width: 1024px) 38vw, 78vw" className="drift-img w-full" />
              <figcaption className="meta mt-3 text-mute">{d.cap}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  )
}

const Stars = () => (
  <span className="stars" role="img" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }, (_, i) => <svg key={i} width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.8l5.9-.8z" fill="currentColor" /></svg>)}
  </span>
)

/** Real Google reviews from the Trustindex widget on nationalsnowremoval.ca, quoted as written, each shown there with five stars. */
export function Reviews({ n = '08' }: { n?: string }) {
  const [lead, ...rest] = REVIEWS
  return (
    <section className="night reviews" aria-labelledby="rev-h" data-rv>
      <div className="reviews-lead">
        <Img id="shovel" alt="A crew member clearing snow by hand beside parked cars" sizes="100vw" position="50% 40%" par className="absolute inset-0 h-full w-full" />
        <div className="reviews-scrim" aria-hidden="true" />
        <div className="wrap relative py-24 md:py-36">
          <Idx n={n}>From Google reviews</Idx>
          <h2 id="rev-h" className="sr-only">What clients say</h2>
          <figure className="m-0 mt-10 max-w-[60rem]">
            <Stars />
            <blockquote className="reviews-quote">{'\u201c'}{lead.text}{'\u201d'}</blockquote>
            <figcaption className="mt-8 text-[1rem] text-white/80"><span className="font-[650] text-white">{lead.name}</span><span className="mx-2.5 text-white/40" aria-hidden="true">/</span>{lead.when}<span className="mx-2.5 text-white/40" aria-hidden="true">/</span>Posted on Google</figcaption>
          </figure>
        </div>
      </div>
      <div className="wrap pb-24 md:pb-32">
        <ul className="reviews-grid">
          {rest.map((r) => (
            <li key={r.name}>
              <figure className="m-0 flex h-full flex-col">
                <Stars />
                <blockquote className="m-0 mt-5 text-[1.125rem] leading-[1.5] text-white/90">{'\u201c'}{r.text}{'\u201d'}</blockquote>
                <figcaption className="mt-auto pt-6 text-[0.9375rem] text-white/65"><span className="font-[650] text-white">{r.name}</span><br />{r.when}, on Google</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
