import {
  areasOfCare,
  clinic,
  consultationSteps,
  faqs,
  reviews,
} from './clinic'

/** Update this when the live domain is ready, or set VITE_SITE_URL in .env */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://www.prakritihomoeopathicclinic.com'
).replace(/\/$/, '')

export const SITE_NAME = clinic.name
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/clinic-exterior.jpg`
export const LOGO_URL = `${SITE_URL}/prakriti_logo.png`
export const GEO = {
  latitude: 23.059,
  longitude: 72.538,
  region: 'IN-GJ',
  placename: 'Bhuyangdev, Memnagar, Ahmedabad',
}

export type PageSeo = {
  title: string
  description: string
  path: string
  keywords?: string
  ogType?: 'website' | 'article' | 'profile'
  noindex?: boolean
  ogImage?: string
}

const streetAddress =
  '41, Akshat Apartment, Swami Vivekanand Circle, Nr. BD Rao Bhrambhatt Hall, Bhuyangdev Society'

export const defaultSeo: PageSeo = {
  path: '/',
  title: 'Prakriti Homoeopathic Clinic | Homoeopathy Doctor in Bhuyangdev, Ahmedabad',
  description:
    'Prakriti Homoeopathic Clinic in Bhuyangdev, Memnagar, Ahmedabad — individualised homeopathy with Dr. Kavita Purohit (BHMS, PGDP, Reg. G-34562). Skin, women’s health, children, digestion & more. In-clinic & online. Book: 99252 90519.',
  keywords:
    'homoeopathic clinic Ahmedabad, homeopathy doctor Bhuyangdev, Dr Kavita Purohit, homeopath Memnagar, online homeopathy consultation Ahmedabad, Prakriti Homoeopathic Clinic',
}

export const pageSeo: Record<string, PageSeo> = {
  '/': defaultSeo,
  '/about': {
    path: '/about',
    title: 'About Prakriti Homoeopathic Clinic | Patient-Centred Homeopathy Ahmedabad',
    description:
      'About Prakriti Homoeopathic Clinic, Bhuyangdev — mission, vision, values and a patient-centred approach with detailed case-taking and responsible guidance by Dr. Kavita Purohit.',
    keywords:
      'about Prakriti Homoeopathic Clinic, homeopathy clinic Bhuyangdev, patient centred homeopathy Ahmedabad, Memnagar homeopath',
  },
  '/doctor': {
    path: '/doctor',
    title: 'Dr. Kavita Purohit | BHMS Homoeopathic Doctor, Bhuyangdev Ahmedabad',
    description:
      'Meet Dr. Kavita Purohit, BHMS (Mumbai), PGDP – Counselling Psychology, Reg. No. G-34562. Homoeopathic physician in Bhuyangdev offering detailed case-taking and compassionate consultations.',
    keywords:
      'Dr Kavita Purohit, BHMS Ahmedabad, homoeopathic doctor Bhuyangdev, homeopath Memnagar, PGDP counselling psychology',
    ogType: 'profile',
    ogImage: `${SITE_URL}/images/doctor-portrait.jpg`,
  },
  '/our-approach': {
    path: '/our-approach',
    title: 'Our Homoeopathic Approach | Principles & Individualised Care | Prakriti',
    description:
      'Understand classical homoeopathic principles of similars and individualisation, what happens in a consultation, and responsible use of homoeopathy at Prakriti Clinic Ahmedabad.',
    keywords:
      'homoeopathy principles, similia similibus, individualised homeopathy, homeopathic consultation process Ahmedabad',
  },
  '/areas-of-care': {
    path: '/areas-of-care',
    title: 'Areas of Care | Skin, Women’s Health, Children, Hair | Homeopathy Ahmedabad',
    description:
      'Consultation areas at Prakriti Homoeopathic Clinic Ahmedabad: skin, respiratory, women’s health, digestion, children’s health, hair & scalp, general health and emotional well-being.',
    keywords:
      'homeopathy for skin Ahmedabad, women’s health homeopathy, children’s homeopathy clinic, hair fall consultation Ahmedabad, homeopath Bhuyangdev',
  },
  '/how-we-consult': {
    path: '/how-we-consult',
    title: 'How We Consult | 6-Step Homoeopathic Consultation Journey | Prakriti',
    description:
      'See the 6-step consultation journey at Prakriti Homoeopathic Clinic — appointment, chief complaint, case history, assessment, healthcare options and follow-up in Ahmedabad.',
    keywords:
      'homoeopathic consultation process, case taking homeopathy, follow-up consultation Ahmedabad, how homeopathy consultation works',
  },
  '/online-consultation': {
    path: '/online-consultation',
    title: 'Online Homoeopathic Consultation Ahmedabad | Dr. Kavita Purohit',
    description:
      'Book an online homeopathy consultation with Dr. Kavita Purohit. Useful for patients outside Ahmedabad or follow-ups. Prior appointment required. WhatsApp 99252 90519.',
    keywords:
      'online homeopathy consultation India, teleconsultation homeopathy Ahmedabad, online homeopath Dr Kavita Purohit',
  },
  '/why-choose-us': {
    path: '/why-choose-us',
    title: 'Why Choose Prakriti Homoeopathic Clinic | Reviews & Care Approach',
    description:
      'Why patients choose Prakriti Homoeopathic Clinic Ahmedabad: individual attention, detailed case-taking, comfortable clinic, patient education, online options and responsible referrals.',
    keywords:
      'best homeopathy clinic Ahmedabad, why choose Prakriti Homoeopathic Clinic, homeopathy reviews Bhuyangdev',
  },
  '/health-library': {
    path: '/health-library',
    title: 'Health Library | Skin, Women’s Health, Children & Homoeopathy Education',
    description:
      'Educational health topics from Prakriti Homoeopathic Clinic covering skin, women’s health, children’s health, respiratory and digestive care, mental well-being and homoeopathy.',
    keywords:
      'homeopathy health education, PCOS awareness, acne causes, asthma awareness, health library Ahmedabad',
    ogType: 'article',
  },
  '/faq': {
    path: '/faq',
    title: 'FAQs | Homoeopathy Appointments, Online Consultation & Clinic Info',
    description:
      'FAQs about homoeopathy consultations, appointments, online visits, medicines, children’s visits and clinic location at Prakriti Homoeopathic Clinic, Bhuyangdev, Ahmedabad.',
    keywords:
      'homoeopathy FAQ Ahmedabad, online homeopathy appointment FAQ, can I stop medicines for homeopathy, Prakriti clinic FAQ',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Prakriti Homoeopathic Clinic | Bhuyangdev Memnagar Ahmedabad',
    description:
      'Contact Prakriti Homoeopathic Clinic — 41 Akshat Apartment, Swami Vivekanand Circle, Bhuyangdev Society, Memnagar, Ahmedabad 380052. Call/WhatsApp 99252 90519. Find us on Google Maps.',
    keywords:
      'homoeopathy clinic Bhuyangdev contact, Memnagar homeopath phone, Akshat Apartment Ahmedabad clinic, homeopathy WhatsApp booking',
  },
  '/book-appointment': {
    path: '/book-appointment',
    title: 'Book Homoeopathy Appointment Ahmedabad | In-Clinic or Online',
    description:
      'Book an in-clinic or online appointment with Dr. Kavita Purohit at Prakriti Homoeopathic Clinic, Bhuyangdev. Prior appointment required. Request via WhatsApp 99252 90519.',
    keywords:
      'book homeopathy appointment Ahmedabad, schedule consultation Bhuyangdev, WhatsApp clinic booking, online homeopathy appointment',
  },
}

export function getAreaSeo(areaId: string): PageSeo | null {
  const area = areasOfCare.find((item) => item.id === areaId)
  if (!area) return null
  return {
    path: `/areas-of-care/${area.id}`,
    title: `${area.title} | Homoeopathy Consultation Ahmedabad | Prakriti`,
    description: `${area.summary} Consult Dr. Kavita Purohit at Prakriti Homoeopathic Clinic, Bhuyangdev, Memnagar, Ahmedabad. Prior appointment required.`,
    keywords: `${area.short.toLowerCase()} homeopathy Ahmedabad, ${area.title.toLowerCase()}, homeopath Bhuyangdev, Prakriti Homoeopathic Clinic`,
  }
}

export function resolveSeo(pathname: string): PageSeo {
  const clean = pathname.replace(/\/$/, '') || '/'
  if (pageSeo[clean]) return pageSeo[clean]

  const areaMatch = clean.match(/^\/areas-of-care\/([^/]+)$/)
  if (areaMatch) {
    return getAreaSeo(areaMatch[1]) || pageSeo['/areas-of-care']
  }

  return defaultSeo
}

export function absoluteUrl(path: string) {
  const normalised = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalised === '/' ? '/' : normalised}`
}

