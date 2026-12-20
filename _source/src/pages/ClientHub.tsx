import PageHero from '../components/PageHero'
import PreviewForm from '../components/PreviewForm'

export default function ClientHub() {
  return (
    <>
      <PageHero title="Client hub" lede={<p className="m-0">Existing clients: sign in to manage your quotes, invoices, requests and payments.</p>} />
      <section className="wrap py-20 md:py-28">
        <div className="max-w-[34rem]">
          <h2 className="d3">Log in</h2>
          <p className="mt-4 mb-8 text-mute">Enter your email and we will send you a secure link that signs you in. Design preview: no link is sent from this page.</p>
          <PreviewForm submit="Continue" done="Preview only: no sign-in link was sent." fields={[{ name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' }]} />
        </div>
      </section>
    </>
  )
}
