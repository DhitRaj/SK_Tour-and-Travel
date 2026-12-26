import Link from 'next/link'
import { billingTerms, mailto, site, wa } from '../data/site'
import Mascot from './Mascot'

const RELATED_LINKS = [
  ['Lucknow to Ayodhya Cab', '/lucknow-to-ayodhya-cab'],
  ['Lucknow to Varanasi Cab', '/lucknow-to-varanasi-cab'],
  ['Lucknow to Prayagraj Cab', '/lucknow-to-prayagraj-cab'],
  ['Lucknow to Naimisharanya Cab', '/lucknow-to-naimisharanya-cab'],
  ['Lucknow Airport Taxi', '/lucknow-airport-taxi'],
  ['Tempo Traveller Lucknow', '/tempo-traveller-lucknow'],
]

const SERVICE_PREFILL_URLS = {
  '/lucknow-to-ayodhya-cab': '/?trip=round&from=Lucknow&to=Ayodhya%20(Ram%20Mandir)#booking',
  '/lucknow-to-varanasi-cab': '/?trip=round&from=Lucknow&to=Varanasi%20(Kashi)#booking',
  '/lucknow-to-prayagraj-cab': '/?trip=round&from=Lucknow&to=Prayagraj%20(Sangam)#booking',
  '/lucknow-to-naimisharanya-cab': '/?trip=round&from=Lucknow&to=Naimisharanya#booking',
  '/lucknow-airport-taxi': '/?trip=airport&from=Lucknow&to=Amausi%20Airport%20(LKO)#booking',
  '/tempo-traveller-lucknow': '/?trip=round&from=Lucknow&to=Ayodhya%20(Ram%20Mandir)#booking',
}

const SERVICE_HERO_IMAGES = {
  '/lucknow-to-ayodhya-cab': {
    src: '/assets/destinations/ayodhya.webp',
    pos: 'object-center',
  },
  '/lucknow-to-varanasi-cab': {
    src: '/assets/destinations/varanasi.webp',
    pos: 'object-center',
  },
  '/lucknow-to-prayagraj-cab': {
    src: '/assets/destinations/prayagraj.webp',
    pos: 'object-center',
  },
  '/lucknow-to-naimisharanya-cab': {
    src: '/assets/destinations/naimisharanya.webp',
    pos: 'object-center',
  },
  '/lucknow-airport-taxi': {
    src: '/brand/hero-lucknow-bright.webp',
    pos: 'object-[72%_52%]',
  },
  '/tempo-traveller-lucknow': {
    src: '/assets/destinations/up.webp',
    pos: 'object-center',
  },
}

