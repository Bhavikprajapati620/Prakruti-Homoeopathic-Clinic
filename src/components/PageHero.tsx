import { Reveal } from './Reveal'
import { Logo } from './Logo'

export type HeroVisual = 'desk' | 'waiting' | 'exterior' | 'botanical' | 'leaves' | 'room'

const heroImages: Record<HeroVisual, string> = {
  desk: '/images/clinic-desk.jpg',
  waiting: '/images/clinic-waiting.jpg',
  exterior: '/images/clinic-exterior.jpg',
  botanical: '/heroes/botanical.jpg',
  leaves: '/heroes/leaves.jpg',
  room: '/images/clinic-desk.jpg',
}

type Props = {
  eyebrow?: string
  title: string
  lead?: string
  visual?: HeroVisual
}

export function PageHero({ eyebrow, title, lead, visual = 'desk' }: Props) {
  return (
    <section className="page-hero" data-visual={visual}>
      <div
        className="page-hero-media"
        style={{ backgroundImage: `url(${heroImages[visual]})` }}
        aria-hidden="true"
      />
      <div className="page-hero-veil" aria-hidden="true" />
      <div className="page-hero-glow" aria-hidden="true" />

      <div className="container page-hero-inner">
        <Reveal variant="up" className="page-hero-copy">
          {eyebrow && <p className="eyebrow page-hero-eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {lead && <p className="page-hero-lead">{lead}</p>}
          <div className="page-hero-rule" aria-hidden="true" />
        </Reveal>

        <Reveal delay={140} variant="scale" className="page-hero-mark">
          <Logo size="inline" />
        </Reveal>
      </div>

      <div className="page-hero-edge" aria-hidden="true" />
    </section>
  )
}
