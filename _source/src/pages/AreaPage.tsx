import PageHero from '../components/PageHero'
import GtaMap from '../components/GtaMap'
import Conditions from '../components/Weather'
import { Reviews } from '../components/Blocks'
import CallBand from '../components/CallBand'
import A from '../components/A'
import { SERVICES, type City } from '../data/services'
import { AREAS, areaPath, type AreaDef } from '../data/nsr'
import { SITE } from '../data/site'

/** One service-area page: map of the municipality with approximate property dots, live radar layer, services, forecast. */
export default function AreaPage({ area }: { area: AreaDef }) {
  const res = area.residential
  const city = area.name as City
  const quote = `/request-a-quote/?city=${encodeURIComponent(area.name)}${res ? '' : '&type=Commercial'}#quote-form`
  return (
    <>
      <PageHero title={`Snow removal in ${area.name}`} img={area.img} alt={area.alt} position="50% 55%"
        kicker={<><A to="/service-areas" className="ul ul-on">Service areas</A>{area.coming ? <span className="soon">{area.coming}</span> : null}</>}
        lede={<p className="m-0">{area.lede}</p>}>
        <div className="fade mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <A to={quote} className="btn">{res ? `Get a quote in ${area.name}` : 'Get a commercial quote'}</A>
          <a href={SITE.phoneHref} className="font-[600] tabular-nums text-blue-ink"><span className="ul ul-on">or call {SITE.phone}</span></a>
        </div>
      </PageHero>

      <GtaMap key={area.id} mini={area.name} count={area.properties} />
      {res ? <Conditions only={area.name} n="02" /> : null}

      <section className="wrap py-20 md:py-28" data-rv aria-labelledby="area-svc">
        <div className="grid12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <h2 id="area-svc" className="d2">{res ? `Services in ${area.name}` : `What we offer in ${area.name}`}</h2>
            <p className="lede muted mt-6">{res ? 'Homes and commercial properties, on one seasonal contract that covers every snowfall.' : 'Plowing, salting, ice control and snow hauling for commercial properties. Residential service follows with the 2027/2028 season.'}</p>
          </div>
          <ul className="area-cards col-span-12 lg:col-span-7">
            {SERVICES.map((s) => {
              const here = s.cities.includes(city)
              const to = here ? s.slug(city) : s.slug('Brampton')
              return (
                <li key={s.kind}>
                  <A to={to} className="area-card">
                    <span className="h3">{s.name}</span>
                    <span className="muted">{s.short}</span>
                  </A>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="bg-sky" data-rv aria-labelledby="area-other">
        <div className="wrap py-16 md:py-20">
          <h2 id="area-other" className="d3">Other service areas</h2>
          <ul className="area-links mt-8">
            {AREAS.filter((a) => a.id !== area.id).map((a) => (
              <li key={a.id}><A to={areaPath(a.id)} className="area-link"><span>{a.name}</span>{a.coming ? <small>{a.coming.replace('Woodbridge and Kleinburg: ', 'Woodbridge, Kleinburg ')}</small> : <small>Homes and businesses</small>}</A></li>
            ))}
          </ul>
        </div>
      </section>

      <Reviews n="03" />
      <CallBand />
    </>
  )
}
