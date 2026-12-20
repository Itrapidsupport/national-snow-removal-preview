import type { ReactNode } from 'react'

/** Headline lines that rise out of a mask when their block gets `.in` (only under html.mk-js; SSR text stays visible). */
export function L({ children, i = 0 }: { children: ReactNode; i?: number }) {
  return <span className="rise"><span className="ri" style={{ ['--d' as string]: i }}>{children}</span></span>
}
