import A from '../components/A'
import PageHero from '../components/PageHero'
import CallBand from '../components/CallBand'
import { L } from '../components/Lines'
import GtaMap from '../components/GtaMap'
import Conditions from '../components/Weather'
import { Idx, PhotoDrift, Reveal } from '../components/Blocks'
import { SERVICES, type ServiceRoute } from '../data/services'

const ALT: Record<string, string> = {
  'plow-red': 'A red Western Wide-Out plow on a National Snow Removal pickup in a snowy lot at night',
  'lot-night': 'A cleared commercial parking lot at night',
  'night-truck': 'A National Snow Removal pickup with amber beacons on, on a snowy road at night',
  'plow-drive': 'A pickup with a red plow pushing snow off a driveway',
  salter: 'A salt spreader treating a paved walkway',
  'truck-rear': 'The back of a National Snow Removal pickup with a Tornado salt spreader on a snowy road',
  'snow-pile': 'A skid steer moving a large snow pile in a commercial lot',
  'plow-lot': 'A pickup with a red plow blade clearing a parking lot',
}

export default function ServicePage({ route }: { route: ServiceRoute }) {
  const { svc, city } = route
  const others = svc.cities.filter((c) => c !== city)
  return (
    <>
      <PageHero title={svc.h1(city)} lede={<p className="m-0">{svc.lede(city)}</p>} img={svc.img} alt={ALT[svc.img]} position="50% 60%"
        kicker={<A to="/services" className="ul">Services</A>}>
        <div className="fade mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <A to={`/request-a-quote/?city=${city}&type=${svc.kind==='commercial'?'Commercial':svc.kind==='residential'?'Residential':''}#quote-form`} className="btn">Request a free quote</A>
          <a href="tel:+18887078484" className="font-[600] tabular-nums text-blue-ink"><span className="ul ul-on">or call 1 (888) 707-8484</span></a>
        </div>
      </PageHero>

      <GtaMap key={city} mini={city} />
      <Conditions only={city} n="01" />

      <section className="wrap py-24 md:py-32" data-rv>
        <Idx n="02">The plan</Idx>
        <div className="grid12 mt-8 gap-y-10">
          <h2 className="d2 col-span-12 lg:col-span-6"><L>{svc.plan.title}</L></h2>
          <p className="lede col-span-12 lg:col-span-6 lg:col-start-7">{svc.plan.body}</p>
        </div>
      </section>

      <section className="border-t border-line bg-white" data-rv>
        <div className="wrap grid12 gap-y-12 py-24 md:py-32">
          <div className="col-span-12 lg:col-span-5">
            <Idx n="03">The work</Idx>
            <h2 className="d2 mt-8"><L>What's included</L></h2>
            <Reveal id={svc.img2} alt={ALT[svc.img2]} sizes="(min-width: 1024px) 38vw, 100vw" className="mt-10 aspect-[4/5] w-full max-lg:aspect-[4/3]" />
          </div>
          <dl className="col-span-12 m-0 lg:col-span-6 lg:col-start-7">
            {svc.included.map((x) => (
              <div key={x.t} className="border-t border-asphalt py-8 first:border-t-2">
                <dt className="h3">{x.t}</dt>
                <dd className="m-0 mt-3 max-w-[56ch] text-mute">{x.b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-24 md:py-32" data-rv>
        <div className="grid12 gap-y-8">
          <div className="col-span-12 lg:col-span-5"><Idx n="04">Clients</Idx><h2 className="d2 mt-8"><L>Who we do this for</L></h2></div>
          <ul className="col-span-12 m-0 list-none p-0 lg:col-span-6 lg:col-start-7">
            {svc.who.map((w) => <li key={w} className="border-b border-line py-3.5 text-[1.125rem] font-[520]">{w}</li>)}
          </ul>
        </div>
      </section>

      <section className="overflow-hidden pb-24 md:pb-32" aria-label="Photos from the route" data-rv><PhotoDrift /></section>

      <section className="bg-sky" data-rv>
        <div className="wrap grid12 gap-y-10 py-20 md:py-28">
          <div className="col-span-12 lg:col-span-5">
            <h2 className="d3">{svc.name} in other cities</h2>
            <ul className="mt-8 space-y-3">
              {others.map((c) => <li key={c}><A to={svc.slug(c)} className="text-[1.25rem] font-[600]"><span className="ul ul-on">{svc.h1(c)}</span></A></li>)}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h2 className="d3">Other services in {city}</h2>
            <ul className="mt-8 space-y-3">
              {SERVICES.filter((s) => s.kind !== svc.kind && s.cities.includes(city)).map((s) => (
                <li key={s.kind}><A to={s.slug(city)} className="text-[1.25rem] font-[600]"><span className="ul ul-on">{s.h1(city)}</span></A></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CallBand />
    </>
  )
}
