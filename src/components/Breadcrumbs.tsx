import { Link, useLocation } from 'react-router-dom'
import { areasOfCare } from '../data/clinic'
import { resolveSeo, getAreaSeo } from '../data/seo'

export function Breadcrumbs() {
  const location = useLocation()
  const clean = location.pathname.replace(/\/$/, '') || '/'

  if (clean === '/') return null

  const crumbs: { name: string; to?: string }[] = [{ name: 'Home', to: '/' }]

  const areaMatch = clean.match(/^\/areas-of-care\/([^/]+)$/)
  if (areaMatch) {
    crumbs.push({ name: 'Areas of Care', to: '/areas-of-care' })
    const area = areasOfCare.find((item) => item.id === areaMatch[1])
    const seo = getAreaSeo(areaMatch[1])
    crumbs.push({ name: area?.short || seo?.title.split('|')[0].trim() || 'Area' })
  } else {
    const seo = resolveSeo(clean)
    crumbs.push({ name: seo.title.split('|')[0].trim() })
  }

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <div className="container">
        <ol>
          {crumbs.map((crumb, index) => (
            <li key={`${crumb.name}-${index}`}>
              {crumb.to && index < crumbs.length - 1 ? (
                <Link to={crumb.to}>{crumb.name}</Link>
              ) : (
                <span aria-current="page">{crumb.name}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
