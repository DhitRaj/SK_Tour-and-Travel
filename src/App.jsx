'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import dynamic from 'next/dynamic'
import { site, wa, nav, offer } from './data/site'
import Hero from './components/Hero'
import { Fleet, Packages } from './components/Cards'
import { Gallery, Why, Reviews, Faq } from './components/Blocks'
import { Contact, Footer } from './components/Footer'
import IntroSplash from './components/IntroSplash'

const RoadTrip = dynamic(() => import('./components/RoadTrip'), {
  ssr: false,
  loading: () => (
    <section
      aria-busy="true"
      aria-label="Loading interactive route map"
      className="relative flex h-[60vh] flex-col items-center justify-between overflow-hidden bg-paper px-4 py-8"
    >
      <div className="w-[min(94%,580px)] rounded-2xl border border-line bg-white/80 p-4 shadow-sm">
        <div className="sk-shimmer h-3 w-full rounded-full" />
        <div className="mt-3 flex justify-between gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="sk-shimmer h-3 w-14 rounded-full" />
          ))}
        </div>
      </div>
      <div className="w-[min(92%,520px)] space-y-3 rounded-2xl border border-line bg-white/85 p-5 shadow-md">
        <div className="flex justify-between">
          <div className="sk-shimmer h-4 w-28 rounded-full" />
          <div className="sk-shimmer h-4 w-20 rounded-full" />
        </div>
        <div className="sk-shimmer h-6 w-3/4 rounded-md" />
        <div className="sk-shimmer h-3.5 w-2/3 rounded-full" />
      </div>
      <div className="sk-shimmer h-10 w-full max-w-4xl rounded-full opacity-60" />
    </section>
  ),
})

const Mascot = dynamic(() => import('./components/Mascot'), {
  ssr: false,
})

