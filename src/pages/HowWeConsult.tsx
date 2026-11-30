import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { consultationSteps } from '../data/clinic'

export function HowWeConsult() {
  return (
    <>
      <PageHero
        eyebrow="How We Consult"
        title="Your consultation journey at Prakriti"
        lead="We believe that a structured consultation helps patients communicate their concerns clearly."
        visual="desk"
      />

      <section className="section">
        <div className="container">
          <div className="steps">
            {consultationSteps.map((item, index) => (
              <Reveal key={item.step} delay={index * 70} className="step">
                <div className="step-num" id={`step-${item.step}`}>
                  {item.step}
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160} variant="scale">
            <div className="quote-band" style={{ marginTop: '2rem' }}>
              <p>Your health journey deserves attention, transparency and responsible guidance.</p>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="btn-row">
              <Link to="/book-appointment" className="btn btn-gold">
                Book an Appointment
              </Link>
              <Link to="/online-consultation" className="btn btn-outline">
                Online Consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
