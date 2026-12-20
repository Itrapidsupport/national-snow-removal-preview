import PageHero from '../components/PageHero'
import A from '../components/A'

export default function NotFound() {
  return (
    <PageHero title="Page not found" lede={<p className="m-0">This address does not match a page on the site. Try the <A to="/" className="ul ul-on">home page</A> or <A to="/services" className="ul ul-on">our services</A>.</p>} />
  )
}
