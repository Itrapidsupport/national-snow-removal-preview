import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { towns, types, frequency, sizeLabel } from '../components/Planner'
import PageHero from '../components/PageHero'
import { JOBBER, SITE } from '../data/site'

/** NSR's own Jobber work-request form, embedded the way the live site embeds it (Jobber's snippet + stylesheet).
 *  Loaded once after hydration; the direct link stays visible in case the embed is blocked. */
function JobberForm() {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  useEffect(() => {
    const w = window as Window & { __nsrJobber?: boolean }
    const box = document.getElementById(JOBBER.id)
    if (!box) return
    const done = () => { if (box.querySelector('iframe')) setState('ready') }
    const mo = new MutationObserver(done)
    mo.observe(box, { childList: true, subtree: true })
    const fail = window.setTimeout(() => { if (!box.querySelector('iframe')) setState('failed') }, 15000)
    if (!w.__nsrJobber) {
      w.__nsrJobber = true
      const css = document.createElement('link')
      css.rel = 'stylesheet'; css.href = JOBBER.embedCss; css.media = 'screen'
      document.head.appendChild(css)
      const s = document.createElement('script')
      s.src = JOBBER.embedJs
      s.setAttribute('clienthub_id', JOBBER.id)
      s.setAttribute('form_url', JOBBER.embedForm)
      s.onerror = () => setState('failed')
      document.body.appendChild(s)
    } else done()
    return () => { mo.disconnect(); clearTimeout(fail) }
  }, [])
  return (
    <div className="jobber-wrap" data-state={state}>
      <div id={JOBBER.id} className="jobber-inline-work-request jobber-spinner" />
      {state === 'loading' ? <p className="jobber-note">Loading the request form…</p> : null}
      {state === 'failed' ? <p className="jobber-note">The form did not load here. <a className="ul ul-on" href={JOBBER.request} rel="noopener">Open the request form</a> or call {SITE.phone}.</p> : null}
    </div>
  )
}

export default function Quote() {
  const { search, hash } = useLocation()
  const [ready, activate] = useState(false)
  useEffect(() => activate(true), [])
  useEffect(() => {
    if (ready && hash === '#quote-form') {
      const el = document.getElementById('quote-form')
      el?.scrollIntoView({ block: 'start' }); el?.focus({ preventScroll: true })
    }
  }, [ready, hash, search])
  const params = new URLSearchParams(ready ? search : '')
  const selected = (key: string, values: string[]) => values.find((v) => v === params.get(key))
  const type = selected('type', types), size = Number(params.get('size')), freq = selected('frequency', frequency), city = selected('city', towns)
  const summary = type && freq && Number.isInteger(size) && size >= 1 && size <= (type === 'Residential' ? 10 : 100) ? `${type} property${city ? ` in ${city}` : ''}. ${type === 'Residential' ? 'Driveway capacity' : 'Area to clear'}: ${sizeLabel(type, size)}. Requested visits: ${freq.toLowerCase()}.` : undefined
  return (
    <>
      <PageHero title="Request a quote" short img="plow-drive" alt="A pickup with a red plow blade pushing snow off a driveway" position="50% 55%" kicker={<>Now booking winter {SITE.season}</>}
        lede={<p className="m-0">Tell us about you and your property and we will send a free quote to your email.</p>} />
      <section className="wrap py-16 md:py-24">
        <div className="grid12 gap-y-14">
          <aside className="col-span-12 lg:col-span-4">
            <p className="meta text-mute">Rather talk it through?</p>
            <a href={SITE.phoneHref} className="d3 mt-2 block tabular-nums hover:text-blue-ink">{SITE.phoneShort}</a>
            <ul className="quote-points mt-10">
              <li>Seasonal contracts cover the whole winter, big storms included.</li>
              <li>Pay by November 1st or monthly on a payment plan.</li>
              <li>Homes in Brampton, Mississauga and Caledon. Commercial properties anywhere in the GTA.</li>
            </ul>
          </aside>
          <div id="quote-form" tabIndex={-1} className="col-span-12 lg:col-span-7 lg:col-start-6">
            {summary ? <p className="quote-plan"><span className="font-[650]">Your plan from the map:</span> {summary} Add it to the details box below.</p> : null}
            <JobberForm />
          </div>
        </div>
      </section>
    </>
  )
}
