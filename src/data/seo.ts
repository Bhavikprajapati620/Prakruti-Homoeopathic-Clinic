import { areasOfCare, clinic, faqs } from './clinic'

/** Update this when the live domain is ready, or set VITE_SITE_URL in .env */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://www.prakritihomoeopathicclinic.com'
).replace(/\/$/, '')

export const SITE_NAME = clinic.name
export const DEFAULT_OG_IMAGE = `${SITE_URL}/prakriti_logo.png`

export type PageSeo = {
  title: string
  description: string
  path: string
  keywords?: string
  ogType?: 'website' | 'article' | 'profile'
  noindex?: boolean
}

export const defaultSeo: PageSeo = {
  path: '/',
  title: 'Prakriti Homoeopathic Clinic | Homoeopathy in Bhuyangdev, Ahmedabad',
  description:
    'Individualised homoeopathic consultations with Dr. Kavita Purohit (BHMS, PGDP) in Bhuyangdev, Ahmedabad. In-clinic and online appointments. Book via WhatsApp.',
  keywords:
    'homoeopathic clinic Ahmedabad, homeopathy Bhuyangdev, Dr Kavita Purohit, online homoeopathy consultation Ahmedabad',
}

export const pageSeo: Record<string, PageSeo> = {
  '/': defaultSeo,
  '/about': {
    path: '/about',
    title: 'About Prakriti Homoeopathic Clinic | Patient-Centred Care in Ahmedabad',
    description:
      'Learn about Prakriti Homoeopathic Clinic’s patient-centred approach — detailed case-taking, responsible guidance, and individualised consultations in Bhuyangdev, Ahmedabad.',
    keywords: 'about Prakriti Homoeopathic Clinic, homeopathy clinic Bhuyangdev, holistic consultation Ahmedabad',
  },
  '/doctor': {
    path: '/doctor',
    title: 'Dr. Kavita Purohit | BHMS Homoeopathic Physician, Ahmedabad',
    description:
      'Meet Dr. Kavita Purohit, BHMS with PG Diploma in Counselling Psychology. Detailed case-taking and compassionate homoeopathic consultations in Ahmedabad.',
    keywords: 'Dr Kavita Purohit, BHMS Ahmedabad, homoeopathic doctor Bhuyangdev, counselling psychology PGDP',
    ogType: 'profile',
  },
  '/our-approach': {
    path: '/our-approach',
    title: 'Our Homoeopathic Approach | Principles & Consultation Process',
    description:
      'Understand classical homoeopathic principles of similars and individualisation, what happens in a consultation, and responsible use of homoeopathy at Prakriti Clinic.',
    keywords: 'homoeopathy principles, similia similibus, individualised homeopathy, homeopathic consultation process',
  },
  '/areas-of-care': {
    path: '/areas-of-care',
    title: 'Areas of Care | Skin, Women’s Health, Children & More | Prakriti',
    description:
      'Explore consultation areas at Prakriti Homoeopathic Clinic: skin, respiratory, women’s health, digestion, children’s health, hair, general health and emotional well-being.',
    keywords:
      'homeopathy for skin Ahmedabad, women’s health homeopathy, children’s homeopathy clinic, hair fall consultation Ahmedabad',
  },
  '/how-we-consult': {
    path: '/how-we-consult',
    title: 'How We Consult | Your Homoeopathic Consultation Journey',
    description:
      'See the 6-step consultation journey at Prakriti Homoeopathic Clinic — from appointment booking and case history to assessment, guidance and follow-up.',
    keywords: 'homoeopathic consultation process, case taking homeopathy, follow-up consultation Ahmedabad',
  },
  '/online-consultation': {
    path: '/online-consultation',
    title: 'Online Homoeopathic Consultation | Prakriti Clinic Ahmedabad',
    description:
      'Book an online homoeopathic consultation with Dr. Kavita Purohit. Suitable for patients outside Ahmedabad or those needing follow-up. Prior appointment required.',
    keywords: 'online homeopathy consultation India, teleconsultation homeopathy Ahmedabad, online doctor homeopathy',
  },
  '/why-choose-us': {
    path: '/why-choose-us',
    title: 'Why Choose Prakriti Homoeopathic Clinic | Individual Attention',
    description:
      'Why patients choose Prakriti: individual attention, detailed case-taking, comfortable environment, patient education, in-clinic and online options, and responsible referrals.',
    keywords: 'best homeopathy clinic Ahmedabad, why choose Prakriti Homoeopathic Clinic',
  },
  '/health-library': {
    path: '/health-library',
    title: 'Health Library | Skin, Women’s Health, Children & Homoeopathy Education',
    description:
      'Educational health topics from Prakriti Homoeopathic Clinic covering skin, women’s health, children’s health, respiratory and digestive care, mental well-being and homoeopathy.',
    keywords: 'homeopathy health education, PCOS awareness, acne causes, asthma awareness, health library Ahmedabad',
    ogType: 'article',
  },
  '/faq': {
    path: '/faq',
    title: 'FAQs | Homoeopathy Consultations, Appointments & Online Visits',
    description:
      'Answers to common questions about homoeopathy, appointments, online consultations, medicines, children’s visits and clinic location in Bhuyangdev, Ahmedabad.',
    keywords: 'homoeopathy FAQ, can I stop medicines for homeopathy, online homeopathy appointment FAQ',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Prakriti Homoeopathic Clinic | Bhuyangdev, Ahmedabad',
    description:
      'Contact Prakriti Homoeopathic Clinic at Shop No. 41, Akshat Apartment, Bhuyangdev, Ahmedabad. Call or WhatsApp 99252 90519. Timings Mon–Sat & Sunday morning.',
    keywords: 'homoeopathy clinic Bhuyangdev contact, Akshat Apartment Ahmedabad clinic, homeopathy WhatsApp booking',
  },
  '/book-appointment': {
    path: '/book-appointment',
    title: 'Book Appointment | In-Clinic or Online Homoeopathy Consultation',
    description:
      'Book an in-clinic or online appointment with Dr. Kavita Purohit at Prakriti Homoeopathic Clinic, Ahmedabad. Prior appointment required. Request via WhatsApp.',
    keywords: 'book homeopathy appointment Ahmedabad, schedule consultation Bhuyangdev, WhatsApp clinic booking',
  },
}

