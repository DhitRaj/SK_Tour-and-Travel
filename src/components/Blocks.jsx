'use client'

import { useEffect, useState } from 'react'
import { areas, gallery, reviews, site, wa, why } from '../data/site'
import { SecHead } from './Cards'

// Exact 4x3 = 12 cells on desktop (md:grid-cols-4) & 2x4 on mobile — zero orphan rows!
const SPANS = [
  'md:col-span-2 md:row-span-2', // g1 (4 cells)
  '',                            // g2 (1 cell)
  '',                            // g3 (1 cell)
  '',                            // g4 (1 cell)
  '',                            // g5 (1 cell)
  '',                            // g6 (1 cell)
  '',                            // g7 (1 cell)
  'md:col-span-2',               // g8 — Luxury Bus wide finale (2 cells)
]

const FAQS = [
  [
    'Are tolls, parking & state tax included in the fare?',
    'For package tours like Ayodhya Same-Day Return, tolls and parking are clearly mentioned. For per-km outstation trips, tolls and parking are charged at actuals with receipts — zero hidden markups.',
  ],
  [
    'How does Lucknow Airport pickup & waiting work?',
    'Our chauffeurs reach Amausi Airport (LKO) 15 minutes before pickup time and track flight delays smoothly. Flat ₹799* (Sedan) covers one-way pickup or drop within Lucknow city (up to 25 km) with 30 min free waiting. Airport parking fee is extra at actuals.',
  ],
  [
    'Is night driving safe & are there extra night charges?',
    'Yes, all vehicles are GPS-enabled with police-verified chauffeurs. A standard driver night charge of ₹300 per night applies when driving or halting after 10:00 PM (until 6:00 AM), plus toll tax & parking at actuals.',
  ],
  [
    'Can senior citizens comfortably do Ayodhya / Prayagraj same-day?',
    'Absolutely! We plan gentle breaks, drop close to VIP/wheelchair entry gates where permitted, and recommend Ertiga or Innova Crysta for extra legroom and smooth suspension.',
  ],
  [
    'What are your minimum km & garage billing rules?',
    'Time & distance are calculated from our LDA Colony, Kanpur Road garage. Outstation trips have a minimum billing of 250 km per day, and local duty is charged full-day (8 hrs / 80 km) after 6 hrs / 60 km.',
  ],
  [
    'How do I cancel or reschedule a booking?',
    'Just call or message us on WhatsApp with your booking reference ID. Date/time reschedules are handled flexibly with zero hassle.',
  ],
]

