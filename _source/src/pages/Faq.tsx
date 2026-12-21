import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CallBand from '../components/CallBand'
import A from '../components/A'
import { FAQ } from '../data/site'

const ICON: Record<string, string> = {
  service: 'M7 18.5h10.2a4.3 4.3 0 0 0 .6-8.56A6 6 0 0 0 6.3 11.1 3.7 3.7 0 0 0 7 18.5Z',
  billing: 'M3 5.5h18v13H3zM3 9.5h18M6.5 14.5h4',
  general: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 8v6m0-9.5v.5',
}

export default function Faq() {
  const { hash } = useLocation()
  useEffect(() => {
    const el = hash ? document.getElementById(hash.slice(1)) : null
    if (!el) return
    const t = window.setTimeout(() => {
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -150, immediate: true, force: true })
      else el.scrollIntoView({ block: 'start' })
      el.focus({ preventScroll: true })
    }, 60)
    return () => clearTimeout(t)
  }, [hash])
  return (
    <>
      <PageHero title="Frequently asked questions" short img="shovel" alt="A crew member clearing snow by hand" position="50% 40%" lede={<p className="m-0">Service, billing and general questions. If yours is not here, call 1 (888) 707-8484.</p>}>
        <nav className="faq-jump fade" aria-label="FAQ sections">
          {FAQ.map((g) => <A key={g.id} to={`/faq#${g.id}`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICON[g.id]} /></svg>{g.group}</A>)}
        </nav>
      </PageHero>
      <section className="wrap py-16 md:py-24">
        {FAQ.map((g) => (
          <div key={g.id} id={g.id} className="faq-group grid12 gap-y-6" tabIndex={-1}>
            <h2 className="d3 col-span-12 lg:col-span-4">{g.group}</h2>
            <div className="col-span-12 lg:col-span-8">
              {g.items.map((i) => (
                <details key={i.q} className="qa">
                  <summary>
                    <span>{i.q}</span>
                    <svg className="pm" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 1v16M1 9h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                  </summary>
                  <p>{i.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>
      <CallBand />
    </>
  )
}