function postalAddress() {
  return {
    '@type': 'PostalAddress',
    streetAddress,
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    postalCode: '380052',
    addressCountry: 'IN',
  }
}

function openingHours() {
  return [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:30',
      closes: '13:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '16:00',
      closes: '19:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '10:00',
      closes: '13:00',
    },
  ]
}

/** Organization + brand entity */
export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: clinic.name,
    alternateName: ['Prakriti Homeopathic Clinic', 'Prakriti Homoeopathic Clinic Ahmedabad'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 512,
      height: 512,
    },
    image: [DEFAULT_OG_IMAGE, `${SITE_URL}/images/doctor-portrait.jpg`, LOGO_URL],
    description: defaultSeo.description,
    email: clinic.email || undefined,
    telephone: `+91${clinic.phone}`,
    address: postalAddress(),
    sameAs: [clinic.address.googleMapsUrl, `https://wa.me/${clinic.whatsapp}`],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+91${clinic.phone}`,
        contactType: 'appointments',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Gujarati'],
      },
    ],
  }
}

/** Website schema for sitewide entity & AEO */
export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: clinic.name,
    description: defaultSeo.description,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
    about: { '@id': `${SITE_URL}/#clinic` },
  }
}

/** MedicalClinic + LocalBusiness signals for GEO / Google Business alignment */
export function buildMedicalClinicJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'LocalBusiness', 'HealthAndBeautyBusiness'],
    '@id': `${SITE_URL}/#clinic`,
    name: clinic.name,
    alternateName: 'Prakriti Homeopathic Clinic',
    description: defaultSeo.description,
    url: SITE_URL,
    image: [
      DEFAULT_OG_IMAGE,
      `${SITE_URL}/images/clinic-desk.jpg`,
      `${SITE_URL}/images/clinic-waiting.jpg`,
      `${SITE_URL}/images/doctor-portrait.jpg`,
      LOGO_URL,
    ],
    logo: LOGO_URL,
    telephone: `+91${clinic.phone}`,
    medicalSpecialty: ['Homeopathic', 'HolisticMedicine'],
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI',
    address: postalAddress(),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: GEO.latitude,
      longitude: GEO.longitude,
    },
    hasMap: clinic.address.googleMapsUrl,
    openingHoursSpecification: openingHours(),
    founder: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#doctor`,
      name: clinic.doctor.name,
      jobTitle: 'Homoeopathic Physician',
      honorificPrefix: 'Dr.',
      hasCredential: clinic.doctor.credentials,
    },
    employee: { '@id': `${SITE_URL}/#doctor` },
    areaServed: [
      { '@type': 'City', name: 'Ahmedabad' },
      { '@type': 'AdministrativeArea', name: 'Gujarat' },
      { '@type': 'Country', name: 'India' },
    ],
    availableService: areasOfCare.map((area) => ({
      '@type': 'MedicalProcedure',
      name: area.title,
      url: absoluteUrl(`/areas-of-care/${area.id}`),
      description: area.teaser,
    })),
    knowsAbout: areasOfCare.map((area) => area.title),
    slogan: clinic.tagline,
    isAccessibleForFree: false,
    smokingAllowed: false,
    sameAs: [clinic.address.googleMapsUrl, `https://wa.me/${clinic.whatsapp}`],
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: absoluteUrl('/book-appointment'),
        actionPlatform: [
          'http://schema.org/DesktopWebPlatform',
          'http://schema.org/MobileWebPlatform',
        ],
      },
      result: {
        '@type': 'Reservation',
        name: 'Homoeopathic Consultation Appointment',
      },
    },
  }
}

