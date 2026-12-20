import { useEffect, useRef, useState } from 'react'
import A from './A'
import Img from './Img'
import { SERVICES } from '../data/services'

/** Four service rows set large. Fine pointers get the row's photo following the cursor. */
export default function ServiceIndex({ title = 'What we do' }: { title?: string }) {
  const peek = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState<string | null>(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0
    const mv = (e: PointerEvent) => { x = e.clientX; y = e.clientY }
    const tick = () => { cx += (x - cx) * 0.16; cy += (y - cy) * 0.16; if (peek.current) peek.current.style.transform = `translate3d(${cx + 30}px, ${cy - 120}px, 0)`; raf = requestAnimationFrame(tick) }
    window.addEventListener('pointermove', mv); raf = requestAnimationFrame(tick)
    return () => { window.removeEventListener('pointermove', mv); cancelAnimationFrame(raf) }
  }, [])
  return (
    <section className="wrap py-24 md:py-36" aria-labelledby="svc-h">
      <div className="grid12 items-end gap-y-6">
        <h2 id="svc-h" className="d2 col-span-12 md:col-span-7">{title}</h2>
        <p className="lede muted col-span-12 md:col-span-5">Residential work in Brampton, Mississauga and Caledon. Commercial snow and ice management anywhere in the GTA.</p>
      </div>
      <ul className="mt-14 border-t border-asphalt" onPointerLeave={() => setOn(null)}>
        {SERVICES.map((s) => (
          <li key={s.kind} className="border-b border-asphalt">
            <A to={s.slug('Brampton')} className="svc-row group grid grid-cols-12 items-center gap-x-4 py-6 md:py-8" onPointerEnter={() => setOn(s.kind)} onFocus={() => setOn(null)}>
              <span className="col-span-4 md:hidden"><Img id={s.img} alt="" sizes="30vw" className="aspect-square w-full" /></span>
              <span className="col-span-8 md:col-span-6">
                <span className="d3 block transition-colors duration-300 group-hover:text-blue">{s.name}</span>
                <span className="mt-2 block text-mute md:hidden">{s.short}</span>
              </span>
              <span className="hidden text-mute md:col-span-5 md:block">{s.short}</span>
              <span className="svc-arrow hidden justify-self-end md:col-span-1 md:block" aria-hidden="true">
                <svg width="34" height="18" viewBox="0 0 34 18"><path d="M0 9h31M24 2l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
              </span>
            </A>
          </li>
        ))}
      </ul>
      <div ref={peek} className={`svc-peek hidden md:block ${on ? 'on' : ''}`} aria-hidden="true">
        {SERVICES.map((s) => (
          <div key={s.kind} className="absolute inset-0 transition-opacity duration-300" style={{ opacity: on === s.kind ? 1 : 0 }}>
            <Img id={s.img} alt="" sizes="340px" className="h-full w-full" />
          </div>
        ))}
      </div>
    </section>
  )
}
