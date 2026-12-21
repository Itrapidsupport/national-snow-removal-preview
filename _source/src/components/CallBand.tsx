import A from './A'
import { SITE } from '../data/site'

/** Closing call to action: a blue band with a large snowflake drawn behind the copy (no photo, keeps pages light). */
export default function CallBand({ line = 'Tell us about your property and we will send you a quote. It is free.' }: { line?: string }) {
  return (
    <section className="callband" data-rv>
      <svg className="callband-flake" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth=".55" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" />
        <path d="M9.6 3.6 12 5.8l2.4-2.2M9.6 20.4 12 18.2l2.4 2.2M4.1 10.4l3-.9-.6-3.1M19.9 13.6l-3 .9.6 3.1M4.1 13.6l3 .9-.6 3.1M19.9 10.4l-3-.9.6-3.1" />
      </svg>
      <div className="wrap grid12 relative items-end gap-y-8 py-20 md:py-28">
        <h2 className="d1 col-span-12 lg:col-span-7">Get a quote for this winter</h2>
        <div className="col-span-12 lg:col-span-5">
          <p className="lede">{line}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <A to="/request-a-quote" className="btn btn-yellow">Request a free quote</A>
            <a href={SITE.phoneHref} className="font-[600] tabular-nums"><span className="ul ul-on">Call {SITE.phone}</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}
