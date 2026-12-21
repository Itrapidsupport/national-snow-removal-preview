import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import A, { href } from './A'
import { CREW_APP, NAV, SITE } from '../data/site'

/** Blue menu sheet (full screen on phones, left panel on tablets; desktop uses the inline menu): focus trap, Escape/backdrop
 *  close, scroll lock, main/footer inert. */
export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const here = (to: string) => (to === '/' ? pathname === '/' : href(pathname).startsWith(href(to)))
  useEffect(() => {
    if (!open) return
    const el = ref.current!
    const prev = document.activeElement as HTMLElement | null
    const others = [document.getElementById('main'), document.querySelector('footer'), document.querySelector('.nh-panel')].filter(Boolean) as HTMLElement[]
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
  const cur = (to: string) => (here(to) ? 'page' as const : undefined)
  return (
    <div className="nm-wrap">
      <div className="nm-backdrop" aria-hidden="true" onClick={onClose} />
      <div id="mobile-menu" ref={ref} role="dialog" aria-modal="true" aria-label="Menu" className="nm">
        <div className="nm-head">
          <button type="button" onClick={onClose} className="nm-close" aria-label="Close menu">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            <span>Close</span>
          </button>
        </div>
        <nav aria-label="Main" className="nm-nav">
          <ul>
            <li className="nm-item"><A to="/" className="nm-link" aria-current={cur('/')}>Home</A></li>
            {NAV.map((n) => (
              <li key={n.label} className="nm-item">
                {n.external ? <a href={n.to} className="nm-link" rel="noopener">{n.label}</a> : <A to={n.to} className="nm-link" aria-current={n.children ? undefined : cur(n.to)}>{n.label}</A>}
                {n.children ? (
                  <ul className="nm-sub">
                    {n.children.map((c) => (
                      <li key={c.to} className={c.sub ? 'contents' : undefined}>
                        <A to={c.to} className="nm-sublink" aria-current={cur(c.to)}>{c.label}{c.note ? <small>{c.note}</small> : null}</A>
                        {c.sub ? <div className="nm-faq">{c.sub.map((s) => <A key={s.to} to={s.to}>{s.label}</A>)}</div> : null}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
            <li className="nm-item"><A to="/contact-us" className="nm-sublink nm-small">Contact us</A></li>
            <li className="nm-item"><a href={CREW_APP} className="nm-sublink nm-small">Crew and office sign-in</a></li>
          </ul>
          <div className="nm-ctas">
            <A to="/request-a-quote" className="nh-btn nh-quote">Request a Quote</A>
            <a href={SITE.phoneHref} className="nh-btn nh-phone">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" /></svg>
              <span className="tabular-nums">Call {SITE.phone}</span>
            </a>
          </div>
        </nav>
      </div>
    </div>
  )
}
