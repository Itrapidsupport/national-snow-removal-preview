import { useEffect, useRef, useState } from 'react'
import Img from './Img'
import { loadGsap } from '../motion/gsap'
import { prefersReduced } from '../motion/env'

/**
 * Home: one storm, start to finish. Desktop pins the section and scrubs through four stages (clock, copy, photo).
 * Phones and reduced motion get the same stages stacked. Clock times are an example night (see NOTES-FOR-NK.md).
 */
const STAGES = [
  { time: '21:40', title: 'The forecast turns', body: 'We watch the forecast all winter. When snow is on the way, salt goes down on commercial lots and walkways before the first flake so ice cannot bond to the pavement.', img: 'salter', alt: 'A National Snow Removal salt spreader treating a paved walkway' },
  { time: '00:15', title: 'Crews go out', body: 'Crews are on standby all season. Dispatch sends trucks out as the snow builds, and our GPS-tracked equipment is routed and monitored in real time.', img: 'hero-night', alt: 'A National Snow Removal pickup with amber beacons on at night' },
  { time: '03:30', title: 'Plow, push, salt', body: 'Lots, drive lanes and loading zones get plowed. Driveways, walkways, stairs and entrances get cleared, by machine or by hand where cars are parked tight. Then everything gets salted.', img: 'plow-red', alt: 'A red Western Wide-Out plow blade on a pickup in a snowy lot at night' },
  { time: '06:45', title: 'On the record', body: 'Every visit is logged in Snow Log, the system our crews sign into, with the crew, the time and photos of the finished site. Property managers can see what was done and when.', img: 'lot-night', alt: 'A cleared and salted commercial parking lot at night' },
]

export default function StormNight() {
  const root = useRef<HTMLElement>(null)
  const [i, setI] = useState(0)
  const [pin, setPin] = useState(false)
  useEffect(() => {
    if (!prefersReduced() && window.matchMedia('(min-width: 1024px)').matches) setPin(true)
  }, [])
  useEffect(() => {
    const el = root.current
    if (!el || !pin) return
    let dead = false
    let kill = () => {}
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (dead) return
      const st = ScrollTrigger.create({
        trigger: el, start: 'top top', end: () => '+=' + window.innerHeight * 3, pin: true, scrub: true,
        onUpdate: (s) => {
          setI(Math.min(STAGES.length - 1, Math.floor(s.progress * STAGES.length * 0.999)))
          el.style.setProperty('--p', String(s.progress))
        },
      })
      ScrollTrigger.refresh()
      kill = () => { st.kill(); gsap.set(el, { clearProps: 'all' }) }
    })
    return () => { dead = true; kill() }
  }, [pin])
  return (
    <section ref={root} className={`night relative overflow-hidden ${pin ? 'h-svh' : ''}`} aria-labelledby="storm-h">
      {/* desktop pinned view (motion allowed, >= 1024px) */}
      {pin ? <div className="h-full">
        {STAGES.map((s, k) => (
          <div key={s.img} className="absolute inset-y-0 right-0 w-[52%] transition-[opacity,clip-path] duration-[900ms]" style={{ opacity: k === i ? 1 : 0, clipPath: k <= i ? 'inset(0 0 0 0)' : 'inset(0 0 0 100%)' }} aria-hidden={k !== i}>
            <Img id={s.img} alt={s.alt} sizes="52vw" className="h-full w-full" />
          </div>
        ))}
        <div className="wrap relative flex h-full flex-col justify-between pt-[calc(var(--n-header-h)+40px)] pb-12">
          <div className="max-w-[44%]">
            <h2 id="storm-h" className="d2">One storm, start to finish</h2>
            <p className="meta mt-5 text-white/60">An example night shift on a commercial route</p>
          </div>
          <div className="max-w-[42%]">
            <p className="font-display text-[clamp(5rem,10vw,10rem)] font-[300] leading-none tabular-nums text-beacon" aria-hidden="true">{STAGES[i].time}</p>
            <div className="mt-6 grid">
              {STAGES.map((s, k) => (
                <div key={s.title} className="[grid-area:1/1] transition-opacity duration-500" style={{ opacity: k === i ? 1 : 0 }} aria-hidden={k !== i}>
                  <h3 className="h3">{s.title}</h3>
                  <p className="mt-3 max-w-[46ch] text-white/75">{s.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 h-px w-full bg-white/15"><div className="h-px origin-left bg-beacon" style={{ transform: 'scaleX(var(--p, 0))' }} /></div>
            <ol className="meta mt-3 flex justify-between text-white/50">
              {STAGES.map((s, k) => <li key={s.time} className={k === i ? 'text-white' : ''}>{s.time}</li>)}
            </ol>
          </div>
        </div>
      </div> : (
      /* SSR, phones, tablets, reduced motion: stacked */
      <div>
        <div className="wrap pt-20 pb-6 lg:pt-32 lg:pb-12">
          <h2 id="storm-h" className="d2">One storm, start to finish</h2>
          <p className="meta mt-4 text-white/60">An example night shift on a commercial route</p>
        </div>
        <ol className="lg:wrap">
          {STAGES.map((s) => (
            <li key={s.title} className="pb-14 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-20">
              <Img id={s.img} alt={s.alt} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[4/3] w-full lg:col-span-7" />
              <div className="wrap mt-6 lg:col-span-5 lg:mt-0 lg:px-0">
                <p className="font-display text-[3.5rem] font-[300] leading-none tabular-nums text-beacon">{s.time}</p>
                <h3 className="h3 mt-3">{s.title}</h3>
                <p className="mt-3 max-w-[60ch] text-white/75">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>)}
    </section>
  )
}
