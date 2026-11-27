import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { clinic } from '../data/clinic'

const approachPoints = [
  'Understanding the patient’s chief complaints',
  'Exploring the history and progression of symptoms',
  'Understanding associated physical symptoms',
  'Exploring relevant emotional and lifestyle factors',
  'Reviewing previous medical history and treatment',
  'Identifying when investigations or further medical evaluation are required',
  'Discussing appropriate healthcare options with patients',
]

export function Doctor() {
  return (
    <>
      <PageHero
        eyebrow="About the Doctor"
        title="Meet your doctor"
        lead="A patient-centred consultation approach grounded in careful listening and responsible guidance."
        visual="desk"
      />

      <section className="section">
        <div className="container split doctor-layout">
          <Reveal>
            <figure className="photo-frame doctor-photo">
              <img
                src={clinic.photos.doctor}
                alt={`${clinic.doctor.name} at Prakriti Homoeopathic Clinic`}
                loading="eager"
              />
            </figure>
            <div className="doctor-badge" style={{ marginTop: '1.25rem' }}>
              <div>
                <strong>{clinic.doctor.name}</strong>
                <div style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
                  {clinic.doctor.credentials}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
                  Reg. No. {clinic.doctor.registration}
                </div>
              </div>
            </div>

            <p>
              Dr. Kavita Purohit is a homoeopathic physician with an interest in detailed
              case-taking and understanding the individual experiences of patients.
            </p>
            <p>
              She believes that a good consultation begins with listening patiently, asking relevant
              questions and understanding the patient’s health concerns in their entirety.
            </p>
            <p>
              Her academic background in homoeopathy and postgraduate diploma in counselling
              psychology has encouraged an interest in the relationship between emotional
              experiences, behaviour, stress and overall well-being.
            </p>
            <p>
              She aims to create a comfortable environment where patients can discuss their concerns
              openly without hesitation.
            </p>
          </Reveal>

          <Reveal delay={120} variant="left">
            <p className="eyebrow">Consultation Focus</p>
            <h2 className="section-title">A patient-centred approach</h2>
            <p>
              Every patient has a different story. Rather than making assumptions, Dr. Kavita
              believes in understanding the individual’s experiences through careful questioning and
              listening.
            </p>
            <ul className="list-clean" style={{ marginTop: '1.2rem' }}>
              {approachPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="quote-band" style={{ marginTop: '1.8rem', textAlign: 'left' }}>
              <p>Listen with empathy. Assess with care. Guide with responsibility.</p>
            </div>
            <div className="btn-row">
              <Link to="/book-appointment" className="btn btn-gold">
                Book a Consultation
              </Link>
              <Link to="/how-we-consult" className="btn btn-outline">
                Consultation Journey
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
