import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { towns, types, frequency, sizeLabel, service } from '../components/Planner'
import PageHero from '../components/PageHero'
import PreviewForm from '../components/PreviewForm'
import { SITE } from '../data/site'

export default function Quote() {
  const {search,hash}=useLocation()
  // Prerendered Pages HTML always has blank fields. Apply only allowlisted selections after hydration.
  const [ready,activate]=useState(false)
  useEffect(()=>activate(true),[])
  useEffect(()=>{
    if(ready && hash==='#quote-form'){
      const el=document.getElementById('quote-form')
      el?.scrollIntoView({block:'start'});el?.focus({preventScroll:true})
    }
  },[ready,hash,search])
  const params=new URLSearchParams(ready?search:'')
  const selected=(key:string,values:string[])=>values.find(v=>v===params.get(key))
  const type=selected('type',types), size=Number(params.get('size')), freq=selected('frequency',frequency)
  const summary=type && freq && Number.isInteger(size) && size>=1 && size<=(type==='Residential'?10:100) ? `${type==='Residential'?'Driveway capacity':'Area to clear'}: ${sizeLabel(type,size)}. Requested visits: ${freq.toLowerCase()}.` : undefined
  return (
    <>
      <PageHero title="Request a quote" short img="plow-drive" alt="A pickup with a red plow blade pushing snow off a driveway" position="50% 55%" kicker={<>Now booking winter {SITE.season}</>}
        lede={<p className="m-0">Tell us about you and your property and we will send a free quote. Quotes are processed within 3 days of your request.</p>} />
      <section className="wrap py-20 md:py-28">
        <div className="grid12 gap-y-14">
          <aside className="col-span-12 lg:col-span-4">
            <p className="meta text-mute">Rather talk it through?</p>
            <a href={SITE.phoneHref} className="d3 mt-2 block tabular-nums hover:text-blue-ink">{SITE.phoneShort}</a>
            <ul className="mt-10 space-y-3 border-t border-line pt-6 text-mute">
              <li>Seasonal contracts cover the whole winter, big storms included.</li>
              <li>Pay by November 1st or monthly on a payment plan.</li>
              <li>Residential: Brampton, Mississauga and Caledon. Commercial: anywhere in the GTA.</li>
            </ul>
          </aside>
          <div id="quote-form" tabIndex={-1} className="col-span-12 lg:col-span-7 lg:col-start-6">
            <p className="mb-10 text-mute">Design preview: this form checks your entries but does not send anything.</p>
            {summary && <p className="mb-6 font-semibold text-blue-ink">{summary}</p>}
            <PreviewForm key={ready?search:''} submit="Request my quote" done="Preview only: nothing was sent. On the live site this goes to the NSR office." fields={[
              { name: 'name', label: 'Full name', required: true, autoComplete: 'name', half: true },
              { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', half: true },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
              { name: 'type', label: 'Property type', type: 'select', required: true, options: types, initial: type, half: true },
              { name: 'city', label: 'City', type: 'select', required: true, options: towns, initial: selected('city',towns), half: true },
              { name: 'address', label: 'Property address', required: true, autoComplete: 'street-address' },
              { name: 'service', label: 'Service', type: 'select', required: true, options: service, initial: selected('service',service) },
              { name: 'notes', initial: summary, label: 'Anything we should know', type: 'textarea', required: false, hint: 'Driveway size, number of cars, walkways, stairs, lot size or entrances.' },
            ]} />
          </div>
        </div>
      </section>
    </>
  )
}