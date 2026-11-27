import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { clinic, values } from '../data/clinic'

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About the Clinic"
        title="Understanding health beyond the symptoms"
        lead="Prakriti Homoeopathic Clinic was established with the intention of providing a welcoming and patient-centred consultation experience."
        visual="waiting"
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="section-lead">
              We believe that every patient deserves adequate time to explain their concerns,
              discuss their health history and understand the available healthcare options.
            </p>
            <p>
              A health complaint may involve more than one symptom. For example, a patient
              experiencing recurrent headaches may also report disturbed sleep, digestive
              discomfort, stress or changes in daily routine. Understanding the complete clinical
              picture helps guide an appropriate assessment.
            </p>
          </Reveal>
          <Reveal delay={120} variant="left">
            <div className="panel-soft">
              <h3>At Prakriti, we give importance to</h3>
              <ul className="list-clean" style={{ marginTop: '1rem' }}>
                <li>
                  <strong>Individual Attention</strong> — every patient is different, and we encourage
                  patients to describe concerns in their own words.
                </li>
                <li>
                  <strong>Detailed Case-Taking</strong> — onset, duration, progression, triggers,
                  associated symptoms and previous treatment history.
                </li>
                <li>
                  <strong>Holistic Understanding</strong> — physical symptoms, emotional experiences,
                  sleep, appetite, lifestyle and general health history.
                </li>
                <li>
                  <strong>Responsible Healthcare</strong> — informed decisions, investigations, timely
                  referrals and coordination with conventional care when needed.
                </li>
                <li>
                  <strong>Patient Education</strong> — helping patients understand concerns, warning
                  signs and suitable health practices.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-tight clinic-space">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Our Clinic</p>
            <h2 className="section-title">A calm space for careful consultation</h2>
            <p className="section-lead">
              From the waiting area to the consultation desk, Prakriti is designed to feel
              welcoming, private and professional.
            </p>
          </Reveal>
          <div className="photo-mosaic">
            <Reveal className="photo-frame mosaic-main">
              <img
                src={clinic.photos.desk}
                alt="Consultation desk and homoeopathic medicine cabinet at Prakriti"
                loading="lazy"
              />
            </Reveal>
            <Reveal delay={100} className="photo-frame mosaic-side">
              <img
                src={clinic.photos.waiting}
                alt="Waiting area at Prakriti Homoeopathic Clinic"
                loading="lazy"
              />
            </Reveal>
            <Reveal delay={160} className="photo-frame mosaic-side">
              <img
                src={clinic.photos.door}
                alt="Clinic entrance branding at Prakriti Homoeopathic Clinic"
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ background: 'rgba(231,240,235,0.55)' }}>
        <div className="container">
          <div className="split">
            <Reveal className="feature-item">
              <h3>Mission</h3>
              <p>
                To provide thoughtful, individualised consultations in a comfortable environment
                where every patient feels heard, respected and guided.
              </p>
            </Reveal>
            <Reveal delay={100} className="feature-item">
              <h3>Vision</h3>
              <p>
                To promote awareness about responsible healthcare, encourage better understanding of
                individual health and make quality consultations accessible through in-clinic and
                online services.
              </p>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <div className="panel" style={{ marginTop: '1rem' }}>
              <h3>Values</h3>
              <div className="values" style={{ marginTop: '0.8rem' }}>
                {values.map((value) => (
                  <span key={value}>{value}</span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="btn-row">
              <Link to="/doctor" className="btn btn-primary">
                Meet the Doctor
              </Link>
              <Link to="/our-approach" className="btn btn-outline">
                Our Homoeopathic Approach
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
