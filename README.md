# Prakriti Homoeopathic Clinic Website

Modern clinic website for **Prakriti Homoeopathic Clinic** (Dr. Kavita Purohit), Ahmedabad.

## Features

- Full content pages: Home, About, Doctor, Approach, Areas of Care, Consultation journey, Online consultation, Why Choose Us, Health Library, FAQ, Contact
- Appointment booking form that opens WhatsApp with prefilled details
- Floating WhatsApp button and click-to-call
- Embedded Google Map on Contact page
- Responsive design aligned to the clinic logo palette (forest green, teal, gold)

## Run locally

```bash
npm install
npm run dev
```

## Build for hosting

```bash
npm run build
```

Upload the `dist` folder to any static host (Netlify, Vercel, GitHub Pages, cPanel, etc.).

## Clinic contact used on site

- Phone / WhatsApp: 9925290519
- Address: Shop No. 41, Akshat Apartment, Near BD Rao Bhrambhatt Hall, Bhuyangdev, Ahmedabad – 380052

## SEO

The site includes:

- Unique meta titles & descriptions for every page (including each Area of Care)
- Canonical URLs, Open Graph & Twitter cards
- JSON-LD for MedicalClinic, Physician (doctor page), FAQPage, and BreadcrumbList
- `robots.txt`, `sitemap.xml`, and `site.webmanifest`
- `llms.txt` (canonical LLM site index per [llmstxt.org](https://llmstxt.org/)) and `llm.txt` (compatibility alias)
- `about-clinic.md` — concise Markdown clinic overview for language models

Before going live, set your real domain:

1. Copy `.env.example` to `.env` and set `VITE_SITE_URL`
2. Replace `https://www.prakritihomoeopathicclinic.com` in `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `public/llm.txt` with the same domain
3. Update the same domain in `index.html` canonical / Open Graph tags (or rebuild after setting the env so runtime SEO uses it)

After hosting, submit the sitemap in [Google Search Console](https://search.google.com/search-console).
