// GSAP + ScrollTrigger load lazily (after hydration) so they never sit on the critical path for first paint.
type Mods = { gsap: typeof import('gsap').gsap; ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger }
let p: Promise<Mods> | null = null
export function loadGsap(): Promise<Mods> {
  if (!p) {
    p = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
      g.gsap.registerPlugin(s.ScrollTrigger)
      // iOS URL-bar show/hide must not re-layout pinned sections.
      s.ScrollTrigger.config({ ignoreMobileResize: true })
      return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger }
    })
  }
  return p
}
