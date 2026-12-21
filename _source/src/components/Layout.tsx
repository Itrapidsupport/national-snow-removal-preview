import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer, { ClientStrip } from './Footer'
import Seo from '../lib/Seo'
import { SmoothScroll } from '../motion/SmoothScroll'
import { useMotionScan } from '../motion/scan'

export default function Layout() {
  const { pathname } = useLocation()
  const first = useRef(true)
  useMotionScan(pathname)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    const l = window.__lenis
    if (l) l.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])
  return (
    <SmoothScroll anchorOffset={0}>
      <a href="#main" className="skip">Skip to content</a>
      <Seo />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <ClientStrip />
      <Footer />
    </SmoothScroll>
  )
}
