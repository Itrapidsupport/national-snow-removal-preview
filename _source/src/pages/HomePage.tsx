import Planner from '../components/Planner'
import Compare from '../components/Compare'
import A from '../components/A'
import Img from '../components/Img'
import { L } from '../components/Lines'
import HeroFilm from '../components/HeroFilm'
import FilmLightbox from '../components/FilmLightbox'
import StormStack from '../components/StormStack'
import GtaMap from '../components/GtaMap'
import CallBand from '../components/CallBand'
import Conditions from '../components/Weather'
import { StatTiles, WhyChoose } from '../components/Brand'
import { Idx, PhotoDrift, Reveal, Reviews, ServiceCards } from '../components/Blocks'
import { SITE } from '../data/site'

const TERMS: [string, string][] = [
  ['Big storms are included', 'The seasonal rate covers the whole winter. There is no extra charge for a major storm.'],
  ['Light winters, same contract', 'You are paying for a crew that is ready all season, not per snowfall.'],
  ['Pay once or monthly', 'In full by November 1st, or spread over a monthly payment plan.'],
  ['Free quotes', 'Tell us about the property and the quote comes to your email.'],
]

export default function HomePage() {
  return (
    <>
      <section className="hero-light hero-rise" aria-labelledby="hero-h">
        <div className="wrap hero-light-grid">
          <div className="hero-light-copy">
            <p className="phero-kicker kicker-line fade"><span className="kicker-dot" aria-hidden="true" />Now booking winter {SITE.season}, residential and commercial</p>
            <h1 id="hero-h" className="d1 hero-h1">
              <L i={0}>When it snows</L> <L i={1}>overnight, we're</L> <L i={2}>already out.</L>
            </h1>
            <p className="lede hero-light-lede">National Snow Removal plows and salts homes in Brampton, Mississauga and Caledon, and commercial properties across the GTA. Seasonal contracts, crews on standby all winter, since 2010.</p>
            <div className="fade hero-light-ctas">
              <A to="/request-a-quote" className="btn">Request a free quote</A>
              <a className="map-jump" href="#coverage" onClick={() => document.getElementById('coverage')?.focus({ preventScroll: true })}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m2 5 6-3 8 3 6-3v17l-6 3-8-3-6 3zM8 2v17m8-14v17"/></svg>Service map</a>
            </div>
          </div>
          <div className="hero-light-media fade">
            <div className="hero-film-frame">
              <HeroFilm position="50% 50%" />
            </div>
            <div className="hero-film-cta"><FilmLightbox /></div>
          </div>
        </div>
        <div className="wrap"><StatTiles className="hero-stats" /></div>
      </section>

      <GtaMap />
      <Conditions n="02" />

      <WhyChoose />

      <section className="py-24 md:py-32" data-rv>
        <div className="wrap grid12 gap-y-14">
          <div className="col-span-12 lg:col-span-6">
            <Idx n="03">Who we are</Idx>
            <h2 className="d2 mt-8"><L>A Brampton crew that works the night shift</L></h2>
            <p className="lede mt-8">We started in Peel Region in 2010 and we are still based there. Snow falls on its own schedule, so our crews are on standby around the clock for the whole winter, overnight included.</p>
            <A to="/about-us" className="mt-10 inline-block font-[600] text-blue-ink"><span className="ul ul-on">About the company</span></A>
          </div>
          <div className="duo col-span-12 lg:col-span-6">
            <Reveal id="night-truck" alt="A National Snow Removal pickup with amber beacons on, on a snowy road at night" sizes="(min-width: 1024px) 34vw, 70vw" className="duo-a" />
            <Reveal id="truck-side" alt="A National Snow Removal plow truck seen from the side" sizes="(min-width: 1024px) 22vw, 45vw" className="duo-b" from="left" />
          </div>
        </div>
      </section>

      <StormStack n="04" />

      <section className="bg-white py-24 md:py-32" aria-labelledby="svc-h" data-rv>
        <div className="wrap">
          <Idx n="05">What we do</Idx>
          <div className="grid12 mt-8 items-end gap-y-6">
            <h2 id="svc-h" className="d2 col-span-12 lg:col-span-7"><L>Five ways we keep a property open</L></h2>
            <p className="lede muted col-span-12 lg:col-span-4 lg:col-start-9">Residential work in Brampton, Mississauga and Caledon. Commercial snow and ice management anywhere in the GTA.</p>
          </div>
        </div>
        <div className="wrap mt-14"><ServiceCards /></div>
        <div className="wrap mt-10"><A to="/services" className="font-[600] text-blue-ink"><span className="ul ul-on">All services</span></A></div>
      </section>

      <Planner />

      <section className="overflow-hidden py-24 md:py-32" aria-labelledby="kit-h" data-rv>
        <div className="wrap">
          <Idx n="07">On the route</Idx>
          <div className="grid12 mt-8 items-end gap-y-6">
            <h2 id="kit-h" className="d2 col-span-12 lg:col-span-7"><L>The trucks, machines and people doing the work</L></h2>
            <p className="lede muted col-span-12 lg:col-span-4 lg:col-start-9">Plow trucks, salt spreaders, skid steers and sidewalk machines, plus Toro snowblowers and hand shovels for tight driveways.</p>
          </div>
        </div>
        <Compare />
        <div className="mt-14"><PhotoDrift /></div>
        <div className="wrap mt-10"><A to="/products" className="font-[600] text-blue-ink"><span className="ul ul-on">Equipment and products</span></A></div>
      </section>

      <section className="night band relative isolate overflow-hidden" data-rv>
        <Img id="plow-drive" alt="A pickup with a red plow blade pushing heavy snow off a driveway" sizes="100vw" par className="absolute inset-0 -z-10 h-full w-full" position="50% 55%" />
        <div className="band-scrim" aria-hidden="true" />
        <div className="wrap relative flex min-h-[70vh] flex-col justify-end py-16 md:min-h-[84vh] md:py-24">
          <p className="meta m-0 text-white">Seasonal contracts</p>
          <p className="statement mt-5 max-w-[15ch]"><L i={0}>Sign once. We come</L> <L i={1}>back every time</L> <L i={2}>it snows.</L></p>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32" aria-labelledby="terms-h" data-rv>
        <div className="wrap grid12 items-center gap-y-12">
          <Reveal id="blower" alt="A crew member clearing a driveway with a Toro snowblower" sizes="(min-width: 1024px) 45vw, 100vw" className="col-span-12 aspect-[4/3] lg:col-span-6 lg:aspect-[5/6] rounded-photo" from="right" position="88% 50%" />
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Idx n="08">Season contracts</Idx>
            <h2 id="terms-h" className="d2 mt-8"><L>How a season contract works</L></h2>
            <p className="lede mt-6">You sign once and we come back every time it snows, without a call from you. The price covers the whole winter.</p>
            <dl className="terms mt-10">
              {TERMS.map(([k, v]) => (
                <div key={k}><dt><span className="h3 block">{k}</span></dt><dd className="m-0 mt-2 text-mute">{v}</dd></div>
              ))}
            </dl>
            <A to="/faq" className="mt-10 inline-block font-[600] text-blue-ink"><span className="ul ul-on">More questions answered</span></A>
          </div>
        </div>
      </section>

      <Reviews n="09" />

      <CallBand />
    </>
  )
}
