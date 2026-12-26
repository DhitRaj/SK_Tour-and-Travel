'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import dynamic from 'next/dynamic'
import { site, wa, nav, offer } from './data/site'
import Header from './components/Header'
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
    const ids = nav.map(([, h]) => h.slice(1))
    let spyRaf = 0
    const updateActive = () => {
      spyRaf = 0
      if (window.scrollY < 160) {
        setAct('home')
        return
      }
      const headerEl = document.querySelector('header')
      const headerBottom = headerEl ? headerEl.getBoundingClientRect().height : 64
      const probeY = Math.max(headerBottom + 24, window.innerHeight * 0.42)
      let matched = 'home'
      // Do not break early on #home because #booking sits inside <section id="home">
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= probeY) {
          matched = id
        }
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

      <Header
        act={act}
        menu={menu}
        setMenu={setMenu}
        progressRef={progressRef}
        scrollToSection={scrollToSection}
        onOpenOffer={() => setShowOffer(true)}
      />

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

      <div className="bg-[#ede0d1] pb-14 sm:pb-0">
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
          className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-gold text-xs font-bold text-white transition active:scale-95"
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
          <span className="inline-block rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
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
              <p className="mt-1 text-sm text-[#77736d]">{offer.note}</p>
            </div>
          </div>
          <ul className="my-5 space-y-2.5 text-[15px]">
            {offer.points.map((x) => (
              <li key={x} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-[11px] font-bold text-white">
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
