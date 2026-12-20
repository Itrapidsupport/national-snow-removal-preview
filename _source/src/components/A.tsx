import { Link, type LinkProps } from 'react-router-dom'

/** Internal link that always targets the trailing-slash URL GitHub Pages serves without a redirect. */
export const href = (to: string) => (to === '/' || to.endsWith('/') || to.includes('#') ? to : to + '/')
export default function A({ to, ...rest }: Omit<LinkProps, 'to'> & { to: string }) {
  return <Link to={href(to)} {...rest} />
}
