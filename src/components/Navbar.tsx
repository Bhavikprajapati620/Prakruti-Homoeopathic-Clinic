import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { clinic } from '../data/clinic'
import { Logo } from './Logo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/doctor', label: 'Doctor' },
  { to: '/areas-of-care', label: 'Areas of Care' },
  { to: '/online-consultation', label: 'Online' },
  { to: '/health-library', label: 'Library' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)
  const location = useLocation()

  useEffect(() => {
    lastY.current = window.scrollY

    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastY.current

      setScrolled(y > 12)

      if (open || y < 64) {
        setHidden(false)
      } else if (delta > 6) {
        setHidden(true)
      } else if (delta < -6) {
        setHidden(false)
      }

      lastY.current = y
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  useEffect(() => {
    setOpen(false)
    setHidden(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <>
      <header
        className={`site-header${scrolled ? ' scrolled' : ''}${hidden ? ' is-hidden' : ''}`}
      >
        <div className="container nav-wrap">
          <Link
            to="/"
            className="brand"
            onClick={() => setOpen(false)}
            aria-label="Prakriti Homoeopathic Clinic home"
          >
            <Logo size="nav" />
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-cta">
            <Link to="/book-appointment" className="btn btn-gold">
              Book Appointment
            </Link>
            <button
              className={`menu-toggle${open ? ' open' : ''}`}
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <div className="header-spacer" aria-hidden="true" />

      {open && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Menu">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          <Link to="/book-appointment" className="btn btn-gold" onClick={() => setOpen(false)}>
            Book Appointment
          </Link>
          <a href={`tel:+91${clinic.phone}`} className="btn btn-outline">
            Call {clinic.phoneDisplay}
          </a>
        </div>
      )}
    </>
  )
}
