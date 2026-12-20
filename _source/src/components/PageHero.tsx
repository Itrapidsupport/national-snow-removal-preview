import type { ReactNode } from 'react'
import Img from './Img'
import { L } from './Lines'
import { StormBar } from './Weather'

/** Night band that opens every inner page. With a photo it runs full-bleed; without, it is a plain asphalt band. */
export default function PageHero({ title, lede, img, alt = '', position, kicker, children, overlay, short }: {
  title: string; lede?: ReactNode; img?: string; alt?: string; position?: string; kicker?: ReactNode; children?: ReactNode; overlay?: ReactNode; short?: boolean
}) {
  const words = title.split(' ')
  // two balanced lines for the rise animation
  const cut = Math.ceil(words.length / 2)
  const lines = words.length > 3 ? [words.slice(0, cut).join(' '), words.slice(cut).join(' ')] : [title]
  return (
    <section className={`night hero-rise relative isolate overflow-hidden ${img ? (short ? 'min-h-[56svh]' : 'min-h-[78svh] md:min-h-[86svh]') : ''} flex flex-col ${img ? 'justify-start md:justify-end' : ''}`}>
      {img ? (
        <>
          <Img id={img} alt={alt} priority par={!overlay} sizes="100vw" className="absolute inset-0 -z-20 h-full w-full" position={position} />
          {overlay ? <div className="absolute inset-0 -z-10">{overlay}</div> : null}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(27,33,37,.62)_0%,rgba(27,33,37,.15)_26%,rgba(27,33,37,.55)_52%,rgba(27,33,37,.94)_100%)] md:bg-[linear-gradient(90deg,rgba(27,33,37,.85)_0%,rgba(27,33,37,.55)_45%,rgba(27,33,37,.1)_75%),linear-gradient(0deg,rgba(27,33,37,.8)_0%,rgba(27,33,37,0)_50%)]" />
        </>
      ) : null}
      <div className={`wrap ${img ? (short ? 'mt-auto pt-36 pb-10 md:pt-44 md:pb-14' : 'pt-[max(11rem,calc(78svh-30rem))] pb-12 md:pt-44 md:pb-16') : 'pt-40 pb-16 md:pt-48 md:pb-20'}`}>
        {kicker ? <div className="meta fade mb-5 text-white/75">{kicker}</div> : null}
        <h1 className="d1 max-w-[16ch]">{lines.map((l, i) => <span key={i}><L i={i}>{l}</L>{i < lines.length - 1 ? ' ' : ''}</span>)}</h1>
        {lede ? <div className="lede mt-8 text-white/85">{lede}</div> : null}
        {children}
      </div>
      <StormBar className="relative mt-auto" />
    </section>
  )
}
