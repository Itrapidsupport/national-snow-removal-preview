import PageHero from '../components/PageHero'
import { SITE } from '../data/site'

export default function Crew() {
  return (
    <>
      <PageHero title="Crew sign-in" lede={<p className="m-0">For National Snow Removal crew leaders, subcontractors and staff.</p>} />
      <section className="wrap py-20 md:py-28">
        <div className="max-w-[40rem]">
          <p className="text-[1.15rem]">Crew leaders tap their name and enter their PIN. Subcontractors and other staff tap their type and enter their details. Sign-in runs in Snow Log.</p>
          <p className="mt-6 text-mute">Design preview: the live crew sign-in is not connected here, and crew names are left off this page on purpose. Need help on shift? Call dispatch at <a className="ul ul-on text-blue-ink" href={SITE.phoneHref}>{SITE.phone}</a>.</p>
        </div>
      </section>
    </>
  )
}
