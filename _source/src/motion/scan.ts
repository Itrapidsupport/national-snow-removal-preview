import { useEffect } from 'react'
import { loadGsap } from './gsap'
import { prefersReduced } from './env'

/**
 * Per-route motion pass, after hydration only: one IntersectionObserver adds `.in` to [data-rv] blocks
 * (headline line rises, fades), and full-bleed photos marked `.par` get a scrubbed parallax. Nothing else:
 * no per-card effects, no magnetic buttons.
 */
export function useMotionScan(key: string) {
  useEffect(() => {
    const main = document.getElementById('main')
    if (!main) return
    const reduced = prefersReduced()
    const off: (() => void)[] = []
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]:not(.in)'))
    if (reduced || !('IntersectionObserver' in window)) els.forEach((e) => e.classList.add('in'))
    else {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target) }
      }), { rootMargin: '0px 0px -10% 0px' })
      els.forEach((e) => io.observe(e))
      off.push(() => io.disconnect())
    }
    const tweens: { kill(): void; scrollTrigger?: { kill(): void } }[] = []
    let dead = false
    let id = 0
    if (!reduced) {
      loadGsap().then(({ gsap, ScrollTrigger }) => {
        if (dead) return
        main.querySelectorAll<HTMLElement>('.par').forEach((w) => {
          const img = w.querySelector('img'); if (!img) return
          const top = w.getBoundingClientRect().top + window.scrollY < 40
          tweens.push(gsap.fromTo(img, { yPercent: top ? 0 : -6, scale: 1.14 }, {
            yPercent: top ? 10 : 6, scale: 1.14, ease: 'none',
            scrollTrigger: { trigger: w, start: top ? 'top top' : 'top bottom', end: 'bottom top', scrub: true },
          }))
        })
        id = window.setTimeout(() => ScrollTrigger.refresh(), 80)
      })
    }
    return () => {
      dead = true
      window.clearTimeout(id)
      off.forEach((f) => f())
      tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill() })
    }
  }, [key])
}
