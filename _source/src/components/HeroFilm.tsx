import { useEffect, useRef, useState } from 'react'
import Img from './Img'
import { asset } from '../lib/env'
import { prefersReduced } from '../motion/env'

/**
 * Home hero background: NSR's brand film (NK, 2026-12-20). The poster (AVIF/WebP) is the LCP image and is always
 * in the prerendered HTML. The muted 10.6 s loop (text-free plow + streetlight footage, upscaled from 480p) mounts
 * after `load` + idle, fades in once playing, pauses offscreen / in hidden tabs. Reduced motion or Save-Data:
 * poster only, no video download.
 */
export default function HeroFilm({ position = '50% 55%' }: { position?: string }) {
  const [go, setGo] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [small, setSmall] = useState(false)
  const v = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (prefersReduced()) return
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
    if (nav.connection?.saveData) return
    setSmall(window.matchMedia('(max-width: 768px)').matches)
    let t = 0
    const start = () => { t = window.setTimeout(() => setGo(true), 600) }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => { window.clearTimeout(t); window.removeEventListener('load', start) }
  }, [])
  useEffect(() => {
    const el = v.current
    if (!go || !el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !document.hidden) el.play().catch(() => {}); else el.pause() })
    io.observe(el)
    const vis = () => (document.hidden ? el.pause() : el.play().catch(() => {}))
    document.addEventListener('visibilitychange', vis)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis) }
  }, [go])
  const r = small ? '720' : '1200'
  return (
    <div className="absolute inset-0 -z-20" aria-hidden="true">
      <Img id="film-poster" alt="" priority sizes="100vw" className="absolute inset-0 h-full w-full" position={position} />
      {go ? (
        <video ref={v} className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms]" style={{ objectPosition: position, opacity: playing ? 1 : 0 }}
          muted loop playsInline autoPlay preload="auto" disablePictureInPicture onPlaying={() => setPlaying(true)}>
          <source src={asset(`video/hero-${r}.webm`)} type='video/webm; codecs="av01.0.08M.08"' />
          <source src={asset(`video/hero-${r}.mp4`)} type="video/mp4" />
        </video>
      ) : null}
    </div>
  )
}
