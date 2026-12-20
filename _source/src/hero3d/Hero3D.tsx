import { lazy, Suspense, useEffect, useState } from 'react'
import { prefersReduced } from '../motion/env'

const Snowfall = lazy(() => import('./Snowfall'))

/**
 * The one WebGL moment: snow falling through the truck's headlights over the hero photo.
 * The photo is the poster (always in the prerendered HTML). The three.js chunk loads after `load` + idle,
 * only when motion is allowed, Save-Data is off and WebGL exists. It fades in over the photo.
 */
export default function Hero3D({ pos }: { pos: [number, number] }) {
  const [go, setGo] = useState(false)
  const [ready, setReady] = useState(false)
  const [lite, setLite] = useState(false)
  useEffect(() => {
    if (prefersReduced()) return
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
    if (nav.connection?.saveData) return
    try { const c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) return } catch { return }
    setLite(window.matchMedia('(max-width: 767px)').matches)
    let idle = 0
    const start = () => { idle = window.setTimeout(() => setGo(true), 1200) }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => { window.clearTimeout(idle); window.removeEventListener('load', start) }
  }, [])
  if (!go) return null
  return (
    <div className="pointer-events-auto absolute inset-0 transition-opacity duration-[1800ms]" style={{ opacity: ready ? 1 : 0 }}>
      <Suspense fallback={null}>
        <Snowfall pos={pos} lite={lite} onReady={() => setReady(true)} />
      </Suspense>
    </div>
  )
}