export default function ServiceLandingPage({
  badge,
  title,
  subtitle,
  routeMeta,
  startingPrice,
  priceUnit,
  highlights = [],
  fares = [],
  faqs = [],
  waMessage,
  currentPath,
}) {
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sktourandtravel.in'
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: title, item: `${SITE_URL}${currentPath || ''}` },
    ],
  }

  const faqJsonLd =
    faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        }
      : null

  return (
    <div className="min-h-screen bg-ivory text-graphite">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      )}
      {/* Brand Header */}
      <header className="sticky top-0 z-40 border-b border-[#ddd0c0] bg-[#f8f1e9]/95 text-[#172b42] backdrop-blur-md">
        <div className="container flex h-[68px] items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 py-1" aria-label={site.name}>
            <img
              src="/brand/sk-mark-transparent.png"
              alt={site.name}
              className="h-8 w-auto object-contain sm:h-9"
            />
            <span className="font-hero text-base font-bold tracking-tight text-[#172b42]">
              SK Tour &amp; Travel
            </span>
          </Link>
          <div className="flex items-center gap-2.5">
            <Link
              href="/#booking"
              className="hidden rounded-full border border-[#ddd0c0] px-4 py-2 text-xs font-semibold text-[#172b42] transition hover:border-[#f47724] hover:text-[#f47724] sm:inline-flex"
            >
              ← Home
            </Link>
            <a
              href={`tel:${site.phone}`}
              className="rounded-full bg-[#f47724] px-4 py-2 text-xs font-bold tracking-wide text-white shadow-sm transition hover:bg-[#d96416]"
            >
              Call {site.phone.replace('+91', '')}
            </a>
          </div>
        </div>
      </header>

      {/* Hero Band — clean editorial split with sharp un-blurred photograph */}
      <section className="overflow-hidden border-b border-[#ddd0c0] bg-[#f8f1e9] py-12 text-[#172b42] sm:py-16">
        <div className="container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-[#77736d]">
              <Link href="/" className="hover:text-[#f47724] hover:underline">Home</Link>
              <span aria-hidden="true">›</span>
              <span className="truncate font-semibold text-[#172b42]">{badge}</span>
            </nav>
            <span className="inline-block rounded-full bg-[#f47724] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {badge}
            </span>
            <h1 className="mt-4 max-w-2xl font-hero text-3xl font-bold leading-tight tracking-[-0.02em] text-[#172b42] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#77736d] sm:text-base">{subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="rounded-2xl border border-[#ddd0c0] bg-white px-5 py-3 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#f47724]">Starting From</p>
                <p className="font-body text-2xl font-extrabold text-[#172b42] tabular-nums sm:text-3xl">
                  {startingPrice}{' '}
                  <span className="text-xs font-medium text-[#77736d]">{priceUnit}</span>
                </p>
              </div>
              {routeMeta && (
                <div className="rounded-2xl border border-[#ddd0c0] bg-[#ede0d1] px-5 py-3 text-sm">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#77736d]">Route Info</p>
                  <p className="font-semibold text-[#172b42]">{routeMeta}</p>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={wa(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa rounded-full px-6 font-body text-sm font-bold tracking-wide"
              >
                Book on WhatsApp
              </a>
              <a
                href={`tel:${site.phone}`}
                className="btn-cta rounded-full px-6 font-body text-sm font-bold tracking-wide"
              >
                Call {site.phone}
              </a>
              <Link
                href={SERVICE_PREFILL_URLS[currentPath] || '/#booking'}
                className="btn rounded-full border border-[#ddd0c0] bg-white px-6 text-sm font-bold text-[#172b42] shadow-sm transition hover:border-[#f47724] hover:text-[#f47724]"
              >
                Estimate &amp; Book →
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#ddd0c0] bg-white shadow-[0_18px_42px_-20px_rgba(23,43,66,0.2)] lg:col-span-5">
            <img
              src={(SERVICE_HERO_IMAGES[currentPath] && SERVICE_HERO_IMAGES[currentPath].src) || '/brand/hero-lucknow-bright.webp'}
              alt={title}
              className={`aspect-[16/10] w-full object-cover ${(SERVICE_HERO_IMAGES[currentPath] && SERVICE_HERO_IMAGES[currentPath].pos) || 'object-[72%_52%]'}`}
            />
          </div>
        </div>
      </section>

      {/* Highlights & Fare Table */}
      <main className="container py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="h-sec">Key Service Highlights</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="glass-card flex items-start gap-3 rounded-xl p-4 text-sm font-medium text-graphite"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-[11px] font-bold text-white">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {fares.length > 0 && (
              <div className="mt-10">
                <h2 className="h-sec">Vehicle Options &amp; Fares</h2>
                <div className="glass-card mt-5 overflow-hidden rounded-2xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-navy text-xs uppercase tracking-wider text-white">
                        <tr>
                          <th className="px-4 py-3">Vehicle</th>
                          <th className="px-4 py-3">Capacity</th>
                          <th className="px-4 py-3">Rate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {fares.map(([veh, cap, rate]) => (
                          <tr key={veh} className="hover:bg-paper/60">
                            <td className="px-4 py-3 font-bold text-navy">{veh}</td>
                            <td className="px-4 py-3 text-[#77736d]">{cap}</td>
                            <td className="px-4 py-3 font-bold text-brand">{rate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {faqs.length > 0 && (
              <div className="mt-10">
                <h2 className="h-sec">Frequently Asked Questions</h2>
                <div className="mt-5 space-y-3">
                  {faqs.map(([q, a]) => (
                    <div key={q} className="glass-card rounded-xl p-4">
                      <h3 className="font-bold text-navy">{q}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#77736d]">{a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="glass-dark rounded-2xl p-6 text-white">
              <p className="font-hero text-xl font-bold text-gold">Official Booking Desk</p>
              <p className="mt-2 text-sm text-white/85">{site.address}</p>
              <p className="mt-3 text-sm">
                <b>Phone:</b>{' '}
                <a href={`tel:${site.phone}`} className="underline">
                  {site.phone}
                </a>
              </p>
              <p className="mt-1 break-all text-sm">
                <b>Email:</b>{' '}
                <a
                  href={mailto(`Inquiry: ${title}`, waMessage)}
                  className="underline hover:text-gold"
                >
                  {site.email}
                </a>
              </p>
              <a
                href={wa(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta mt-5 w-full rounded-full font-body text-sm font-bold tracking-wide"
              >
                Get Instant Quote
              </a>
            </div>

            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-hero text-base font-bold uppercase text-navy">
                Standard Billing Terms
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#77736d]">
                {billingTerms.map((term) => (
                  <li key={term} className="flex gap-2">
                    <span className="text-gold">•</span>
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-hero text-base font-bold uppercase text-navy">
                Popular Services
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {RELATED_LINKS.filter(([, href]) => href !== currentPath).map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="font-semibold text-brand transition hover:text-gold hover:underline"
                    >
                      {label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t border-[#ddd0c0] bg-[#ede0d1] py-7 text-center text-xs text-[#77736d]">
        <p>
          © 2026 {site.name} · {site.address} · {site.phone}
        </p>
      </footer>
      <Mascot />
    </div>
  )
}