export function buildPhysicianJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Physician', 'Person'],
    '@id': `${SITE_URL}/#doctor`,
    name: clinic.doctor.name,
    honorificPrefix: 'Dr.',
    url: absoluteUrl('/doctor'),
    image: `${SITE_URL}/images/doctor-portrait.jpg`,
    jobTitle: 'Homoeopathic Physician',
    description: pageSeo['/doctor'].description,
    medicalSpecialty: 'Homeopathic',
    hasCredential: [
      clinic.doctor.credentials,
      `Registration No. ${clinic.doctor.registration}`,
    ],
    worksFor: { '@id': `${SITE_URL}/#clinic` },
    address: postalAddress(),
    telephone: `+91${clinic.phone}`,
    sameAs: [clinic.address.googleMapsUrl],
    knowsLanguage: ['en', 'hi', 'gu'],
  }
}

export function buildFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/faq#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function buildWebPageJsonLd(seo: PageSeo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absoluteUrl(seo.path)}#webpage`,
    url: absoluteUrl(seo.path),
    name: seo.title,
    description: seo.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#clinic` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: seo.ogImage || DEFAULT_OG_IMAGE,
    },
    inLanguage: 'en-IN',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '.section-lead', '.page-hero-lead'],
    },
  }
}

export function buildHowToJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How a consultation works at Prakriti Homoeopathic Clinic',
    description: pageSeo['/how-we-consult'].description,
    totalTime: 'PT60M',
    step: consultationSteps.map((item, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: item.title,
      text: item.text,
      url: `${absoluteUrl('/how-we-consult')}#step-${item.step}`,
    })),
  }
}

