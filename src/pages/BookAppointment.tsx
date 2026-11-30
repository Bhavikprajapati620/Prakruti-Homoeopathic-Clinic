import { PageHero } from '../components/PageHero'
import { AppointmentForm } from '../components/AppointmentForm'
import { clinic, telLink, whatsappLink } from '../data/clinic'

export function BookAppointment() {
  return (
    <>
      <PageHero
        eyebrow="Appointments"
        title="Book your consultation"
        lead="Choose in-clinic or online consultation. Prior appointment is required."
        visual="exterior"
      />

      <section className="section">
        <div className="container split">
          <div className="panel">
            <h3>Request an appointment</h3>
            <p style={{ marginBottom: '1rem' }}>
              Share your details below. We will confirm availability through WhatsApp or phone.
            </p>
            <AppointmentForm />
          </div>

          <div className="panel-soft contact-card">
            <div>
              <h3>Prefer to call or message?</h3>
              <p>
                Phone / WhatsApp:{' '}
                <a href={telLink}>{clinic.phoneDisplay}</a>
              </p>
              <a
                className="btn btn-primary"
                href={whatsappLink(
                  'Hello, I would like to book a consultation at Prakriti Homoeopathic Clinic.',
                )}
                target="_blank"
                rel="noreferrer"
              >
                Message on WhatsApp
              </a>
            </div>

            <div>
              <h3>Clinic hours</h3>
              {clinic.timings.map((item) => (
                <p key={item.days}>
                  <strong style={{ color: 'var(--forest)' }}>{item.days}:</strong> {item.hours}
                </p>
              ))}
            </div>

            <div>
              <h3>Location</h3>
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
          </div>
        </div>
      </section>
    </>
  )
}
