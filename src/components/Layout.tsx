import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { Seo } from './Seo'
import { Breadcrumbs } from './Breadcrumbs'
import { RelatedLinks } from './RelatedLinks'
import { WhatsAppIcon } from './WhatsAppIcon'
import { whatsappLink } from '../data/clinic'

export function Layout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Seo />
      <Navbar />
      <Breadcrumbs />
      <main id="main-content" className="page-enter" key={location.pathname}>
        <Outlet />
        <RelatedLinks />
      </main>
      <Footer />
      <a
        className="whatsapp-float"
        href={whatsappLink('Hello, I would like to book a consultation at Prakriti Homoeopathic Clinic.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </>
  )
}
