import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { AppointmentForm } from '../components/AppointmentForm'
import { Reveal } from '../components/Reveal'
import { clinic, telLink, whatsappLink } from '../data/clinic'

export function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We are here to listen"
        lead="Have a question or want to schedule a consultation? Contact our clinic for appointment availability and consultation procedures."
        visual="exterior"
      />

      <section className="section">
        <div className="container split">
          <Reveal className="panel contact-card">
            <figure className="photo-frame contact-photo">
              <img
                src={clinic.photos.exterior}
                alt="Prakriti Homoeopathic Clinic storefront in Bhuyangdev"
                loading="lazy"
              />
            </figure>

            <div>
              <h3>{clinic.name}</h3>
              <p>
                {clinic.doctor.name}
                <br />
                {clinic.doctor.shortCredentials}
                <br />
                Reg. No. {clinic.doctor.registration}
              </p>
            </div>

            <div>
              <h3>Address</h3>
              {clinic.address.lines.map((line) => (
                <p key={line} style={{ marginBottom: '0.15rem' }}>
                  {line}
                </p>
              ))}
              <a
                className="btn btn-outline"
                href={clinic.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: '0.85rem' }}
              >
                Find us on Google Maps
              </a>
            </div>

            <div>
              <h3>Phone / WhatsApp</h3>
              <p>
                <a href={telLink}>{clinic.phoneDisplay}</a>
              </p>
              <a
                className="btn btn-primary"
                href={whatsappLink('Hello, I would like to enquire about an appointment.')}
                target="_blank"
                rel="noreferrer"
                style={{ marginTop: '0.6rem' }}
              >
                Chat on WhatsApp
              </a>
            </div>

            <div>
              <h3>Consultation Timings</h3>
              {clinic.timings.map((item) => (
                <p key={item.days} style={{ marginBottom: '0.4rem' }}>
                  <strong style={{ color: 'var(--forest)' }}>{item.days}:</strong> {item.hours}
                </p>
              ))}
              <p>{clinic.note}</p>
            </div>

            <Link to="/book-appointment" className="btn btn-gold">
              Book an Appointment
            </Link>
          </Reveal>

          <Reveal delay={120} variant="left">
            <div className="panel">
              <h3>Send an appointment request</h3>
              <div style={{ marginTop: '1rem' }}>
                <AppointmentForm />
              </div>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '1rem',
                  marginBottom: '0.65rem',
                }}
              >
                <h3 style={{ margin: 0 }}>Clinic on Google Maps</h3>
                <a
                  href={clinic.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--teal)', fontWeight: 600, fontSize: '0.92rem' }}
                >
                  Open in Google →
                </a>
              </div>
              <iframe
                className="map-frame"
                title="Prakriti Homoeopathic Clinic on Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                src={clinic.address.mapsEmbedUrl}
              />
              <p style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>
                <a
                  href={clinic.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--teal)', fontWeight: 600 }}
                >
                  View our Google Business profile →
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
