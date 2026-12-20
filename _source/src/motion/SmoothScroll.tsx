import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type Lenis from 'lenis'
import { loadGsap } from './gsap'
import { prefersReduced } from './env'

const Ctx = createContext<Lenis | null>(null)
/** Current Lenis instance (null when reduced-motion, touch-native, or SSR). */
export const useLenis = () => useContext(Ctx)

declare global {
  interface Window {
    __mkReady?: boolean
    __lenis?: Lenis
  }
}

export type SmoothScrollProps = {
  children: ReactNode
  /** Lenis lerp duration in seconds. Default 1.1 */
  duration?: number
  /** Smooth wheel only; touch keeps native momentum (recommended). Default false */
  smoothTouch?: boolean
  /** Pixel offset for anchor jumps (e.g. sticky header height, negative). Default -72 */
  anchorOffset?: number
}

/**
 * App-root provider: Lenis smooth scroll driven by the GSAP ticker, synced with ScrollTrigger,
 * Marks <html> with .mk-ready when mounted
 * and keeps .mk-js only when motion is allowed. Reduced motion => no Lenis, native scroll.
 */
export function SmoothScroll({ children, duration = 1.1, smoothTouch = false, anchorOffset = -72 }: SmoothScrollProps) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  useEffect(() => {
    const d = document.documentElement
    window.__mkReady = true
    d.classList.add('mk-ready')
    if (prefersReduced()) {
      d.classList.remove('mk-js')
      d.classList.add('mk-reduced')
      return
    }
    d.classList.add('mk-js')
    let dead = false
    let cleanup = () => {}
    Promise.all([loadGsap(), import('lenis')]).then(([{ gsap, ScrollTrigger }, { default: LenisCtor }]) => {
      if (dead) return
      const l = new LenisCtor({
        duration,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        syncTouch: smoothTouch,
        anchors: { offset: anchorOffset },
      })
      window.__lenis = l
      l.on('scroll', ScrollTrigger.update)
      const tick = (t: number) => l.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      setLenis(l)
      document.fonts?.ready.then(() => ScrollTrigger.refresh())
      cleanup = () => { gsap.ticker.remove(tick); l.destroy(); window.__lenis = undefined; setLenis(null) }
    })
    return () => { dead = true; cleanup() }
  }, [duration, smoothTouch, anchorOffset])
  return (
    <Ctx.Provider value={lenis}>{children}</Ctx.Provider>
  )
}

/** Scroll to top/element through Lenis when present, else native. */
export function scrollToTarget(target: number | string | HTMLElement, immediate = false) {
  const l = typeof window !== 'undefined' ? window.__lenis : undefined
  if (l) return l.scrollTo(target, { immediate, force: true })
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' })
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    el?.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
  }
}
