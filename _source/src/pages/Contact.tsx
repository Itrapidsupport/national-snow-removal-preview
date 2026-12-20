import PageHero from '../components/PageHero'
import PreviewForm from '../components/PreviewForm'
import A from '../components/A'
import { SITE } from '../data/site'

export default function Contact() {
  return (
    <>
      <PageHero title="Contact us" short img="truck-rear" alt="The back of a National Snow Removal pickup with a Tornado salt spreader on a snowy road at night" position="50% 50%" lede={<p className="m-0">Questions, concerns or comments about our services. Looking for a price? The <A to="/request-a-quote" className="ul ul-on">quote form</A> is the faster route.</p>} />
      <section className="wrap py-20 md:py-28">
        <div className="grid12 gap-y-16">
          <div className="col-span-12 lg:col-span-5">
            <p className="meta text-mute">Phone, 24/7 in winter</p>
            <a href={SITE.phoneHref} className="d2 mt-2 block tabular-nums hover:text-blue-ink">{SITE.phoneShort}</a>
            <dl className="mt-12 border-t border-line">
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-4"><dt className="meta pt-1 text-mute">Email</dt><dd className="m-0"><a className="ul ul-on" href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-4"><dt className="meta pt-1 text-mute">Office</dt><dd className="m-0">{SITE.street}<br />{SITE.city}, {SITE.regionLong} {SITE.postal}<br /><a className="ul ul-on mt-2 inline-block text-blue-ink" href={SITE.mapsUrl} target="_blank" rel="noopener">Open in Google Maps</a></dd></div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-4"><dt className="meta pt-1 text-mute">Social</dt><dd className="m-0 flex gap-5"><a className="ul ul-on" href={SITE.social.facebook} target="_blank" rel="noopener">Facebook</a><a className="ul ul-on" href={SITE.social.instagram} target="_blank" rel="noopener">Instagram</a></dd></div>
            </dl>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h2 className="d3">Send us a message</h2>
            <p className="mt-4 mb-10 text-mute">Design preview: this form checks your entries but does not send anything.</p>
            <PreviewForm submit="Send message" done="Preview only: your message was not sent. Call 1 (888) 707-8484 to reach the team." fields={[
              { name: 'name', label: 'Full name', required: true, autoComplete: 'name', half: true },
              { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', half: true },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
              { name: 'message', label: 'Message', type: 'textarea', required: true },
            ]} />
          </div>
        </div>
      </section>
    </>
  )
}
