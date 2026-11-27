import { Reveal } from './Reveal'
import { reviews } from '../data/clinic'

type Props = {
  limit?: number
  showIntro?: boolean
}

export function Reviews({ limit, showIntro = true }: Props) {
  const items = limit ? reviews.slice(0, limit) : reviews

  return (
    <section className="section reviews-section">
      <div className="container">
        {showIntro && (
          <Reveal>
            <p className="eyebrow">Client Reviews</p>
            <h2 className="section-title">What patients share with us</h2>
            <p className="section-lead">
              Experiences from patients who valued careful listening, clear guidance and a
              comfortable consultation space.
            </p>
          </Reveal>
        )}

        <div className="reviews-list">
          {items.map((review, index) => (
            <Reveal key={review.name} delay={Math.min(index * 70, 280)} className="review-item">
              <p className="review-quote">“{review.text}”</p>
              <div className="review-meta">
                <strong>{review.name}</strong>
                <span>{review.place}</span>
                <span className="review-focus">{review.focus}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
