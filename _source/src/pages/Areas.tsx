import PageHero from '../components/PageHero'
import GtaMap from '../components/GtaMap'
import Conditions from '../components/Weather'
import { Idx, Reviews } from '../components/Blocks'
import CallBand from '../components/CallBand'
import A from '../components/A'
import { SERVICES } from '../data/services'

export default function Areas() {
  return (
    <>
      <PageHero title="Service areas" img="lot-night" alt="A cleared commercial parking lot at night" position="50% 55%" lede={<p className="m-0">Residential snow removal in Peel Region. Commercial snow and ice management across the whole GTA.</p>} />
      <GtaMap />
      <Conditions n="02" />
      <section className="wrap py-24 md:py-32" data-rv>
        <Idx n="03">By city</Idx>
        <h2 className="d2 mt-8">Services by city</h2>
        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {(['Brampton', 'Mississauga', 'Caledon'] as const).map((c) => (
            <div key={c}>
              <h3 className="h3 border-b-2 border-asphalt pb-3">{c}</h3>
              <ul className="mt-2">
                {SERVICES.map((s) => <li key={s.kind} className="border-b border-line"><A to={s.slug(c)} className="block py-3 hover:text-blue-ink"><span className="ul">{s.name}</span></A></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <Reviews n="04" />
      <CallBand />
    </>
  )
}