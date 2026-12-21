import PageHero from '../components/PageHero'
import { JOBBER, SITE } from '../data/site'

const STEPS: [string, string][] = [
  ['Quotes', 'Review and approve the quotes we send you.'],
  ['Invoices and payments', 'See every invoice and pay online.'],
  ['Requests', 'Ask for extra visits or changes to your service.'],
]

export default function ClientHub() {
  return (
    <>
      <PageHero title="Client hub" short lede={<p className="m-0">Existing clients: sign in to manage your quotes, invoices, requests and payments. The client hub runs on Jobber, and you sign in with the email on your account.</p>}>
        <div className="fade mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={JOBBER.hub} className="btn" rel="noopener">Open the client hub</a>
          <a href={SITE.phoneHref} className="font-[600] tabular-nums text-blue-ink"><span className="ul ul-on">Need help? {SITE.phone}</span></a>
        </div>
      </PageHero>
      <section className="wrap py-16 md:py-24">
        <ul className="hub-grid">
          {STEPS.map(([t, b]) => <li key={t}><h2 className="h3">{t}</h2><p className="muted mt-2">{b}</p></li>)}
        </ul>
      </section>
    </>
  )
}
