import PageHero from '../components/PageHero'
import PreviewForm from '../components/PreviewForm'
import { SITE } from '../data/site'

export default function Quote() {
  return (
    <>
      <PageHero title="Request a quote" short img="plow-drive" alt="A pickup with a red plow blade pushing snow off a driveway" position="50% 55%" kicker={<>Now booking winter {SITE.season}</>}
        lede={<p className="m-0">Tell us about you and your property and we will send a free quote. Quotes are processed within 3 days of your request.</p>} />
      <section className="wrap py-20 md:py-28">
        <div className="grid12 gap-y-14">
          <aside className="col-span-12 lg:col-span-4">
            <p className="meta text-mute">Rather talk it through?</p>
            <a href={SITE.phoneHref} className="d3 mt-2 block tabular-nums hover:text-blue-ink">{SITE.phoneShort}</a>
            <ul className="mt-10 space-y-3 border-t border-line pt-6 text-mute">
              <li>Seasonal contracts cover the whole winter, big storms included.</li>
              <li>Pay by November 1st or monthly on a payment plan.</li>
              <li>Residential: Brampton, Mississauga and Caledon. Commercial: anywhere in the GTA.</li>
            </ul>
          </aside>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <p className="mb-10 text-mute">Design preview: this form checks your entries but does not send anything.</p>
            <PreviewForm submit="Request my quote" done="Preview only: nothing was sent. On the live site this goes to the NSR office." fields={[
              { name: 'name', label: 'Full name', required: true, autoComplete: 'name', half: true },
              { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', half: true },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
              { name: 'type', label: 'Property type', type: 'select', required: true, options: ['Residential', 'Commercial', 'Industrial', 'Condominium or apartment'], half: true },
              { name: 'city', label: 'City', type: 'select', required: true, options: ['Brampton', 'Mississauga', 'Caledon', 'Toronto', 'Etobicoke', 'Vaughan', 'Woodbridge', 'North York', 'Other GTA'], half: true },
              { name: 'address', label: 'Property address', required: true, autoComplete: 'street-address' },
              { name: 'service', label: 'Service', type: 'select', required: true, options: ['Snow removal and salting', 'Snow removal only', 'Ice management only', 'Snow relocation or hauling', 'Not sure yet'] },
              { name: 'notes', label: 'Anything we should know', type: 'textarea', required: false, hint: 'Driveway size, number of cars, walkways, stairs, lot size or entrances.' },
            ]} />
          </div>
        </div>
      </section>
    </>
  )
}
