import { useEffect, useRef } from 'react'
import A from './A'
import { NAV, SITE } from '../data/site'

/** Full-screen opaque menu: focus trap, Escape closes, scroll lock, main/footer inert while open. */
export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const el = ref.current!
    const prev = document.activeElement as HTMLElement | null
    const others = [document.getElementById('main'), document.querySelector('footer')].filter(Boolean) as HTMLElement[]
    others.forEach((o) => o.setAttribute('inert', ''))
    document.documentElement.style.overflow = 'hidden'
    window.__lenis?.stop()
    const f = () => Array.from(el.querySelectorAll<HTMLElement>('a,button'))
    f()[0]?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const list = f(); const i = list.indexOf(document.activeElement as HTMLElement)
        e.preventDefault()
        list[(i + (e.shiftKey ? -1 : 1) + list.length) % list.length]?.focus()
      }
    }
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('keydown', key)
      others.forEach((o) => o.removeAttribute('inert'))
      document.documentElement.style.overflow = ''
      window.__lenis?.start()
      prev?.focus()
    }
  }, [open, onClose])
  if (!open) return null
  return (
    <div id="mobile-menu" ref={ref} role="dialog" aria-modal="true" aria-label="Menu" className="night fixed inset-0 z-50 flex flex-col overflow-y-auto bg-asphalt">
      <div className="wrap flex h-[var(--n-header-h)] shrink-0 items-center justify-end">
        <button type="button" onClick={onClose} className="-mr-2 h-11 px-2 text-[0.95rem] font-[600]">Close</button>
      </div>
      <nav aria-label="Mobile" className="wrap flex-1 pb-10">
        <ul>
          <li className="border-b border-white/15"><A to="/" className="d3 block py-3">Home</A></li>
          {NAV.map((n) => (
            <li key={n.to} className="border-b border-white/15 py-3">
              <A to={n.to} className="d3 block">{n.label}</A>
              {n.children ? (
                <ul className="mt-2 grid grid-cols-2 gap-x-4">
                  {n.children.map((c) => <li key={c.to}><A to={c.to} className="block py-2 text-white/75">{c.label}</A></li>)}
                </ul>
              ) : null}
            </li>
          ))}
          <li className="border-b border-white/15"><A to="/client-hub" className="block py-4 text-white/75">Client hub login</A></li>
        </ul>
        <div className="mt-8 flex flex-col gap-3">
          <A to="/request-a-quote" className="btn">Request a quote</A>
          <a href={SITE.phoneHref} className="btn btn-light tabular-nums">Call {SITE.phone}</a>
        </div>
      </nav>
    </div>
  )
}
