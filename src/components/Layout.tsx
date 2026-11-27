import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { Seo } from './Seo'
import { WhatsAppIcon } from './WhatsAppIcon'
import { whatsappLink } from '../data/clinic'

export function Layout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <Seo />
      <Navbar />
      <main id="main-content" className="page-enter" key={location.pathname}>
        <Outlet />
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
