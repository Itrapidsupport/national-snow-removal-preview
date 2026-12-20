import PageHero from '../components/PageHero'
import Img from '../components/Img'
import CallBand from '../components/CallBand'
import A from '../components/A'
import Hero3D from '../hero3d/Hero3D'
import { L } from '../components/Lines'
import { Counter, Idx, PhotoDrift, Reviews } from '../components/Blocks'

const VALUES: [string, string][] = [
  ['Reliability', 'We show up every time. Clients count on us to be prompt and consistent, especially when the weather is at its worst.'],
  ['Safety first', 'The safety of our clients, their properties and our crews comes before speed. Every job is done with attention to keeping risk down.'],
  ['Professionalism', 'From the crews on the route to the people answering the phone, we deal with clients honestly and respectfully.'],
  ['Better equipment', 'We keep investing in modern snow removal equipment and keep improving how we plan and dispatch work.'],
  ['Community', 'We are based in Peel Region and we run the business responsibly in the places we work.'],
  ['Clients for years', 'We listen and respond, so clients come back season after season.'],
]

export default function About() {
  return (
    <>
      <PageHero title="About National Snow Removal" img="hero-night" alt="A National Snow Removal pickup with headlights and amber beacons on, beside a plowed snowbank at night" position="68% 62%" overlay={<Hero3D pos={[0.68, 0.62]} />}
        lede={<p className="m-0">Snow removal and ice management for homes and businesses in the Greater Toronto Area since 2010.</p>} />
      <section className="wrap py-24 md:py-32" data-rv>
        <Idx n="01">The company</Idx>
        <div className="grid12 mt-8 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <h2 className="d2"><L>Based in Peel Region, working across the GTA</L></h2>
            <dl className="figs mt-12">
              <div><dt>Clearing snow since</dt><dd><Counter to={2010} /></dd></div>
              <div><dt>Homes every season</dt><dd><Counter to={500} suffix="+" /></dd></div>
              <div><dt>On standby all winter</dt><dd>24/7</dd></div>
            </dl>
          </div>
          <div className="prose-n col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="lede">We have been clearing snow in the GTA since 2010. Today we look after 500+ homes each season in Brampton, Mississauga and Caledon.</p>
            <p>Property managers, retail centres, industrial facilities, office buildings and condominium complexes across Peel and the wider GTA use us for commercial snow and ice management. Tenants, customers and employees need safe access when the weather turns, and that is the job.</p>
            <p>Our fleet includes plow trucks, salt spreaders, skid steers and sidewalk clearing machines, so we can take on sites of any size. Every crew member is trained, and we are fully insured.</p>
            <p>Contracts are written for each property. If you have questions, the <A to="/faq">questions page</A> covers billing and service, or call us at <a href="tel:+18887078484">1 (888) 707-8484</a>.</p>
          </div>
        </div>
      </section>
      <section className="relative" data-rv>
        <Img id="plow-red" alt="A red Western Wide-Out plow on a National Snow Removal pickup at night" sizes="100vw" par className="h-[60vh] min-h-[360px] w-full md:h-[80vh]" />
      </section>
      <section className="bg-white" data-rv>
        <div className="wrap grid12 gap-y-10 py-24 md:py-32">
          <div className="col-span-12 lg:col-span-5">
            <Idx n="02">Standards</Idx>
            <h2 className="d2 mt-8"><L>What we hold ourselves to</L></h2>
            <p className="lede muted mt-6">Our goal is to be the snow removal company in the GTA that clients trust most, for homes and commercial properties alike.</p>
          </div>
          <dl className="col-span-12 m-0 lg:col-span-6 lg:col-start-7">
            {VALUES.map(([k, v]) => (
              <div key={k} className="border-t border-line py-6">
                <dt className="h3">{k}</dt>
                <dd className="m-0 mt-2 text-mute">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="overflow-hidden py-24 md:py-32" aria-labelledby="ab-kit" data-rv>
        <div className="wrap"><Idx n="03">On the route</Idx><h2 id="ab-kit" className="d2 mt-8 max-w-[18ch]"><L>The trucks, machines and people doing the work</L></h2></div>
        <div className="mt-14"><PhotoDrift /></div>
      </section>
      <Reviews n="04" />
      <CallBand />
    </>
  )
}
