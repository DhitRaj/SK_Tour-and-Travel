import './globals.css'
import { site } from '../data/site'
import Analytics from '../components/Analytics'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sktourandtravel.in'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'SK TOUR & TRAVEL | Explore More. Travel Better.',
  description:
    'SK TOUR & TRAVEL — Premium cab service, airport transfers & pilgrimage tours from Lucknow. Swift Dzire, Ertiga, Innova Crysta, Force Urbania, Tempo Traveller & luxury buses.',
  keywords: [
    'SK Tour and Travel Lucknow',
    'Lucknow cab service',
    'Lucknow to Ayodhya cab',
    'Lucknow to Varanasi cab',
    'Lucknow airport taxi',
    'Tempo Traveller in Lucknow',
    'Force Urbania rental Lucknow',
    'Innova Crysta on rent Lucknow',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/brand/favicon.svg', type: 'image/svg+xml' },
      { url: '/brand/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'SK TOUR & TRAVEL | Explore More. Travel Better.',
    description:
      '24/7 premium cab rental, airport transfers & spiritual tour packages from Lucknow with verified chauffeurs and transparent per-km rates.',
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'SK TOUR & TRAVEL',
    images: [
      {
        url: '/brand/logo-primary-dark.png',
        width: 1200,
        height: 630,
        alt: 'SK TOUR & TRAVEL — EXPLORE MORE. TRAVEL BETTER.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SK TOUR & TRAVEL | Explore More. Travel Better.',
    description:
      '24/7 reliable cab rental & pilgrimage tours from Lucknow.',
    images: ['/brand/logo-primary-dark.png'],
  },
}

export const viewport = {
  themeColor: '#172B42',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TaxiService',
  name: 'SK TOUR & TRAVEL',
  slogan: 'EXPLORE MORE. TRAVEL BETTER.',
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo-primary-dark.png`,
  image: `${SITE_URL}/brand/logo-primary-dark.png`,
  telephone: site.phone,
  email: site.email,
  areaServed: [
    'Lucknow',
    'Ayodhya',
    'Prayagraj',
    'Varanasi',
    'Naimisharanya',
    'Amausi Airport',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'E-303, Sect- I, LDA Colony, Kanpur Road',
    addressLocality: 'Lucknow',
    addressRegion: 'Uttar Pradesh',
    addressCountry: 'IN',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    bestRating: '5',
    ratingCount: '500',
  },
  sameAs: [site.google, site.fb, site.ig].filter((u) => u && u !== '#'),
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" as="image" href="/brand/intro-backdrop.webp" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('sk-intro-seen')==='1'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('sk-no-intro');}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body className="bg-ivory font-body text-graphite antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
