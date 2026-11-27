import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Accordion } from '../components/Accordion'
import { Reveal } from '../components/Reveal'
import { faqs } from '../data/clinic'

export function FAQ() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Frequently asked questions"
        lead="Clear answers to common questions about consultations, appointments and responsible care."
        visual="desk"
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <Reveal>
            <Accordion items={faqs} />
          </Reveal>
          <Reveal delay={120}>
            <div className="btn-row">
              <Link to="/book-appointment" className="btn btn-gold">
                Book an Appointment
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact the Clinic
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
