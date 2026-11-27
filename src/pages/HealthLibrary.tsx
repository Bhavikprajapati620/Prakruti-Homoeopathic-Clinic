import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { libraryTopics } from '../data/clinic'

export function HealthLibrary() {
  return (
    <>
      <PageHero
        eyebrow="Health Library"
        title="Learn. Understand. Take informed steps towards better health."
        lead="Accessible health information and educational topics for patients and families."
        visual="waiting"
      />

      <section className="section">
        <div className="container">
          <div className="library-grid">
            {libraryTopics.map((topic, index) => (
              <Reveal
                key={topic.category}
                delay={index * 70}
                className="panel library-card"
              >
                <h3>{topic.category}</h3>
                <ul className="list-clean">
                  {topic.articles.map((article) => (
                    <li key={article}>{article}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160}>
            <div className="warning-box" style={{ marginTop: '1.8rem' }}>
              All articles are intended for general education and should not be used for self-diagnosis
              or as a replacement for professional medical advice.
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
