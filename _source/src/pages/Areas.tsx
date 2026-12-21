import PageHero from '../components/PageHero'
import GtaMap from '../components/GtaMap'
import Conditions from '../components/Weather'
import { Reviews } from '../components/Blocks'
import CallBand from '../components/CallBand'
import A from '../components/A'
import { AREAS, areaPath } from '../data/nsr'

export default function Areas() {
  return (
    <>
      <PageHero title="Service areas" img="lot-night" alt="A cleared commercial parking lot at night" position="50% 55%" lede={<p className="m-0">Homes and businesses in Brampton, Mississauga and Caledon. Commercial snow and ice management across the GTA, with Vaughan and Etobicoke growing for the 2027/2028 season.</p>} />
      <GtaMap />
      <section className="wrap py-20 md:py-28" data-rv aria-labelledby="areas-h">
        <h2 id="areas-h" className="d2">Choose your area</h2>
        <ul className="area-tiles mt-10">
          {AREAS.map((a) => (
            <li key={a.id}>
              <A to={areaPath(a.id)} className="area-tile">
                <span className="area-tile-n tabular-nums">{a.properties}<span>+</span></span>
                <span className="area-tile-l">properties</span>
                <span className="h3 area-tile-name">{a.name}</span>
                <span className="area-tile-note">{a.coming ?? (a.residential ? 'Homes and businesses' : 'Commercial')}</span>
              </A>
            </li>
          ))}
        </ul>
      </section>
      <Conditions n="02" />
      <Reviews n="03" />
      <CallBand />
    </>
  )
}
