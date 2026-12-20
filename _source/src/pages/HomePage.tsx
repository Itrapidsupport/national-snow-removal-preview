import A from '../components/A'
import Img from '../components/Img'
import { L } from '../components/Lines'
import HeroFilm from '../components/HeroFilm'
import FilmLightbox from '../components/FilmLightbox'
import StormStack from '../components/StormStack'
import GtaMap from '../components/GtaMap'
import CallBand from '../components/CallBand'
import Conditions, { StormBar } from '../components/Weather'
import { Counter, Idx, PhotoDrift, Reveal, Reviews, ServiceCards } from '../components/Blocks'
import { SITE } from '../data/site'

const TERMS: [string, string][] = [
  ['Big storms are included', 'The seasonal rate covers the whole winter. There is no extra charge for a major storm.'],
  ['Light winters, same contract', 'You are paying for a crew that is ready all season, not per snowfall.'],
  ['Pay once or monthly', 'In full by November 1st, or spread over a monthly payment plan.'],
  ['Quotes within 3 days', 'Quotes are free and processed within 3 days of your request.'],
]

export default function HomePage() {
  return (
    <>
      <section className="night hero hero-rise relative isolate flex min-h-[100svh] flex-col overflow-hidden">
        <HeroFilm position="50% 50%" />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="wrap relative mt-auto pb-10 pt-36 md:pb-14">
          <p className="meta fade mb-6 inline-flex items-center gap-3 text-white/90"><span className="inline-block h-2 w-2 rounded-full bg-beacon" aria-hidden="true" />Now booking winter {SITE.season}, residential and commercial</p>
          <h1 className="d1 hero-h1 max-w-[13ch]">
            <L i={0}>When it snows</L> <L i={1}>overnight, we're</L> <L i={2}>already <span className="text-[#7cc4ea]">out.</span></L>
          </h1>
          <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
            <p className="lede text-white/90 md:col-span-6 lg:col-span-5">National Snow Removal plows and salts homes in Brampton, Mississauga and Caledon, and commercial properties across the GTA. Seasonal contracts, crews on standby all winter, since 2010.</p>
            <div className="fade flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-6 md:justify-end lg:col-span-7">
              <A to="/request-a-quote" className="btn">Request a free quote</A>
              <FilmLightbox />
            </div>
          </div>
        </div>
        <StormBar className="relative" link />
      </section>

      <Conditions n="01" />

      <section className="py-24 md:py-36" data-rv>
        <div className="wrap grid12 gap-y-14">
          <div className="col-span-12 lg:col-span-6">
            <Idx n="02">Who we are</Idx>
            <h2 className="d2 mt-8"><L>A Brampton crew that works the night shift</L></h2>
            <p className="lede mt-8">We started in Peel Region in 2010 and we are still based there. Snow falls on its own schedule, so our crews are on standby around the clock for the whole winter, overnight included.</p>
            <dl className="figs mt-12">
              <div><dt>Clearing snow since</dt><dd><Counter to={SITE.since} /></dd></div>
              <div><dt>Homes every season</dt><dd><Counter to={500} suffix="+" /></dd></div>
              <div><dt>On standby all winter</dt><dd>24/7</dd></div>
            </dl>
            <A to="/about-us" className="mt-10 inline-block font-[600] text-blue-ink"><span className="ul ul-on">About the company</span></A>
          </div>
          <div className="duo col-span-12 lg:col-span-6">
            <Reveal id="night-truck" alt="A National Snow Removal pickup with amber beacons on, on a snowy road at night" sizes="(min-width: 1024px) 34vw, 70vw" className="duo-a" />
            <Reveal id="truck-side" alt="A National Snow Removal plow truck seen from the side" sizes="(min-width: 1024px) 22vw, 45vw" className="duo-b" from="left" />
          </div>
        </div>
      </section>

      <StormStack n="03" />

      <section className="bg-white py-24 md:py-36" aria-labelledby="svc-h" data-rv>
        <div className="wrap">
          <Idx n="04">What we do</Idx>
          <div className="grid12 mt-8 items-end gap-y-6">
            <h2 id="svc-h" className="d2 col-span-12 lg:col-span-7"><L>Four ways we keep a property open</L></h2>
            <p className="lede muted col-span-12 lg:col-span-4 lg:col-start-9">Residential work in Brampton, Mississauga and Caledon. Commercial snow and ice management anywhere in the GTA.</p>
          </div>
        </div>
        <div className="wrap mt-14"><ServiceCards /></div>
        <div className="wrap mt-10"><A to="/services" className="font-[600] text-blue-ink"><span className="ul ul-on">All services</span></A></div>
      </section>

      <section className="overflow-hidden py-24 md:py-36" aria-labelledby="kit-h" data-rv>
        <div className="wrap">
          <Idx n="05">On the route</Idx>
          <div className="grid12 mt-8 items-end gap-y-6">
            <h2 id="kit-h" className="d2 col-span-12 lg:col-span-7"><L>The trucks, machines and people doing the work</L></h2>
            <p className="lede muted col-span-12 lg:col-span-4 lg:col-start-9">Plow trucks, salt spreaders, skid steers and sidewalk machines, plus Toro snowblowers and hand shovels for tight driveways.</p>
          </div>
        </div>
        <div className="mt-14"><PhotoDrift /></div>
        <div className="wrap mt-10"><A to="/products" className="font-[600] text-blue-ink"><span className="ul ul-on">Equipment and products</span></A></div>
      </section>

      <section className="night band relative isolate overflow-hidden" data-rv>
        <Img id="plow-drive" alt="A pickup with a red plow blade pushing heavy snow off a driveway" sizes="100vw" par className="absolute inset-0 -z-10 h-full w-full" position="50% 55%" />
        <div className="band-scrim" aria-hidden="true" />
        <div className="wrap relative flex min-h-[78vh] flex-col justify-end py-16 md:min-h-[92vh] md:py-24">
          <p className="meta m-0 text-white/80">Seasonal contracts</p>
          <p className="statement mt-5 max-w-[15ch]"><L i={0}>Sign once. We come</L> <L i={1}>back every time</L> <L i={2}>it snows.</L></p>
        </div>
      </section>

      <section className="night py-24 md:py-36" aria-labelledby="map-h" data-rv>
        <div className="wrap grid12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <Idx n="06">Where we work</Idx>
            <h2 id="map-h" className="d2 mt-8"><L>Based in Brampton. Working across the GTA.</L></h2>
            <p className="lede mt-6 text-white/80">Homes in Brampton, Mississauga and Caledon. Commercial sites across the GTA.</p>
            <ul className="citylist mt-10">
              {['Brampton', 'Mississauga', 'Caledon', 'Toronto', 'Etobicoke', 'Vaughan', 'Woodbridge', 'North York'].map((c, i) => (
                <li key={c}><span className={i < 3 ? 'text-[#7cc4ea]' : ''}>{c}</span><span className="meta text-white/55">{i < 3 ? 'Homes and commercial' : 'Commercial'}</span></li>
              ))}
            </ul>
            <A to="/service-areas" className="mt-8 inline-block font-[600] text-white"><span className="ul ul-on">See every service area</span></A>
          </div>
          <div className="col-span-12 lg:col-span-8"><GtaMap /></div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-36" aria-labelledby="terms-h" data-rv>
        <div className="wrap grid12 items-center gap-y-12">
          <Reveal id="blower" alt="A crew member clearing a driveway with a Toro snowblower" sizes="(min-width: 1024px) 45vw, 100vw" className="col-span-12 aspect-[4/3] lg:col-span-6 lg:aspect-[5/6]" from="right" position="88% 50%" />
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Idx n="07">Season contracts</Idx>
            <h2 id="terms-h" className="d2 mt-8"><L>How a season contract works</L></h2>
            <p className="lede mt-6">You sign once and we come back every time it snows, without a call from you. The price covers the whole winter.</p>
            <dl className="terms mt-10">
              {TERMS.map(([k, v], i) => (
                <div key={k}><dt><span className="meta block text-blue-ink" aria-hidden="true">0{i + 1}</span><span className="h3 mt-3 block">{k}</span></dt><dd className="m-0 mt-2 text-mute">{v}</dd></div>
              ))}
            </dl>
            <A to="/faq" className="mt-10 inline-block font-[600] text-blue-ink"><span className="ul ul-on">More questions answered</span></A>
          </div>
        </div>
      </section>

      <Reviews n="08" />

      <CallBand />
    </>
  )
}
