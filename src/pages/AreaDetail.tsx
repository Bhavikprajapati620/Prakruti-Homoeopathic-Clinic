import { Link, Navigate, useParams } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { areasOfCare } from '../data/clinic'

export function AreaDetail() {
  const { areaId } = useParams()
  const area = areasOfCare.find((item) => item.id === areaId)

  if (!area) return <Navigate to="/areas-of-care" replace />

  return (
    <>
      <PageHero eyebrow="Areas of Care" title={area.title} lead={area.teaser} visual="waiting" />

      <section className="section">
        <div className="container split">
          <div>
            <p className="section-lead">{area.summary}</p>
            <div className="care-list" style={{ marginTop: '1.4rem' }}>
              {area.items.map((item, index) => (
                <div className="care-row" key={item.name} style={{ cursor: 'default' }}>
                  <span className="num">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="offer-rail">
            <h3>Our consultation approach</h3>
            <p>{area.approach}</p>
            <div className="warning-box">{area.warning}</div>
            <div className="btn-row">
              <Link to="/book-appointment" className="btn btn-gold">
                Book Appointment
              </Link>
              <Link to="/areas-of-care" className="btn btn-outline">
                All Areas
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
