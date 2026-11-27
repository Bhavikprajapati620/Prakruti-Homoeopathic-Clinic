import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { areasOfCare } from '../data/clinic'

export function AreasOfCare() {
  return (
    <>
      <PageHero
        eyebrow="Areas of Care"
        title="Comprehensive consultation across different health concerns"
        lead="Each patient is assessed individually, and appropriate medical evaluation or referral is advised when required."
        visual="waiting"
      />

      <section className="section care-section">
        <div className="container">
          <div className="care-list">
            {areasOfCare.map((area, index) => (
              <Reveal key={area.id} delay={Math.min(index * 55, 330)}>
                <Link to={`/areas-of-care/${area.id}`} className="care-row">
                  <span className="num">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.summary}</p>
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
    </>
  )
}
