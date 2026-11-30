import { Link } from 'react-router-dom'
import { clinic, disclaimer } from '../data/clinic'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>{clinic.name}</h3>
            <p style={{ color: 'rgba(255,255,255,0.75)' }}>{clinic.tagline}</p>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '0.8rem' }}>
              {clinic.doctor.name} | BHMS
              <br />
              Reg. No. {clinic.doctor.registration}
            </p>
            <p style={{ color: 'rgba(255,255,255,0.65)', marginTop: '0.75rem', fontSize: '0.9rem' }}>
              {clinic.address.lines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
              Phone:{' '}
              <a href={`tel:+91${clinic.phone}`} style={{ color: 'var(--gold-mist)' }}>
                {clinic.phoneDisplay}
              </a>
            </p>
            <p style={{ marginTop: '0.85rem' }}>
              <a
                href={clinic.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--gold-mist)' }}
              >
                Find us on Google Maps
              </a>
            </p>
          </div>

          <div>
            <h4>Areas of Care</h4>
            <div className="footer-links">
              <Link to="/areas-of-care/skin">Skin & Dermatological</Link>
              <Link to="/areas-of-care/respiratory">Respiratory Health</Link>
              <Link to="/areas-of-care/womens-health">Women’s Healthcare</Link>
              <Link to="/areas-of-care/children">Children’s Health</Link>
              <Link to="/areas-of-care/digestive">Digestive Health</Link>
              <Link to="/areas-of-care/hair">Hair & Scalp</Link>
              <Link to="/areas-of-care">All areas →</Link>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/doctor">About Doctor</Link>
              <Link to="/how-we-consult">How We Consult</Link>
              <Link to="/online-consultation">Online Consultation</Link>
              <Link to="/health-library">Health Library</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/book-appointment">Book Appointment</Link>
            </div>
          </div>
        </div>

        <p className="footer-disclaimer">{disclaimer}</p>
        <p className="footer-bottom">
          © {new Date().getFullYear()} {clinic.name}. All Rights Reserved | Developed by{' '}
          <a href="https://www.caxtra.com" target="_blank" rel="noopener noreferrer">
            Caxtra
          </a>
        </p>
      </div>
    </footer>
  )
}
