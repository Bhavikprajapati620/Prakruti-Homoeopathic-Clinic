import { Link } from 'react-router-dom'
import { Logo } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { Reviews } from '../components/Reviews'
import { areasOfCare, clinic, offers, whyChoose } from '../data/clinic'

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bloom" aria-hidden="true" />
        <div className="hero-shell">
          <div className="hero-copy">
            <p className="eyebrow" style={{ color: 'var(--gold-mist)' }}>
              Homoeopathic Clinic · Ahmedabad
            </p>
            <h1>Prakriti</h1>
            <p className="tagline">{clinic.tagline}</p>
            <p>
              Every individual has a story. Every health concern deserves attention. We listen
              carefully, understand individually, and guide responsibly.
            </p>
            <div className="btn-row">
              <Link to="/book-appointment" className="btn btn-gold">
                Book an Appointment
              </Link>
              <Link to="/about" className="btn btn-light">
                About the Clinic
              </Link>
            </div>
            <p className="hero-doctor">
              <strong>{clinic.doctor.name}</strong> · {clinic.doctor.shortCredentials}
            </p>
          </div>
          <div className="hero-visual">
            <div className="hero-logo-frame">
              <Logo size="hero" />
            </div>
          </div>
        </div>
        <div className="hero-edge" aria-hidden="true" />
      </section>

      <section className="section approach-section">
        <div className="container split doctor-teaser">
          <Reveal>
            <p className="eyebrow">Our Approach</p>
            <h2 className="section-title">Health begins with listening</h2>
            <p className="section-lead">
              At Prakriti Homoeopathic Clinic, understanding a patient’s health begins with
              listening — to physical symptoms, lifestyle, medical history, emotional well-being and
              the quieter details that shape each person’s experience.
            </p>
            <p>
              We focus on detailed case-taking and personalised consultations, with responsible
              guidance for children, adults and women across a wide range of health concerns.
            </p>
            <div className="btn-row">
              <Link to="/how-we-consult" className="btn btn-primary">
                How We Consult
              </Link>
              <Link to="/doctor" className="btn btn-outline">
                Meet Dr. Kavita
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} variant="left" className="doctor-teaser-visual">
            <figure className="photo-frame doctor-teaser-photo">
              <img
                src={clinic.photos.doctor}
                alt={`${clinic.doctor.name}, Homoeopathic Consultant`}
                loading="lazy"
              />
            </figure>
            <div className="doctor-teaser-meta">
              <strong>{clinic.doctor.name}</strong>
              <span>{clinic.doctor.shortCredentials}</span>
              <span>Reg. No. {clinic.doctor.registration}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section care-section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Areas of Consultation</p>
            <h2 className="section-title">Care across different health concerns</h2>
          </Reveal>
          <div className="care-list">
            {areasOfCare.map((area, index) => (
              <Reveal key={area.id} delay={Math.min(index * 60, 360)}>
                <Link to={`/areas-of-care/${area.id}`} className="care-row">
                  <span className="num">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.teaser}</p>
                  </div>
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="philosophy">
        <div className="container">
          <Reveal variant="scale">
            <p>Listen carefully. Understand individually. Guide responsibly.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Why Prakriti</p>
            <h2 className="section-title">Care that begins with understanding</h2>
          </Reveal>
          <div className="feature-grid">
            {whyChoose.slice(0, 4).map((item, index) => (
              <Reveal key={item.title} delay={index * 80} className="feature-item">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="btn-row">
              <Link to="/why-choose-us" className="btn btn-outline">
                Why Choose Us
              </Link>
              <Link to="/faq" className="btn btn-outline">
                FAQs
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Reviews limit={4} />

      <section className="section-tight clinic-space">
        <div className="container">
          <div className="split" style={{ alignItems: 'end', marginBottom: '1.5rem' }}>
            <Reveal>
              <p className="eyebrow">Visit the Clinic</p>
              <h2 className="section-title">Bhuyangdev, Ahmedabad</h2>
              <p className="section-lead">
                A calm consultation space with careful case-taking, follow-up support and online
                options when needed.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <ul className="list-clean offer-rail" style={{ margin: 0 }}>
                {offers.slice(0, 4).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="photo-strip">
            <Reveal className="photo-frame">
              <img src={clinic.photos.desk} alt="Consultation room at Prakriti" loading="lazy" />
            </Reveal>
            <Reveal delay={80} className="photo-frame">
              <img src={clinic.photos.waiting} alt="Clinic waiting area" loading="lazy" />
            </Reveal>
            <Reveal delay={140} className="photo-frame">
              <img src={clinic.photos.exterior} alt="Prakriti Homoeopathic Clinic exterior" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal variant="up">
            <div className="cta-band">
              <div>
                <p className="eyebrow">Visit or Connect</p>
                <h2 className="section-title">Book your consultation</h2>
                <p>
                  Visit us in Bhuyangdev, Ahmedabad, or connect through online consultation. Prior
                  appointment required.
                </p>
                <p>
                  <strong style={{ color: 'var(--forest)' }}>Timings:</strong> Mon–Sat 10:30 AM –
                  1:00 PM & 4:00 PM – 7:30 PM · Sunday 10:00 AM – 1:00 PM
                </p>
              </div>
              <div className="btn-row" style={{ marginTop: 0 }}>
                <Link to="/book-appointment" className="btn btn-gold">
                  Book an Appointment
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Contact Details
                </Link>
                <a
                  href={clinic.address.googleMapsUrl}
                  className="btn btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
