import PageHero from '../components/PageHero'
import CallBand from '../components/CallBand'
import { FAQ } from '../data/site'

export default function Faq() {
  return (
    <>
      <PageHero title="Questions" short img="shovel" alt="A crew member clearing snow by hand" position="50% 40%" lede={<p className="m-0">Billing, services and the areas we cover. If your question is not here, call 1 (888) 707-8484.</p>} />
      <section className="wrap py-20 md:py-28">
        {FAQ.map((g) => (
          <div key={g.group} className="grid12 gap-y-6 border-t-2 border-asphalt py-10 first:border-t-0 first:pt-0">
            <h2 className="d3 col-span-12 lg:col-span-4">{g.group}</h2>
            <div className="col-span-12 lg:col-span-8">
              {g.items.map((i) => (
                <details key={i.q} className="qa border-b border-line">
                  <summary className="flex items-start justify-between gap-6 py-5 text-[1.15rem] font-[620]">
                    <span>{i.q}</span>
                    <svg className="pm mt-1.5 shrink-0" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 0v18M0 9h18" stroke="currentColor" strokeWidth="2" /></svg>
                  </summary>
                  <p className="m-0 max-w-[62ch] pb-6 text-mute">{i.a}</p>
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
