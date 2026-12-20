import A from '../components/A'
import Img from '../components/Img'
import { L } from '../components/Lines'
import HeroFilm from '../components/HeroFilm'
import FilmLightbox from '../components/FilmLightbox'
import StormNight from '../components/StormNight'
import ServiceIndex from '../components/ServiceIndex'
import AreaMap from '../components/AreaMap'
import { REVIEWS, SITE } from '../data/site'

const LEDGER: [string, string][] = [
  ['Since', '2010, from a yard on Intermodal Drive in Brampton'],
  ['Homes', '500+ driveways cleared every season in Brampton, Mississauga and Caledon'],
  ['Commercial', 'Retail plazas, offices, warehouses, industrial yards and condo lots across the GTA'],
  ['Standby', '24/7 through the winter, with emergency dispatch on 1 (888) 707-8484'],
]

export default function Home() {
  return (
    <>
      <section className="night hero-rise relative isolate flex min-h-[100svh] flex-col justify-start overflow-hidden md:justify-end">
        <HeroFilm />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(27,33,37,.6)_0%,rgba(27,33,37,.2)_30%,rgba(27,33,37,.45)_55%,rgba(27,33,37,.9)_100%)] md:bg-[linear-gradient(90deg,rgba(27,33,37,.82)_0%,rgba(27,33,37,.45)_50%,rgba(27,33,37,.1)_75%),linear-gradient(0deg,rgba(27,33,37,.75)_0%,rgba(27,33,37,0)_45%)]" />
        <div className="wrap relative pb-10 pt-40 md:pb-16">
          <p className="meta fade mb-6 inline-flex items-center gap-3 text-white/85"><span className="inline-block h-2 w-2 rounded-full bg-beacon" aria-hidden="true" />Now booking winter {SITE.season}, residential and commercial</p>
          <h1 className="d1 hero-h1">
            <L i={0}>When it snows</L> <L i={1}>overnight, we're</L> <L i={2}>already out.</L>
          </h1>
          <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
            <p className="lede text-white/85 md:col-span-6 lg:col-span-5">National Snow Removal plows and salts homes in Brampton, Mississauga and Caledon, and commercial properties across the GTA. Seasonal contracts, crews on standby all winter, since 2010.</p>
            <div className="fade flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-6 md:justify-end lg:col-span-7">
              <A to="/request-a-quote" className="btn">Request a free quote</A>
              <FilmLightbox />
            </div>
          </div>
          <p className="fade mt-6 text-white/75 md:text-right">or call <a href={SITE.phoneHref} className="font-[600] tabular-nums text-white"><span className="ul ul-on">{SITE.phone}</span></a></p>
        </div>
      </section>

      <section className="wrap py-24 md:py-36" data-rv>
        <div className="grid12 gap-y-12">
          <h2 className="d2 col-span-12 lg:col-span-6"><L>A Brampton crew that works the night shift</L></h2>
          <div className="col-span-12 lg:col-span-6">
            <p className="lede">We started in Peel Region in 2010 and we are still based there. Snow falls on its own schedule, so our crews are on standby around the clock for the whole winter, overnight included.</p>
            <dl className="mt-12 border-t border-line">
              {LEDGER.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="meta pt-1 text-mute">{k}</dt>
                  <dd className="m-0 font-[520]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <StormNight />

      <ServiceIndex />

      <section className="bg-white py-24 md:py-36" data-rv>
        <div className="wrap grid12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="d2"><L>Where we work</L></h2>
            <p className="lede muted mt-6">Homes in Brampton, Mississauga and Caledon. Commercial sites across the GTA, including Toronto, Etobicoke, Vaughan, Woodbridge and North York.</p>
            <A to="/service-areas" className="mt-8 inline-block font-[600] text-blue-ink"><span className="ul ul-on">See every service area</span></A>
          </div>
          <div className="col-span-12 lg:col-span-8"><AreaMap /></div>
        </div>
      </section>

      <section className="relative" data-rv>
        <Img id="plow-drive" alt="A pickup with a red plow blade pushing heavy snow off a driveway" sizes="100vw" par className="h-[62vh] min-h-[380px] w-full md:h-[86vh]" position="50% 55%" />
      </section>

      <section className="wrap py-24 md:py-36" data-rv>
        <div className="grid12 gap-y-10">
          <h2 className="d2 col-span-12 lg:col-span-5"><L>How a season contract works</L></h2>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="lede">You sign once and we come back every time it snows, without a call from you. The price covers the whole winter.</p>
            <dl className="mt-10 border-t border-line">
              {[
                ['Big storms', 'No extra charge. The seasonal rate includes major storms.'],
                ['Light winters', 'The contract stays the same. You are paying for a crew that is ready all season, not per snowfall.'],
                ['Payment', 'In full by November 1st, or monthly on a payment plan.'],
                ['Quotes', 'Free, and processed within 3 days of your request.'],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="meta pt-1 text-mute">{k}</dt>
                  <dd className="m-0">{v}</dd>
                </div>
              ))}
            </dl>
            <A to="/faq" className="mt-8 inline-block font-[600] text-blue-ink"><span className="ul ul-on">More questions answered</span></A>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-24 md:py-32" aria-labelledby="rev-h" data-rv>
        <div className="wrap">
          <h2 id="rev-h" className="meta text-mute">From Google reviews</h2>
          <div className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-3">
            {REVIEWS.map((r, k) => (
              <figure key={r.name} className={`m-0 ${k === 0 ? 'md:col-span-3 md:max-w-[62rem]' : ''}`}>
                <blockquote className={`m-0 text-pretty ${k === 0 ? 'text-[clamp(1.6rem,2.8vw,2.6rem)] font-[600] leading-[1.22] tracking-[-0.01em]' : 'text-[1.2rem] leading-[1.5]'}`}>"{r.text}"</blockquote>
                <figcaption className="meta mt-5 text-mute">{r.name}, {r.when}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
