import { useEffect, useRef, useState } from 'react'
import { asset } from '../lib/env'

/** "Watch the film (1:00)": full brand film with sound in a modal dialog. Escape / close button / backdrop closes. */
export default function FilmLightbox() {
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const el = box.current!
    const prev = document.activeElement as HTMLElement | null
    document.documentElement.style.overflow = 'hidden'
    window.__lenis?.stop()
    el.querySelector<HTMLElement>('button')?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab') {
        const f = Array.from(el.querySelectorAll<HTMLElement>('button,video'))
        const i = f.indexOf(document.activeElement as HTMLElement)
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus()
      }
    }
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('keydown', key); document.documentElement.style.overflow = ''; window.__lenis?.start(); (prev ?? btn.current)?.focus() }
  }, [open])
  return (
    <>
      <button ref={btn} type="button" onClick={() => setOpen(true)} className="group inline-flex min-h-[44px] items-center gap-3 text-[1.05rem] font-[600] text-blue-ink">
        <span className="grid h-11 w-11 place-items-center rounded-full border border-blue/60 bg-white transition-colors duration-300 group-hover:border-blue group-hover:bg-blue group-hover:text-white">
          <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0l12 7-12 7z" fill="currentColor" /></svg>
        </span>
        <span>Watch the film <span className="tabular-nums text-mute">(1:00)</span></span>
      </button>
      {open ? (
        <div ref={box} role="dialog" aria-modal="true" aria-label="National Snow Removal brand film" className="fixed inset-0 z-[60] flex items-center justify-center bg-asphalt/95 p-4 md:p-10" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false) }}>
          <button type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 h-11 px-3 text-[0.95rem] font-[600] text-white md:right-8 md:top-6">Close</button>
          <video className="aspect-video max-h-[82vh] w-full max-w-[1280px] bg-black" controls autoPlay playsInline preload="auto" poster={asset('img/film-poster-1280.webp')}>
            <source src={asset('video/nsr-film-480.mp4')} type="video/mp4" />
          </video>
        </div>
      ) : null}
    </>
  )
}
