import PageHero from '../components/PageHero'
import Img from '../components/Img'
import CallBand from '../components/CallBand'
import { PRODUCTS } from '../data/site'

const ALT: Record<string, string> = { salter: 'A salt spreader treating a paved walkway', shovel: 'A crew member shovelling a walkway', blower: 'A crew member clearing snow with a snowblower', 'truck-rear': 'A spreader mounted on the back of a National Snow Removal pickup' }

export default function Products() {
  return (
    <>
      <PageHero title="Equipment and products" img="salter" alt={ALT.salter} position="50% 60%"
        lede={<p className="m-0">What goes on your driveway and walkways, and the equipment we use to clear them. Not sure which product suits your property? Call 1 (888) 707-8484.</p>} />
      <section className="wrap py-20 md:py-28">
        {PRODUCTS.map((p, k) => (
          <article key={p.id} className="grid12 items-center gap-y-8 border-b border-line py-12 last:border-b-0 md:py-16" data-rv>
            <div className={`col-span-12 md:col-span-6 ${k % 2 ? 'md:order-2 md:col-start-7' : ''}`}>
              <Img id={p.img} alt={ALT[p.img]} sizes="(min-width: 768px) 46vw, 100vw" className="aspect-[3/2] w-full" position={p.id === 'shovels' ? '50% 80%' : '50% 50%'} />
            </div>
            <div className={`col-span-12 md:col-span-5 ${k % 2 ? 'md:order-1' : 'md:col-start-8'}`}>
              <h2 className="d3">{p.name}</h2>
              <p className="mt-5 max-w-[52ch] text-[1.1rem]">{p.body}</p>
              {p.id === 'meltco' ? <p className="meta mt-5 text-mute">Optional upgrade. Rock salt is the default.</p> : null}
            </div>
          </article>
        ))}
      </section>
      <CallBand />
    </>
  )
}
