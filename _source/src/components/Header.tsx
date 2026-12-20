import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import A, { href } from './A'
import MobileMenu from './MobileMenu'
import { NAV, SITE } from '../data/site'
import { asset } from '../lib/env'

/** Transparent over every page's night hero; turns solid asphalt once you scroll, hides while scrolling down. */
export default function Header() {
  const { pathname } = useLocation()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const last = useRef(0)
  useEffect(() => {
    const on = () => {
      const y = window.scrollY
      setSolid(y > 40)
      setHidden(y > 420 && y > last.current + 2)
      if (y < last.current - 2) setHidden(false)
      last.current = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  const here = (to: string) => href(pathname).startsWith(href(to)) && to !== '/'
  return (
    <header data-header className={`night fixed inset-x-0 top-0 z-40 transition-[background-color,transform] duration-500 ${solid ? 'bg-asphalt/95' : 'bg-transparent'} ${hidden && !open ? '-translate-y-full' : ''}`} style={solid ? undefined : { backgroundImage: 'linear-gradient(180deg, rgba(27,33,37,.6), rgba(27,33,37,0))' }}>
      <div className="wrap flex h-[var(--n-header-h)] items-center gap-6">
        <A to="/" className="mr-auto block shrink-0" aria-label="National Snow Removal home">
          <img src={asset('brand/logo-white.svg')} alt="National Snow Removal" width={501} height={120} className="h-[34px] w-auto sm:h-[40px]" />
        </A>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.to} className="group relative">
                <A to={n.to} className={`block px-3 py-3 text-[0.95rem] font-[560] ${here(n.to) ? 'text-white' : 'text-white/80 hover:text-white'}`} aria-current={here(n.to) ? 'page' : undefined}>
                  <span className={here(n.to) ? 'ul ul-on' : 'ul'}>{n.label}</span>
                </A>
                {n.children ? (
                  <div className="invisible absolute left-0 top-full min-w-[240px] translate-y-1 bg-asphalt-2 p-2 opacity-0 shadow-[0_18px_40px_rgba(0,0,0,.35)] transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul>
                      {n.children.map((c) => (
                        <li key={c.to}><A to={c.to} className="block px-3 py-2.5 text-[0.95rem] text-white/80 hover:bg-white/5 hover:text-white">{c.label}</A></li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
        <a href={SITE.phoneHref} className="hidden text-[0.95rem] font-[600] tabular-nums text-white xl:block"><span className="ul">{SITE.phone}</span></a>
        <A to="/request-a-quote" className="btn hidden !min-h-[44px] !px-5 sm:inline-flex">Request a quote</A>
        <button type="button" className="-mr-2 flex h-11 items-center gap-2 px-2 text-[0.95rem] font-[600] text-white lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
          Menu
          <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true"><path d="M0 1h22M6 11h16" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}
