import A from './A'
import { SITE } from '../data/site'

export default function CallBand({ line = 'Tell us about your property and we will send you a quote. It is free, and quotes are processed within 3 days.' }: { line?: string }) {
  return (
    <section className="bg-blue-ink text-white" data-rv>
      <div className="wrap grid12 items-end gap-y-8 py-20 md:py-28">
        <h2 className="d2 col-span-12 lg:col-span-7">Get a quote for this winter</h2>
        <div className="col-span-12 lg:col-span-5">
          <p className="lede text-white">{line}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <A to="/request-a-quote" className="btn btn-light">Request a free quote</A>
            <a href={SITE.phoneHref} className="font-[600] tabular-nums"><span className="ul ul-on">Call {SITE.phone}</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}
