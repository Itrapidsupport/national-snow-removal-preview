import PageHero from '../components/PageHero'
import AreaMap from '../components/AreaMap'
import CallBand from '../components/CallBand'
import A from '../components/A'
import { SERVICES } from '../data/services'

export default function Areas() {
  return (
    <>
      <PageHero title="Service areas" lede={<p className="m-0">Residential snow removal in Peel Region. Commercial snow and ice management across the whole GTA.</p>} />
      <section className="bg-white" data-rv>
        <div className="wrap grid12 gap-y-12 py-20 md:py-28">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="d3">Homes in Peel Region</h2>
            <p className="mt-5 text-mute">We clear 500+ homes each season in these three cities: driveways, walkways, sidewalks, and ice control.</p>
            <ul className="mt-6 border-t border-line">
              {['Brampton', 'Mississauga', 'Caledon'].map((c) => (
                <li key={c} className="border-b border-line py-3 font-[600]">{c}</li>
              ))}
            </ul>
            <h2 className="d3 mt-14">Commercial, GTA-wide</h2>
            <p className="mt-5 text-mute">Property managers, retail centres, office buildings, industrial sites and condominiums, cleared and salted every snowfall. Including:</p>
            <ul className="mt-6 border-t border-line">
              {['Toronto', 'Etobicoke', 'Vaughan', 'Woodbridge', 'North York', 'And surrounding areas'].map((c) => (
                <li key={c} className="border-b border-line py-3 font-[600]">{c}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-8"><AreaMap /></div>
        </div>
      </section>
      <section className="wrap py-24 md:py-32" data-rv>
        <h2 className="d3">Services by city</h2>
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
      <CallBand />
    </>
  )
}