export function buildAreasItemListJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Areas of Care at Prakriti Homoeopathic Clinic',
    itemListElement: areasOfCare.map((area, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: area.title,
      url: absoluteUrl(`/areas-of-care/${area.id}`),
      description: area.teaser,
    })),
  }
}

/** Soft testimonials — no AggregateRating stars (avoid fake review markup) */
export function buildTestimonialsJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Patient experiences at Prakriti Homoeopathic Clinic',
    itemListElement: reviews.map((review, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Review',
        reviewBody: review.text,
        author: {
          '@type': 'Person',
          name: review.name,
        },
        itemReviewed: {
          '@id': `${SITE_URL}/#clinic`,
        },
      },
    })),
  }
}

export function buildServiceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Homoeopathic Consultation',
    name: 'Individualised Homoeopathic Consultation',
    provider: { '@id': `${SITE_URL}/#clinic` },
    areaServed: { '@type': 'City', name: 'Ahmedabad' },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: absoluteUrl('/book-appointment'),
      servicePhone: {
        '@type': 'ContactPoint',
        telephone: `+91${clinic.phone}`,
      },
    },
    description:
      'In-clinic and online individualised homoeopathic consultations with detailed case-taking by Dr. Kavita Purohit.',
  }
}

export const relatedLinks: Record<string, { label: string; to: string }[]> = {
  '/': [
    { label: 'Meet Dr. Kavita', to: '/doctor' },
    { label: 'Areas of Care', to: '/areas-of-care' },
    { label: 'Book Appointment', to: '/book-appointment' },
    { label: 'FAQs', to: '/faq' },
  ],
  '/about': [
    { label: 'Our Approach', to: '/our-approach' },
    { label: 'Meet the Doctor', to: '/doctor' },
    { label: 'Why Choose Us', to: '/why-choose-us' },
    { label: 'Visit / Contact', to: '/contact' },
  ],
  '/doctor': [
    { label: 'How We Consult', to: '/how-we-consult' },
    { label: 'Book a Consultation', to: '/book-appointment' },
    { label: 'Online Consultation', to: '/online-consultation' },
    { label: 'Patient Reviews', to: '/why-choose-us' },
  ],
  '/areas-of-care': [
    { label: 'How We Consult', to: '/how-we-consult' },
    { label: 'Health Library', to: '/health-library' },
    { label: 'Book Appointment', to: '/book-appointment' },
    { label: 'FAQs', to: '/faq' },
  ],
  '/how-we-consult': [
    { label: 'Online Consultation', to: '/online-consultation' },
    { label: 'Book Appointment', to: '/book-appointment' },
    { label: 'Our Approach', to: '/our-approach' },
    { label: 'Contact Clinic', to: '/contact' },
  ],
  '/online-consultation': [
    { label: 'Book Online Appointment', to: '/book-appointment' },
    { label: 'How We Consult', to: '/how-we-consult' },
    { label: 'FAQs', to: '/faq' },
    { label: 'Contact', to: '/contact' },
  ],
  '/contact': [
    { label: 'Book Appointment', to: '/book-appointment' },
    { label: 'Clinic Location Map', to: clinic.address.googleMapsUrl },
    { label: 'Online Consultation', to: '/online-consultation' },
    { label: 'FAQs', to: '/faq' },
  ],
  '/book-appointment': [
    { label: 'Contact & Timings', to: '/contact' },
    { label: 'Online Consultation Info', to: '/online-consultation' },
    { label: 'What to Expect', to: '/how-we-consult' },
    { label: 'FAQs', to: '/faq' },
  ],
  '/faq': [
    { label: 'Book Appointment', to: '/book-appointment' },
    { label: 'Areas of Care', to: '/areas-of-care' },
    { label: 'Contact Clinic', to: '/contact' },
    { label: 'About the Doctor', to: '/doctor' },
  ],
  '/why-choose-us': [
    { label: 'Book Appointment', to: '/book-appointment' },
    { label: 'Meet the Doctor', to: '/doctor' },
    { label: 'Areas of Care', to: '/areas-of-care' },
    { label: 'Contact', to: '/contact' },
  ],
  '/health-library': [
    { label: 'Areas of Care', to: '/areas-of-care' },
    { label: 'Our Approach', to: '/our-approach' },
    { label: 'FAQs', to: '/faq' },
    { label: 'Book Appointment', to: '/book-appointment' },
  ],
  '/our-approach': [
    { label: 'How We Consult', to: '/how-we-consult' },
    { label: 'About the Clinic', to: '/about' },
    { label: 'Health Library', to: '/health-library' },
    { label: 'Book Appointment', to: '/book-appointment' },
  ],
}

export function getRelatedLinks(pathname: string) {
  const clean = pathname.replace(/\/$/, '') || '/'
  if (relatedLinks[clean]) return relatedLinks[clean]
  if (clean.startsWith('/areas-of-care/')) {
    return [
      { label: 'All Areas of Care', to: '/areas-of-care' },
      { label: 'How We Consult', to: '/how-we-consult' },
      { label: 'Book Appointment', to: '/book-appointment' },
      { label: 'Health Library', to: '/health-library' },
    ]
  }
  return relatedLinks['/']
}

export const sitemapPaths = [
  '/',
  '/about',
  '/doctor',
  '/our-approach',
  '/areas-of-care',
  ...areasOfCare.map((area) => `/areas-of-care/${area.id}`),
  '/how-we-consult',
  '/online-consultation',
  '/why-choose-us',
  '/health-library',
  '/faq',
  '/contact',
  '/book-appointment',
]
