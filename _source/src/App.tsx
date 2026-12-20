import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/HomePage'
import Services from './pages/Services'
import ServicePage from './pages/ServicePage'
import About from './pages/About'
import Areas from './pages/Areas'
import Faq from './pages/Faq'
import Products from './pages/Products'
import Contact from './pages/Contact'
import Quote from './pages/Quote'
import ClientHub from './pages/ClientHub'
import Crew from './pages/Crew'
import { Privacy, Terms } from './pages/Legal'
import NotFound from './pages/NotFound'
import { SERVICE_ROUTES } from './data/services'

// Same URL slugs as nationalsnowremoval.ca. Small site: every page ships prerendered; only the WebGL hero is lazy.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        {SERVICE_ROUTES.map((r) => <Route key={r.path} path={r.path.slice(1)} element={<ServicePage route={r} />} />)}
        <Route path="about-us" element={<About />} />
        <Route path="about" element={<About />} />
        <Route path="service-areas" element={<Areas />} />
        <Route path="ss" element={<Areas />} />
        <Route path="faq" element={<Faq />} />
        <Route path="products" element={<Products />} />
        <Route path="contact-us" element={<Contact />} />
        <Route path="request-a-quote" element={<Quote />} />
        <Route path="client-hub" element={<ClientHub />} />
        <Route path="crew" element={<Crew />} />
        <Route path="privacy-policy" element={<Privacy />} />
        <Route path="1854-2" element={<Privacy />} />
        <Route path="terms-of-use" element={<Terms />} />
        <Route path="1872-2" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
