import { useEffect } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import {
  DEFAULT_OG_IMAGE,
  GEO,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildAreasItemListJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildMedicalClinicJsonLd,
  buildOrganizationJsonLd,
  buildPhysicianJsonLd,
  buildServiceJsonLd,
  buildTestimonialsJsonLd,
  buildWebPageJsonLd,
  buildWebSiteJsonLd,
  getAreaSeo,
  resolveSeo,
  type PageSeo,
} from '../data/seo'
import { areasOfCare } from '../data/clinic'

function upsertMeta(attr: 'name' | 'property' | 'http-equiv', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string, attrs?: Record<string, string>) {
  const selector = attrs?.hreflang
    ? `link[rel="${rel}"][hreflang="${attrs.hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector<HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
  if (attrs) {
    Object.entries(attrs).forEach(([k, v]) => el?.setAttribute(k, v))
  }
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
    crumbs.push({ name: area?.title || seo.title, path: clean })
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
    document.documentElement.lang = 'en-IN'

    upsertMeta('name', 'description', seo.description)
    upsertMeta(
      'name',
      'robots',
      seo.noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    )
    upsertMeta('name', 'googlebot', seo.noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('name', 'bingbot', seo.noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('name', 'author', `${SITE_NAME} · Dr. Kavita Purohit`)
    upsertMeta('name', 'publisher', SITE_NAME)
    upsertMeta('name', 'theme-color', '#14382E')
    upsertMeta('name', 'geo.region', GEO.region)
    upsertMeta('name', 'geo.placename', GEO.placename)
    upsertMeta('name', 'geo.position', `${GEO.latitude};${GEO.longitude}`)
    upsertMeta('name', 'ICBM', `${GEO.latitude}, ${GEO.longitude}`)
    upsertMeta('name', 'language', 'English')
    upsertMeta('name', 'revisit-after', '3 days')
    upsertMeta('name', 'rating', 'general')
    upsertMeta('name', 'distribution', 'global')
    upsertMeta('name', 'coverage', 'Ahmedabad, Gujarat, India')
    upsertMeta('name', 'category', 'Health, Homoeopathy, Medical Clinic')
    upsertMeta('name', 'HandheldFriendly', 'true')
    upsertMeta('name', 'MobileOptimized', 'width')
    upsertMeta('name', 'format-detection', 'telephone=yes')
    upsertMeta('name', 'apple-mobile-web-app-title', 'Prakriti Clinic')
    upsertMeta('name', 'application-name', SITE_NAME)

    if (seo.keywords) {
      upsertMeta('name', 'keywords', seo.keywords)
    }

    const url = absoluteUrl(seo.path)
    const ogImage = seo.ogImage || DEFAULT_OG_IMAGE

    upsertLink('canonical', url)
    upsertLink('alternate', url, { hreflang: 'en-IN' })
    upsertLink('alternate', url, { hreflang: 'x-default' })
    upsertLink('describedby', `${SITE_URL}/llms.txt`)
    upsertLink('alternate', `${SITE_URL}/about-clinic.md`, {
      type: 'text/markdown',
      title: 'Clinic overview (Markdown)',
    })

    const ogType = seo.ogType || 'website'
    upsertMeta('property', 'og:type', ogType)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:locale', 'en_IN')
    upsertMeta('property', 'og:locale:alternate', 'hi_IN')
    upsertMeta('property', 'og:title', seo.title)
    upsertMeta('property', 'og:description', seo.description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', ogImage)
    upsertMeta('property', 'og:image:secure_url', ogImage)
    upsertMeta('property', 'og:image:type', 'image/jpeg')
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '630')
    upsertMeta('property', 'og:image:alt', `${SITE_NAME} — ${seo.title.split('|')[0].trim()}`)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', seo.title)
    upsertMeta('name', 'twitter:description', seo.description)
    upsertMeta('name', 'twitter:image', ogImage)
    upsertMeta('name', 'twitter:image:alt', SITE_NAME)

    // Core entity graph
    upsertJsonLd('ld-organization', buildOrganizationJsonLd())
    upsertJsonLd('ld-website', buildWebSiteJsonLd())
    upsertJsonLd('ld-medical-clinic', buildMedicalClinicJsonLd())
    upsertJsonLd('ld-physician', buildPhysicianJsonLd())
    upsertJsonLd('ld-service', buildServiceJsonLd())
    upsertJsonLd('ld-webpage', buildWebPageJsonLd(seo))
    upsertJsonLd('ld-breadcrumb', breadcrumbsFor(pathname, seo))

    // Page-specific
    upsertJsonLd('ld-faq', pathname.startsWith('/faq') ? buildFaqJsonLd() : null)
    upsertJsonLd(
      'ld-howto',
      pathname.startsWith('/how-we-consult') ? buildHowToJsonLd() : null,
    )
    upsertJsonLd(
      'ld-areas-list',
      pathname === '/areas-of-care' || pathname === '/areas-of-care/'
        ? buildAreasItemListJsonLd()
        : null,
    )
    upsertJsonLd(
      'ld-testimonials',
      pathname === '/' || pathname.startsWith('/why-choose-us')
        ? buildTestimonialsJsonLd()
        : null,
    )
  }, [location.pathname, params.areaId])

  return null
}