export function Gallery() {
  const [activeIdx, setActiveIdx] = useState(-1)

  useEffect(() => {
    if (activeIdx < 0) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(-1)
      else if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % gallery.length)
      else if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + gallery.length) % gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [activeIdx])

  return (
    <section id="gallery" className="section">
      <div className="container">
        <SecHead
          title="On the road"
          sub="Real photos from our fleet and pilgrimage trips. Tap any photo to enlarge."
          right={
            <a href="#contact" className="font-semibold text-brand underline">
              Request live fleet photos
            </a>
          }
        />
        <div className="grid auto-rows-[130px] grid-cols-2 gap-2.5 sm:auto-rows-[155px] sm:gap-3 md:auto-rows-[170px] md:grid-cols-4">
          {gallery.map((g, i) => (
            <button
              key={g}
              type="button"
              onClick={() => setActiveIdx(i)}
              aria-label={`Open gallery photo ${i + 1}`}
              className={`group relative overflow-hidden rounded-xl bg-paper text-left focus:outline-none focus:ring-2 focus:ring-brand ${SPANS[i]}`}
            >
              <img
                src={`/assets/gallery/${g}.svg`}
                alt={`${site.name} journey photo ${i + 1}`}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <span className="pointer-events-none absolute inset-0 bg-ink/0 transition group-hover:bg-ink/20" />
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Gallery Lightbox */}
      {activeIdx >= 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo viewer"
          onClick={() => setActiveIdx(-1)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setActiveIdx(-1)}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-2xl text-white transition hover:bg-white/30"
          >
            ×
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl items-center justify-center"
          >
            <button
              type="button"
              onClick={() => setActiveIdx((activeIdx - 1 + gallery.length) % gallery.length)}
              aria-label="Previous photo"
              className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-2xl text-white shadow-lg transition hover:bg-brand sm:left-4"
            >
              ‹
            </button>

            <img
              src={`/assets/gallery/${gallery[activeIdx]}.svg`}
              alt={`${site.name} journey photo ${activeIdx + 1}`}
              className="max-h-[76vh] w-auto rounded-2xl object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={() => setActiveIdx((activeIdx + 1) % gallery.length)}
              aria-label="Next photo"
              className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-2xl text-white shadow-lg transition hover:bg-brand sm:right-4"
            >
              ›
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/90"
          >
            <span className="rounded-full bg-white/10 px-3 py-1 font-semibold">
              {activeIdx + 1} / {gallery.length}
            </span>
            <a
              href={wa(
                'Namaste *SK TOUR & TRAVEL*,\nI saw your fleet & trip gallery and want to book a cab.\nPlease share rates & availability.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta px-5 py-2 font-hero text-base font-bold uppercase"
            >
              Book This Ride
            </a>
          </div>
        </div>
      )}
    </section>
  )
}

export function Why() {
  return (
    <section id="why-us" className="section bg-ink text-white">
      <div className="container">
        <h2 className="h-sec !text-white">Why travellers book with {site.name}</h2>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {why.map(([t, d]) => (
            <div key={t} className="flex gap-4 border-t border-white/15 pt-5">
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-sm font-bold text-navy">
                ✓
              </span>
              <div>
                <h3 className="font-hero text-xl font-bold sm:text-2xl">{t}</h3>
                <p className="mt-1 text-sm text-white/70">{d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="glass-dark mt-14 rounded-2xl p-6">
          <p className="font-semibold">Areas we serve in Lucknow</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {areas.map((a) => (
              <span
                key={a}
                className="rounded-full border border-white/20 px-3 py-1 text-xs"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Reviews() {
  const [lead, ...rest] = reviews
  const Author = ({ r, dark }) => (
    <figcaption className="flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-gold font-bold text-navy">
        {r.i}
      </span>
      <span>
        <b className="block">{r.n}</b>
        <span className={`text-xs ${dark ? 'text-white/70' : 'text-slate-600'}`}>
          {r.m}
        </span>
      </span>
    </figcaption>
  )

  return (
    <section id="reviews" className="section">
      <div className="container">
        <SecHead
          title="Verified Google Reviews"
          sub={`Rated ${site.rating} by real passengers on Google Maps.`}
          right={
            <div className="flex flex-wrap gap-2">
              <a
                href={site.google}
                target="_blank"
                rel="noopener noreferrer"
                className="btn rounded-md border border-brand px-4 text-brand hover:bg-brand hover:text-white"
              >
                Read on Google Maps ↗
              </a>
              <a
                href={site.googleReview}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta px-4"
              >
                Write a Review ★
              </a>
            </div>
          }
        />

        <div className="glass-card mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-paper font-hero text-2xl font-extrabold text-brand shadow-inner">
              G
            </div>
            <div>
              <p className="font-hero text-3xl font-extrabold leading-none text-ink">
                <span className="text-[var(--cta)]">★</span> {site.rating} on Google
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Check real passenger photos, ratings &amp; feedback directly on our Google Maps profile.
              </p>
            </div>
          </div>
          <a
            href={site.google}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta px-6 font-hero text-lg font-bold uppercase"
          >
            Open Google Reviews
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <figure
            className="flex flex-col justify-between rounded-2xl p-6 text-white sm:p-8 lg:col-span-3"
            style={{
              background: 'linear-gradient(135deg, var(--hero-from), var(--hero-to))',
            }}
          >
            <div>
              <p className="text-[var(--cta)]">★★★★★</p>
              <blockquote className="mt-3 font-hero text-xl font-bold leading-snug sm:text-3xl lg:text-4xl">
                “{lead.t}”
              </blockquote>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <Author r={lead} dark />
              <a
                href={site.google}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-white/90 underline hover:text-white"
              >
                View on Google Maps ↗
              </a>
            </div>
          </figure>
          <div className="grid gap-6 lg:col-span-2">
            {rest.map((r) => (
              <figure key={r.n} className="glass-card rounded-2xl p-6">
                <p className="text-sm text-[var(--cta)]">★★★★★</p>
                <blockquote className="my-2 text-sm">“{r.t}”</blockquote>
                <Author r={r} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" className="section bg-cream pt-4">
      <div className="container max-w-3xl">
        <SecHead
          title="Common Questions"
          sub="Clear answers about fares, tolls, airport transfers & outstation tours."
        />
        <div className="space-y-3">
          {FAQS.map(([q, a], i) => {
            const open = openIdx === i
            return (
              <div
                key={q}
                className={`glass-card overflow-hidden rounded-2xl transition ${
                  open ? 'border-gold/60' : ''
                }`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIdx(open ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-bold text-ink sm:text-base">{q}</span>
                  <span
                    aria-hidden="true"
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-paper text-sm font-bold text-brand transition-transform duration-200 ${
                      open ? 'rotate-45 bg-brand text-white' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                {open && (
                  <p className="border-t border-line/60 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600">
                    {a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