export function getAreaSeo(areaId: string): PageSeo | null {
  const area = areasOfCare.find((item) => item.id === areaId)
  if (!area) return null
  return {
    path: `/areas-of-care/${area.id}`,
    title: `${area.title} | Homoeopathic Consultation Ahmedabad`,
    description: `${area.summary} Consult Dr. Kavita Purohit at Prakriti Homoeopathic Clinic, Bhuyangdev, Ahmedabad.`,
    keywords: `${area.short.toLowerCase()} homeopathy Ahmedabad, ${area.title.toLowerCase()}, Prakriti Homoeopathic Clinic`,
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

export function buildMedicalClinicJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': `${SITE_URL}/#clinic`,
    name: clinic.name,
    alternateName: 'Prakriti Homeopathic Clinic',
    description: defaultSeo.description,
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
    telephone: `+91${clinic.phone}`,
    medicalSpecialty: 'Homeopathic',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop No. 41, Akshat Apartment, Near BD Rao Bhrambhatt Hall',
      addressLocality: 'Bhuyangdev, Ahmedabad',
      addressRegion: 'Gujarat',
      postalCode: '380052',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      // Approximate Bhuyangdev area — update with exact pin when available
      latitude: 23.059,
      longitude: 72.538,
    },
    openingHoursSpecification: [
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
    ],
    founder: {
      '@type': 'Person',
      name: clinic.doctor.name,
      jobTitle: 'Homoeopathic Physician',
      honorificPrefix: 'Dr.',
      hasCredential: clinic.doctor.credentials,
    },
    employee: {
      '@type': 'Physician',
      name: clinic.doctor.name,
      medicalSpecialty: 'Homeopathic',
      url: absoluteUrl('/doctor'),
    },
    areaServed: {
      '@type': 'City',
      name: 'Ahmedabad',
    },
    availableService: [
      {
        '@type': 'MedicalProcedure',
        name: 'In-clinic Homoeopathic Consultation',
      },
      {
        '@type': 'MedicalProcedure',
        name: 'Online Homoeopathic Consultation',
      },
    ],
    hasMap: clinic.address.googleMapsUrl,
    sameAs: [`https://wa.me/${clinic.whatsapp}`, clinic.address.googleMapsUrl],
  }
}

export function buildPhysicianJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: clinic.doctor.name,
    honorificPrefix: 'Dr.',
    url: absoluteUrl('/doctor'),
    image: DEFAULT_OG_IMAGE,
    medicalSpecialty: 'Homeopathic',
    worksFor: {
      '@type': 'MedicalClinic',
      name: clinic.name,
      url: SITE_URL,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop No. 41, Akshat Apartment, Near BD Rao Bhrambhatt Hall',
      addressLocality: 'Bhuyangdev, Ahmedabad',
      addressRegion: 'Gujarat',
      postalCode: '380052',
      addressCountry: 'IN',
    },
    telephone: `+91${clinic.phone}`,
    description: pageSeo['/doctor'].description,
  }
}

export function buildFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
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
