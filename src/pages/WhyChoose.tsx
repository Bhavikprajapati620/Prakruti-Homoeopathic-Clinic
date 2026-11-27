import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Reviews } from '../components/Reviews'
import { whyChoose } from '../data/clinic'

export function WhyChoose() {
  return (
    <>
      <PageHero
        eyebrow="Why Choose Us"
        title="Care that begins with understanding"
        lead="Thoughtful consultations designed around listening, clarity and responsible healthcare guidance."
        visual="desk"
      />

      <section className="section">
        <div className="container">
          <div className="feature-grid">
            {whyChoose.map((item, index) => (
              <Reveal key={item.title} delay={index * 70} className="feature-item">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      <section className="section-tight">
        <div className="container">
          <Reveal>
            <div className="btn-row">
              <Link to="/book-appointment" className="btn btn-gold">
                Book an Appointment
              </Link>
              <Link to="/faq" className="btn btn-outline">
                Read FAQs
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