export default function App() {
  const [showOffer, setShowOffer] = useState(false)
  const [act, setAct] = useState('home')
  const [menu, setMenu] = useState(false)
  const closeOffer = useCallback(() => setShowOffer(false), [])
  const progressRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const updateProgress = () => {
      raf = 0
      const el = progressRef.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.transform = `scaleX(${ratio.toFixed(4)})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    updateProgress()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const scrollToSection = useCallback((e, hash) => {
    if (e) e.preventDefault()
    setMenu(false)
    const id = hash.replace('#', '') || 'home'
    setAct(id)

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      if (window.location.hash || window.location.search.includes('section=')) {
        const url = new URL(window.location.href)
        url.searchParams.delete('section')
        url.hash = ''
        window.history.replaceState(null, '', `${url.pathname}${url.search}`)
      }
      return
    }

    const el = document.getElementById(id)
    if (el) {
      const headerEl = document.querySelector('header')
      const offset = (headerEl ? headerEl.getBoundingClientRect().height : 74) + 12
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
      if (window.location.hash || window.location.search.includes('section=')) {
        const url = new URL(window.location.href)
        url.searchParams.delete('section')
        url.hash = ''
        window.history.replaceState(null, '', `${url.pathname}${url.search}`)
      }
    }
  }, [])

  // Support shareable query-param links like /?section=fleet on initial load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const section = params.get('section')
    if (!section) return
    const timer = setTimeout(() => {
      const el = document.getElementById(section)
      if (!el) return
      const headerEl = document.querySelector('header')
      const offset = (headerEl ? headerEl.getBoundingClientRect().height : 74) + 12
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      setAct(section)
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }, 150)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const ids = nav.map(([, h]) => h.slice(1)).filter((id) => id !== 'booking')
    let spyRaf = 0
    const updateActive = () => {
      spyRaf = 0
      if (window.scrollY < 160) {
        setAct('home')
        return
      }
      const probeY = window.innerHeight * 0.38
      let matched = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matched = id
          break
        }
        if (rect.top <= probeY) matched = id
      }
      setAct(matched)
    }
    const onScroll = () => {
      if (!spyRaf) spyRaf = requestAnimationFrame(updateActive)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    updateActive()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(spyRaf)
    }
  }, [])

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setMenu(false)
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [])

  // Lock background scroll while mobile hamburger menu is open
  useEffect(() => {
    if (!menu) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [menu])

  return (
    <>
      <IntroSplash />
      {showOffer && <OfferModal onClose={closeOffer} />}

      <div className="hidden bg-navy text-xs text-white/90 md:block">
        <div className="container flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1.5 sm:gap-x-6">
          <div className="flex flex-wrap gap-x-5">
            <a href={`tel:${site.phone}`} className="hover:text-gold">{site.phone}</a>
            {site.phone2 && (
              <a href={`tel:${site.phone2}`} className="hidden hover:text-gold sm:inline">
                {site.phone2}
              </a>
            )}
            <a
              href={wa('Hello, I want to inquire about cab booking')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline"
            >
              WhatsApp Available
            </a>
          </div>
          <span className="hidden text-white/75 lg:block">{site.tagline}</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowOffer(true)}
              className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold text-navy transition hover:brightness-105"
            >
              10% OFF Offer
            </button>
            <a href={site.google} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
              <b className="text-gold">★ {site.rating}</b> on Google
            </a>
          </div>
        </div>
      </div>

      <header
        className="sticky top-0 z-40 border-b border-gold/30 text-white shadow-[0_6px_24px_rgba(23,59,94,.22)] backdrop-blur-md"
        style={{ background: 'linear-gradient(90deg, #102a44 0%, #173b5e 52%, #1d4b75 100%)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
        >
          <div
            ref={progressRef}
            className="h-full origin-left bg-gradient-to-r from-navy via-gold to-[#f0d896] will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        <div className="container relative flex h-[74px] items-center justify-between gap-2 lg:gap-4">
          {/* Mobile & Tablet Left Quick Actions: Call + WhatsApp */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <a
              href={`tel:${site.phone}`}
              aria-label={`Call ${site.name}`}
              title={`Call ${site.phone}`}
              className="grid h-9 w-9 place-items-center rounded-md border border-white/25 bg-white/10 text-white transition hover:bg-gold hover:text-navy"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.22 2.21z" />
              </svg>
            </a>
            <a
              href={wa('Namaste *SK TOUR & TRAVEL*,\nI want to inquire about cab booking.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
              className="grid h-9 w-9 place-items-center rounded-md bg-[#15803d] text-white transition hover:bg-[#166534]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.5-4.1-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.4.2.5.7 1.8.8 1.9.1.1.1.3 0 .4l-.3.4c-.1.2-.3.3-.1.6.1.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.7-.9c.2-.2.3-.2.6-.1l1.7.8c.2.1.4.2.5.3.1.2.1.7-.1 1.2z" />
              </svg>
            </a>
          </div>

          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="absolute left-1/2 flex shrink-0 -translate-x-1/2 items-center py-1 lg:static lg:translate-x-0"
            aria-label={site.name}
          >
            <img
              src="/brand/logo-transparent.png"
              alt={`${site.name} — ${site.tagline}`}
              className="h-12 w-auto object-contain sm:h-14 lg:h-[54px]"
            />
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-4 text-[13px] font-medium lg:flex xl:gap-6">
            {nav.map(([l, h]) => {
              const active = act === h.slice(1)
              return (
                <a
                  key={h}
                  href={h}
                  onClick={(e) => scrollToSection(e, h)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 transition-colors ${active
                    ? 'font-semibold text-gold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-gold'
                    : 'text-white/85 hover:text-white'
                    }`}
                >
                  {l}
                </a>
              )
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3 lg:ml-0">
            <a
              href="#booking"
              onClick={(e) => scrollToSection(e, '#booking')}
              className="hidden rounded-md bg-gold px-5 py-2 font-hero text-xs font-bold uppercase tracking-wider text-navy transition hover:brightness-105 sm:inline-flex"
            >
              Book a Cab
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-md border border-white/25 text-white lg:hidden"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                {menu ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
          className="fixed inset-0 z-50 flex flex-col bg-[#102a44] text-white lg:hidden"
        >
          {/* Drawer Header locked at very top with centered larger logo + close × */}
          <div
            className="relative flex h-[74px] shrink-0 items-center justify-end border-b border-gold/30 px-4 sm:px-6"
            style={{ background: 'linear-gradient(90deg, #102a44 0%, #173b5e 52%, #1d4b75 100%)' }}
          >
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, '#home')}
              className="absolute left-1/2 flex shrink-0 -translate-x-1/2 items-center py-1"
              aria-label={site.name}
            >
              <img
                src="/brand/logo-transparent.png"
                alt={`${site.name} — ${site.tagline}`}
                className="h-14 w-auto object-contain sm:h-[58px]"
              />
            </a>
            <button
              type="button"
              onClick={() => setMenu(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-md border border-white/25 text-white transition hover:bg-white/10"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Scrollable Nav Links */}
          <nav aria-label="Mobile navigation" className="container flex-1 divide-y divide-white/10 overflow-y-auto py-1.5">
            {nav.map(([l, h]) => {
              const active = act === h.slice(1)
              return (
                <a
                  key={h}
                  href={h}
                  onClick={(e) => scrollToSection(e, h)}
                  className={`flex items-center justify-between py-2.5 text-[15px] font-medium transition ${
                    active ? 'font-semibold text-gold' : 'text-white/90 hover:text-gold'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-gold" />}
                    {l}
                  </span>
                  <span className="text-base text-gold/80">›</span>
                </a>
              )
            })}
          </nav>

          {/* Bottom CTA Buttons */}
          <div className="container shrink-0 space-y-2 border-t border-white/10 pb-6 pt-3.5">
            <button
              type="button"
              onClick={() => {
                setMenu(false)
                setShowOffer(true)
              }}
              className="w-full rounded-lg border border-gold/50 bg-gold/15 py-2 text-xs font-bold uppercase tracking-wider text-gold transition hover:bg-gold/25"
            >
              ★ Flat 10% OFF Outstation Offer
            </button>
            <a
              href="#booking"
              onClick={(e) => scrollToSection(e, '#booking')}
              className="btn-cta w-full py-2.5 font-hero text-sm font-bold uppercase tracking-wider"
            >
              Book Now
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${site.phone}`}
                className="btn rounded-lg border border-white/20 bg-white/10 py-2.5 text-xs font-semibold text-white hover:bg-white/15"
              >
                Call Us
              </a>
              <a
                href={wa('Namaste *SK TOUR & TRAVEL*,\nI want to book a cab in Lucknow.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa rounded-lg py-2.5 text-xs font-semibold"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      <main>
        <Hero />
        <Fleet />
        <Packages />
        <RoadTrip />
        <Gallery />
        <Why />
        <Reviews />
        <Faq />
        <Contact />
      </main>

      <div className="bg-[#102a44] pb-14 sm:pb-0">
        <Footer />
      </div>
      <Mascot />

      {/* Mobile Sticky Bottom Conversion Bar (Call | WhatsApp | Guide) */}
      <nav
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 gap-1.5 border-t border-gold/40 bg-navy/95 px-2.5 py-2 shadow-[0_-6px_20px_rgba(16,42,68,0.28)] backdrop-blur-md sm:hidden"
      >
        <a
          href={`tel:${site.phone}`}
          className="flex min-h-[40px] items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-white transition active:scale-95"
        >
          Call Now
        </a>
        <a
          href={wa('Namaste *SK TOUR & TRAVEL*,\nI want to book a cab in Lucknow. Please share details.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[40px] items-center justify-center rounded-lg bg-[#15803d] text-xs font-bold text-white transition active:scale-95"
        >
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('sk-open-guide', { detail: 'guide' }))}
          className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-gold text-xs font-bold text-navy transition active:scale-95"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-700" />
          Guide
        </button>
      </nav>
    </>
  )
}

function OfferModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const k = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', k)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="offer-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl bg-card shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close offer"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-red-600 text-xl text-white shadow-lg hover:bg-red-700"
        >
          ×
        </button>
        <div className="bg-navy px-6 pb-6 pt-8 text-center text-white">
          <img
            src="/brand/logo-transparent.png"
            alt={`${site.name} — ${site.tagline}`}
            className="mx-auto mb-4 h-24 w-auto object-contain"
          />
          <span className="inline-block rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            {offer.badge}
          </span>
          <h2
            id="offer-title"
            className="mt-3 font-hero text-2xl font-extrabold leading-tight text-white sm:text-3xl"
          >
            Welcome to {site.name}
          </h2>
          <p className="mx-auto mt-1.5 text-sm text-white/75">{offer.sub}</p>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4 rounded-xl border border-dashed border-gold/70 bg-paper p-4">
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="var(--cta)"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11a2 2 0 012 2v4a1 1 0 01-1 1h-1a2 2 0 01-4 0H9a2 2 0 01-4 0H4a1 1 0 01-1-1v-4a2 2 0 012-2zm2.2 0h9.6l-1-3H8.2l-1 3zM7 14.5a1 1 0 100 2 1 1 0 000-2zm10 0a1 1 0 100 2 1 1 0 000-2z" />
            </svg>
            <div>
              <p className="font-bold text-ink">{offer.title}</p>
              <p className="mt-1 text-sm text-slate-600">{offer.note}</p>
            </div>
          </div>
          <ul className="my-5 space-y-2.5 text-[15px]">
            {offer.points.map((x) => (
              <li key={x} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-[11px] font-bold text-navy">
                  ✓
                </span>
                {x}
              </li>
            ))}
          </ul>
          <div className="grid gap-3">
            <a
              href={wa('Hi, I saw your website special offer. I want to book a cab.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa rounded-xl py-3.5 text-sm sm:text-base"
            >
              Chat on WhatsApp ({site.phone})
            </a>
            <a
              href={`tel:${site.phone}`}
              className="btn rounded-xl bg-ink py-3.5 text-sm text-white hover:brightness-125 sm:text-base"
            >
              Call Instantly: {site.phone}
            </a>
            {site.phone2 && (
              <a
                href={`tel:${site.phone2}`}
                className="btn rounded-xl bg-ink py-3.5 text-sm text-white hover:brightness-125 sm:text-base"
              >
                Call Instantly: {site.phone2}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
