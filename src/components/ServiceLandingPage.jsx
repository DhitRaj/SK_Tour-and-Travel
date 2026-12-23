import Link from 'next/link'
import { billingTerms, mailto, site, wa } from '../data/site'

const RELATED_LINKS = [
  ['Lucknow to Ayodhya Cab', '/lucknow-to-ayodhya-cab'],
  ['Lucknow to Varanasi Cab', '/lucknow-to-varanasi-cab'],
  ['Lucknow to Prayagraj Cab', '/lucknow-to-prayagraj-cab'],
  ['Lucknow to Naimisharanya Cab', '/lucknow-to-naimisharanya-cab'],
  ['Lucknow Airport Taxi', '/lucknow-airport-taxi'],
  ['Tempo Traveller Lucknow', '/tempo-traveller-lucknow'],
]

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
      <header
        className="sticky top-0 z-40 border-b border-gold/30 text-white shadow-md"
        style={{ background: 'linear-gradient(90deg, #102a44 0%, #173b5e 52%, #1d4b75 100%)' }}
      >
        <div className="container flex h-[70px] items-center justify-between gap-3">
          <Link href="/" className="flex items-center py-1" aria-label={site.name}>
            <img
              src="/brand/logo-transparent.png"
              alt={`${site.name} — ${site.tagline}`}
              className="h-11 w-auto object-contain sm:h-12"
            />
          </Link>
          <div className="flex items-center gap-2.5">
            <Link
              href="/#booking"
              className="hidden rounded-md border border-white/25 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10 sm:inline-flex"
            >
              ← Home
            </Link>
            <a
              href={`tel:${site.phone}`}
              className="rounded-md bg-gold px-4 py-2 font-hero text-xs font-bold uppercase tracking-wider text-navy transition hover:brightness-105"
            >
              Call {site.phone.replace('+91', '')}
            </a>
          </div>
        </div>
      </header>

      {/* Hero Band */}
      <section className="bg-navy py-12 text-white sm:py-16">
        <div className="container">
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-white/70">
            <Link href="/" className="hover:text-gold hover:underline">Home</Link>
            <span aria-hidden="true">›</span>
            <span className="truncate text-white/95">{badge}</span>
          </nav>
          <span className="inline-block rounded-full bg-gold px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            {badge}
          </span>
          <h1 className="mt-4 max-w-3xl font-hero text-3xl font-extrabold leading-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/85 sm:text-base">{subtitle}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="rounded-xl border border-gold/40 bg-white/10 px-4 py-2.5">
              <p className="text-[11px] uppercase tracking-wider text-gold">Starting From</p>
              <p className="font-hero text-2xl font-extrabold sm:text-3xl">
                {startingPrice}{' '}
                <span className="text-xs font-normal text-white/75">{priceUnit}</span>
              </p>
            </div>
            {routeMeta && (
              <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm">
                <p className="text-[11px] uppercase tracking-wider text-white/65">Route Info</p>
                <p className="font-semibold text-white">{routeMeta}</p>
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={wa(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa px-6 font-hero text-sm font-bold uppercase tracking-wider"
            >
              Book on WhatsApp
            </a>
            <a
              href={`tel:${site.phone}`}
              className="btn-cta px-6 font-hero text-sm font-bold uppercase tracking-wider"
            >
              Call {site.phone}
            </a>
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
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-[11px] font-bold text-navy">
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
                            <td className="px-4 py-3 text-slate-600">{cap}</td>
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
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{a}</p>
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
                className="btn-cta mt-5 w-full font-hero text-sm font-bold uppercase tracking-wider"
              >
                Get Instant Quote
              </a>
            </div>

            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-hero text-base font-bold uppercase text-navy">
                Standard Billing Terms
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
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

      <footer className="border-t border-line bg-navy py-6 text-center text-xs text-white/80">
        <p>
          © 2026 {site.name} · {site.address} · {site.phone}
        </p>
      </footer>
    </div>
  )
}
