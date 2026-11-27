import { PageHero } from '../components/PageHero'

export function Approach() {
  return (
    <>
      <PageHero
        eyebrow="Our Homoeopathic Approach"
        title="Understanding homoeopathy"
        lead="Homoeopathy is an alternative system of medicine developed by Samuel Hahnemann in the late eighteenth century."
        visual="desk"
      />

      <section className="section">
        <div className="container">
          <div className="split" style={{ marginBottom: '2rem' }}>
            <div className="panel">
              <h3>1. The Principle of Similars</h3>
              <p>
                Homoeopathy uses the concept of <em>Similia Similibus Curentur</em>, commonly
                expressed as “like cures like.”
              </p>
              <p>
                According to traditional homoeopathic theory, a substance that produces certain
                symptoms in a healthy person may be selected in a highly diluted preparation for a
                person presenting with a similar symptom pattern.
              </p>
            </div>
            <div className="panel">
              <h3>2. The Principle of Individualisation</h3>
              <p>
                Traditional homoeopathic practice emphasises individualisation. Two people with the
                same medical diagnosis may describe different symptoms, experiences and associated
                complaints.
              </p>
              <p>
                For example, two individuals experiencing headaches may differ in location, nature
                and intensity of pain, time of occurrence, modalities, associated symptoms and
                personal health history. Traditional homoeopathic practitioners use these details
                when selecting a remedy.
              </p>
            </div>
          </div>

          <div className="split">
            <div>
              <div className="eyebrow">During Consultation</div>
              <h2 className="section-title">What happens in a homoeopathic consultation?</h2>
              <ul className="list-clean" style={{ marginTop: '1rem' }}>
                <li>
                  <strong>Chief Complaint</strong> — the primary reason for seeking consultation.
                </li>
                <li>
                  <strong>History of Present Complaint</strong> — when it started, how it developed
                  and what changes have occurred.
                </li>
                <li>
                  <strong>Physical Symptoms</strong> — location, sensation, modalities, associated
                  symptoms and relevant general health details.
                </li>
                <li>
                  <strong>Medical History</strong> — previous illnesses, medications, investigations,
                  surgeries and family history.
                </li>
                <li>
                  <strong>Individual Experiences</strong> — relevant emotional experiences,
                  stressors, sleep, appetite and lifestyle.
                </li>
                <li>
                  <strong>Individualised Assessment</strong> — reviewing collected information and
                  discussing the appropriate healthcare plan.
                </li>
              </ul>
            </div>

            <div className="panel-soft">
              <h3>Important Scientific Information</h3>
              <p>
                Homoeopathy is a traditional alternative system of medicine. Its proposed mechanisms
                are not established by modern science, and reliable evidence has not demonstrated
                that homoeopathic remedies effectively treat specific diseases beyond placebo.
              </p>
              <p>
                At Prakriti Homoeopathic Clinic, consultations should not replace proven diagnostic
                procedures, prescribed medicines, vaccinations or necessary medical treatment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
