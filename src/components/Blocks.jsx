'use client'

import { useEffect, useState } from 'react'
import { areas, reviews, site, wa, why } from '../data/site'
import { SecHead } from './Cards'

// Exact 4x3 = 12 cells on desktop (md:grid-cols-4) & 2x5 = 10 cells on mobile — zero orphan rows!
const SPANS = [
  'col-span-2 md:col-span-2 md:row-span-2', // g1 (2 mobile / 4 desktop)
  '',                                       // g2 (1 cell)
  '',                                       // g3 (1 cell)
  '',                                       // g4 (1 cell)
  '',                                       // g5 (1 cell)
  '',                                       // g6 (1 cell)
  '',                                       // g7 (1 cell)
  'col-span-2 md:col-span-2',               // g8 — wide finale (2 mobile / 2 desktop)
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

const GALLERY_PHOTOS = [
  { src: '/assets/destinations/ayodhya.webp', alt: 'Ayodhya Shri Ram Mandir at golden hour' },
  { src: '/assets/destinations/varanasi.webp', alt: 'Varanasi Dashashwamedh Ghat Ganga Aarti' },
  { src: '/assets/destinations/lucknow.webp', alt: 'Lucknow Bara Imambara heritage domes' },
  { src: '/assets/destinations/prayagraj.webp', alt: 'Prayagraj Triveni Sangam sunrise boats' },
  { src: '/assets/destinations/naimisharanya.webp', alt: 'Naimisharanya Chakra Teerth morning light' },
  { src: '/brand/hero-bara-imambara.webp', alt: 'Bara Imambara courtyard arches in Lucknow' },
  { src: '/brand/hero-lucknow-bright.webp', alt: 'Rumi Darwaza Lucknow with executive white sedan' },
  { src: '/assets/destinations/up.webp', alt: 'Scenic Uttar Pradesh expressway at sunrise' },
]

export function Gallery() {
  const [activeIdx, setActiveIdx] = useState(-1)
  const [touchStartX, setTouchStartX] = useState(null)

  const handleTouchStart = (e) => setTouchStartX(e.touches[0].clientX)
  const handleTouchEnd = (e) => {
    if (touchStartX === null) return
    const delta = e.changedTouches[0].clientX - touchStartX
    if (delta > 50) setActiveIdx((i) => (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
    else if (delta < -50) setActiveIdx((i) => (i + 1) % GALLERY_PHOTOS.length)
    setTouchStartX(null)
  }

  useEffect(() => {
    if (activeIdx < 0) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(-1)
      else if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % GALLERY_PHOTOS.length)
      else if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [activeIdx])

  return (
    <section id="gallery" className="section bg-[#f8f1e9]">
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
        <div className="grid auto-rows-[140px] grid-cols-2 gap-2.5 sm:auto-rows-[160px] sm:gap-3 md:auto-rows-[175px] md:grid-cols-4">
          {GALLERY_PHOTOS.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIdx(i)}
              aria-label={`Open gallery photo: ${item.alt}`}
              className={`group relative overflow-hidden rounded-2xl bg-[#ede0d1] text-left focus:outline-none focus:ring-2 focus:ring-brand ${SPANS[i]}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Zero resting overlay so photos stay crisp and natural; subtle cue only on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-full bg-[#172b42]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100"
              >
                View ↗
              </span>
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
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex w-full max-w-4xl items-center justify-center touch-pan-y"
          >
            <button
              type="button"
              onClick={() => setActiveIdx((activeIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)}
              aria-label="Previous photo"
              className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-2xl text-white shadow-lg transition hover:bg-brand sm:left-4"
            >
              ‹
            </button>

            <img
              src={GALLERY_PHOTOS[activeIdx].src}
              alt={GALLERY_PHOTOS[activeIdx].alt}
              className="max-h-[76vh] w-auto rounded-2xl object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={() => setActiveIdx((activeIdx + 1) % GALLERY_PHOTOS.length)}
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
              {activeIdx + 1} / {GALLERY_PHOTOS.length}
            </span>
            <a
              href={wa(
                'Namaste *SK TOUR & TRAVEL*,\nI saw your fleet & trip gallery and want to book a cab.\nPlease share rates & availability.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta rounded-full px-6 py-2.5 font-body text-sm font-bold tracking-wide text-white"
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
    <section
      id="why-us"
      className="section relative overflow-hidden text-white"
      style={{
        background: 'linear-gradient(155deg, #172b42 0%, #24405f 100%)',
      }}
    >
      <div className="container">
        <h2 className="h-sec !text-white">Why travellers book with {site.name}</h2>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {why.map(([t, d]) => (
            <div key={t} className="flex gap-4 border-t border-white/15 pt-5">
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-sm font-bold text-white">
                ✓
              </span>
              <div>
                <h3 className="font-hero text-xl font-bold sm:text-2xl">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/85">{d}</p>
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
      <span className="grid h-11 w-11 place-items-center rounded-full bg-gold font-bold text-white">
        {r.i}
      </span>
      <span>
        <b className={`block ${dark ? 'text-white' : 'text-[#172b42]'}`}>{r.n}</b>
        <span className={`text-xs ${dark ? 'text-white/80' : 'text-[#77736d]'}`}>
          {r.m}
        </span>
      </span>
    </figcaption>
  )

  return (
    <section id="reviews" className="section bg-[#ede0d1]">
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
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#ede0d1] font-body text-2xl font-extrabold text-[#172b42]">
              G
            </div>
            <div>
              <p className="font-body text-2xl font-extrabold leading-none text-[#172b42] tabular-nums sm:text-3xl">
                <span className="text-[#f47724]">★</span> {site.rating} on Google
              </p>
              <p className="mt-1 text-sm text-[#77736d]">
                Check real passenger photos, ratings &amp; feedback directly on our Google Maps profile.
              </p>
            </div>
          </div>
          <a
            href={site.google}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta rounded-full px-6 py-3 font-body text-sm font-bold tracking-wide text-white"
          >
            Open Google Reviews →
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <figure
            className="flex flex-col justify-between rounded-2xl p-6 text-white shadow-[0_18px_38px_-18px_rgba(23,43,66,0.38)] sm:p-8 lg:col-span-3"
            style={{
              background: 'linear-gradient(140deg, #172b42 0%, #24405f 100%)',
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
                <p className="text-sm text-[#f47724]">★★★★★</p>
                <blockquote className="my-2.5 text-sm leading-relaxed text-[#172b42]">“{r.t}”</blockquote>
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
    <section id="faq" className="section bg-[#f8f1e9]">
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
                  <p className="border-t border-[#ddd0c0]/70 px-5 pb-4 pt-3 text-sm leading-relaxed text-[#77736d]">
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
