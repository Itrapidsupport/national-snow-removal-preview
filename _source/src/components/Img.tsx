import images from '../data/images.json'
import { asset } from '../lib/env'

type Entry = { w: number; h: number; ws: number[]; avif?: boolean; color?: string }
const M = images as Record<string, Entry>
const set = (id: string, e: Entry, ext: string) => e.ws.map((w) => `${asset(`img/${id}-${w}.${ext}`)} ${w}w`).join(', ')

/**
 * NSR photo from the 12K masters: <picture> AVIF + WebP 640..3840w, aspect from images.json (no CLS),
 * mean colour as the placeholder. `sizes` must describe the displayed width.
 */
export default function Img({ id, alt, sizes = '100vw', className = '', imgClassName = '', priority = false, position = '50% 50%', par = false }: {
  id: string; alt: string; sizes?: string; className?: string; imgClassName?: string; priority?: boolean; position?: string; par?: boolean
}) {
  const e = M[id]
  if (!e) throw new Error('unknown image ' + id)
  return (
    <div className={`overflow-hidden ${par ? 'par' : ''} ${className}`} style={{ backgroundColor: e.color }}>
      <picture>
        {e.avif ? <source type="image/avif" srcSet={set(id, e, 'avif')} sizes={sizes} /> : null}
        <img src={asset(`img/${id}-1280.webp`)} srcSet={set(id, e, 'webp')} sizes={sizes} width={e.w} height={e.h} alt={alt}
          loading={priority ? 'eager' : 'lazy'} decoding={priority ? 'sync' : 'async'} fetchPriority={priority ? 'high' : undefined}
          className={`block h-full w-full object-cover ${imgClassName}`} style={{ objectPosition: position }} />
      </picture>
    </div>
  )
}
