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
              <span>Skin · Hair · Respiratory</span>
              <span>Women’s Health · Children’s Health</span>
              <span>Digestive · General · Emotional Well-being</span>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/doctor">About Doctor</Link>
              <Link to="/areas-of-care">Areas of Care</Link>
              <Link to="/online-consultation">Online Consultation</Link>
              <Link to="/health-library">Health Library</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/contact">Contact Us</Link>
            </div>
          </div>
        </div>

        <p className="footer-disclaimer">{disclaimer}</p>
        <p className="footer-bottom">© {new Date().getFullYear()} {clinic.name}. All Rights Reserved | Developed by <a href="https://www.caxtra.com" target="_blank" rel="noopener noreferrer">Caxtra</a></p>
      </div>
    </footer>
  )
}
