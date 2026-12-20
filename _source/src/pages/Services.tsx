import PageHero from '../components/PageHero'
import ServiceIndex from '../components/ServiceIndex'
import CallBand from '../components/CallBand'
import Img from '../components/Img'

export default function Services() {
  return (
    <>
      <PageHero title="Services" img="truck-rear" alt="The back of a National Snow Removal pickup with a Tornado salt spreader on a snowy road at night" position="50% 55%"
        lede={<p className="m-0">Snow removal, ice management and snow relocation for homes in Peel Region and commercial properties across the GTA. Our crews and equipment keep properties safe and open through the winter.</p>} />
      <ServiceIndex title="Four ways we keep a property open" />
      <section className="border-t border-line bg-white" data-rv>
        <div className="wrap grid12 gap-y-10 py-24 md:py-32">
          <div className="col-span-12 lg:col-span-5">
            <h2 className="d3">Equipment on the route</h2>
            <p className="lede muted mt-6">Plow trucks, salt spreaders, skid steers and sidewalk clearing machines, plus Toro snowblowers and hand shovels for tight driveways. Equipment is GPS-tracked and dispatched in real time.</p>
          </div>
          <div className="col-span-12 grid grid-cols-2 gap-4 lg:col-span-7">
            <Img id="snow-pile" alt="A skid steer beside a large snow pile in a commercial lot" sizes="(min-width:1024px) 28vw, 50vw" className="aspect-[3/4] w-full" />
            <Img id="plow-lot" alt="A pickup with a red plow blade in a parking lot" sizes="(min-width:1024px) 28vw, 50vw" className="aspect-[3/4] w-full translate-y-10" position="50% 60%" />
          </div>
        </div>
      </section>
      <CallBand />
    </>
  )
}
