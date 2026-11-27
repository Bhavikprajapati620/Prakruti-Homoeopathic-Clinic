import { useEffect } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildMedicalClinicJsonLd,
  buildPhysicianJsonLd,
  getAreaSeo,
  resolveSeo,
  type PageSeo,
} from '../data/seo'
import { areasOfCare } from '../data/clinic'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function upsertJsonLd(id: string, data: object | null) {
  const existing = document.getElementById(id)
  if (!data) {
    existing?.remove()
    return
  }
  const script =
    (existing as HTMLScriptElement | null) ?? document.createElement('script')
  script.id = id
  script.type = 'application/ld+json'
  script.text = JSON.stringify(data)
  if (!existing) document.head.appendChild(script)
}

function breadcrumbsFor(pathname: string, seo: PageSeo) {
  const clean = pathname.replace(/\/$/, '') || '/'
  const crumbs: { name: string; path: string }[] = [{ name: 'Home', path: '/' }]

  if (clean === '/') return null

  const areaMatch = clean.match(/^\/areas-of-care\/([^/]+)$/)
  if (areaMatch) {
    crumbs.push({ name: 'Areas of Care', path: '/areas-of-care' })
    const area = areasOfCare.find((item) => item.id === areaMatch[1])
    crumbs.push({ name: area?.short || seo.title, path: clean })
    return buildBreadcrumbJsonLd(crumbs)
  }

  crumbs.push({ name: seo.title.split('|')[0].trim(), path: clean })
  return buildBreadcrumbJsonLd(crumbs)
}

export function Seo() {
  const location = useLocation()
  const params = useParams()

  useEffect(() => {
    const pathname = location.pathname
    const seo =
      params.areaId && pathname.includes('/areas-of-care/')
        ? getAreaSeo(params.areaId) || resolveSeo(pathname)
        : resolveSeo(pathname)

    document.title = seo.title

    upsertMeta('name', 'description', seo.description)
    upsertMeta('name', 'robots', seo.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
    upsertMeta('name', 'author', `${SITE_NAME} · Dr. Kavita Purohit`)
    upsertMeta('name', 'theme-color', '#14382E')
    upsertMeta('name', 'geo.region', 'IN-GJ')
    upsertMeta('name', 'geo.placename', 'Bhuyangdev, Ahmedabad')
    upsertMeta('name', 'language', 'English')
    upsertMeta('name', 'revisit-after', '7 days')

    if (seo.keywords) {
      upsertMeta('name', 'keywords', seo.keywords)
    }

    const url = absoluteUrl(seo.path)
    upsertLink('canonical', url)

    const ogType = seo.ogType || 'website'
    upsertMeta('property', 'og:type', ogType)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:locale', 'en_IN')
    upsertMeta('property', 'og:title', seo.title)
    upsertMeta('property', 'og:description', seo.description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE)
    upsertMeta('property', 'og:image:alt', `${SITE_NAME} logo`)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', seo.title)
    upsertMeta('name', 'twitter:description', seo.description)
    upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE)

    upsertJsonLd('ld-medical-clinic', buildMedicalClinicJsonLd())
    upsertJsonLd(
      'ld-physician',
      pathname.startsWith('/doctor') ? buildPhysicianJsonLd() : null,
    )
    upsertJsonLd('ld-faq', pathname.startsWith('/faq') ? buildFaqJsonLd() : null)
    upsertJsonLd('ld-breadcrumb', breadcrumbsFor(pathname, seo))
  }, [location.pathname, params.areaId])

  return null
}
