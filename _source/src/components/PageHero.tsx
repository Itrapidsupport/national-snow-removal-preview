import type { ReactNode } from 'react'
import Img from './Img'
import { L } from './Lines'

/** Light opening band for inner pages: headline on ice-blue at left, the photo in a rounded frame at right (below on phones). */
export default function PageHero({ title, lede, img, alt = '', position, kicker, children, overlay, short, aside }: {
  title: string; lede?: ReactNode; img?: string; alt?: string; position?: string; kicker?: ReactNode; children?: ReactNode; overlay?: ReactNode; short?: boolean; aside?: ReactNode
}) {
  const words = title.split(' ')
  const cut = Math.ceil(words.length / 2)
  const lines = words.length > 3 ? [words.slice(0, cut).join(' '), words.slice(cut).join(' ')] : [title]
  return (
    <section className={`phero hero-rise ${img || aside ? 'phero--split' : ''} ${short ? 'phero--short' : ''}`}>
      <div className="wrap phero-grid">
        <div className="phero-copy">
          {kicker ? <div className="phero-kicker fade">{kicker}</div> : null}
          <h1 className="d1 phero-h1">{lines.map((l, i) => <span key={i}><L i={i}>{l}</L>{i < lines.length - 1 ? ' ' : ''}</span>)}</h1>
          {lede ? <div className="lede phero-lede">{lede}</div> : null}
          {children}
        </div>
        {img ? (
          <div className="phero-media fade">
            <Img id={img} alt={alt} priority sizes="(min-width: 1024px) 46vw, 100vw" className="phero-img" position={position} />
            {overlay ? <div className="phero-overlay">{overlay}</div> : null}
          </div>
        ) : aside ? <div className="phero-media phero-aside fade">{aside}</div> : null}
      </div>
    </section>
  )
}
