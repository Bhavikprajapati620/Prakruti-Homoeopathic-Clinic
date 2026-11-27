import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'

const steps = [
  'Contact the clinic through WhatsApp or phone.',
  'Request an online consultation appointment.',
  'Share relevant previous prescriptions, reports and medical history through an appropriate private channel, if requested.',
  'Connect at the scheduled time.',
  'Discuss your health concerns with the doctor.',
  'Receive guidance about further evaluation, follow-up and appropriate healthcare options.',
]

const ready = [
  'Previous medical records',
  'Relevant investigation reports',
  'Current medication list',
  'Details of your main complaint',
  'Questions you would like to discuss',
]

export function OnlineConsultation() {
  return (
    <>
      <PageHero
        eyebrow="Online Consultation"
        title="Healthcare guidance, wherever you are"
        lead="Online consultations can be useful for people living outside Ahmedabad, individuals with travel limitations and patients seeking a follow-up discussion."
        visual="waiting"
      />

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Process</div>
            <h2 className="section-title">How online consultation works</h2>
            <div className="steps" style={{ marginTop: '1.2rem' }}>
              {steps.map((step, index) => (
                <div className="step" key={step}>
                  <div className="step-num">{String(index + 1).padStart(2, '0')}</div>
                  <div>
                    <p>{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="panel">
              <h3>What should you keep ready?</h3>
              <ul className="list-clean" style={{ marginTop: '1rem' }}>
                {ready.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="panel-soft" style={{ marginTop: '1rem' }}>
              <h3>Important Information</h3>
              <p>
                Online consultation has limitations. Some conditions require a physical examination,
                laboratory investigations or urgent in-person assessment.
              </p>
              <p>Online consultations are not a substitute for emergency medical services.</p>
              <div className="btn-row">
                <Link to="/book-appointment" className="btn btn-gold">
                  Request Online Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
