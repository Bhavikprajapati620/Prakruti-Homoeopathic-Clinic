import { Link, useLocation } from 'react-router-dom'
import { getRelatedLinks } from '../data/seo'
import { Reveal } from './Reveal'

export function RelatedLinks() {
  const { pathname } = useLocation()
  const links = getRelatedLinks(pathname)
  if (!links.length) return null

  return (
    <section className="section-tight related-links" aria-label="Related pages">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Explore further</p>
          <h2 className="related-links-title">Helpful next steps</h2>
          <nav className="related-links-nav">
            {links.map((link) =>
              link.to.startsWith('http') ? (
                <a
                  key={link.to}
                  href={link.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="related-link"
                >
                  {link.label}
                </a>
              ) : (
                <Link key={link.to} to={link.to} className="related-link">
                  {link.label}
                </Link>
              ),
            )}
          </nav>
        </Reveal>
      </div>
    </section>
  )
}
