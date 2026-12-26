'use client'

import { site, wa, nav } from '../data/site'

export default function Header({
  act,
  menu,
  setMenu,
  progressRef,
  scrollToSection,
  onOpenOffer,
}) {
  return (
    <>
      <div
        className="hidden border-b border-[#ddd0c0] text-xs font-medium text-[#172b42] md:block"
        style={{ background: '#ede0d1' }}
      >
        <div className="container flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1.5 sm:gap-x-6">
          <div className="flex flex-wrap items-center gap-x-4">
            <a href={`tel:${site.phone}`} className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-saffron">
              <svg className="h-3.5 w-3.5 text-navy" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.22 2.21z" />
              </svg>
              {site.phone}
            </a>
            {site.phone2 && (
              <a href={`tel:${site.phone2}`} className="hidden text-navy/75 hover:text-saffron sm:inline">
                {site.phone2}
              </a>
            )}
            <span className="h-3.5 w-px bg-navy/20" aria-hidden="true" />
            <a
              href={wa('Hello, I want to inquire about cab booking')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 hover:underline"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              WhatsApp Available
            </a>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="hidden font-medium italic text-navy/80 lg:block">{site.tagline}</span>
            <span className="hidden h-3.5 w-px bg-navy/20 lg:block" aria-hidden="true" />
            <button
              type="button"
              onClick={onOpenOffer}
              className="rounded-full bg-[#f47724] px-3 py-0.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#d96416]"
            >
              10% OFF Offer
            </button>
            <span className="h-3.5 w-px bg-navy/20" aria-hidden="true" />
            <a href={site.google} target="_blank" rel="noopener noreferrer" className="font-bold text-navy hover:text-saffron">
              <b className="text-[#f59e0b]">★</b> {site.rating}/5
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#ddd0c0] bg-[#f8f1e9]/95 text-[#172b42] backdrop-blur-md">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
        >
          <div
            ref={progressRef}
            className="h-full origin-left bg-gradient-to-r from-[#172b42] via-[#f47724] to-[#f47724] will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        <div className="container relative flex h-[64px] items-center justify-between gap-2 lg:gap-4">
          {/* Mobile & Tablet Left Quick Actions: Call + WhatsApp */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <a
              href={`tel:${site.phone}`}
              aria-label={`Call ${site.name}`}
              title={`Call ${site.phone}`}
              className="grid h-9 w-9 place-items-center rounded-full border border-navy/15 bg-white text-navy shadow-sm transition hover:bg-saffron hover:text-white"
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
              className="grid h-9 w-9 place-items-center rounded-full bg-[#15803d] text-white shadow-sm transition hover:bg-[#166534]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.5-4.1-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.4.2.5.7 1.8.8 1.9.1.1.1.3 0 .4l-.3.4c-.1.2-.3.3-.1.6.1.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.7-.9c.2-.2.3-.2.6-.1l1.7.8c.2.1.4.2.5.3.1.2.1.7-.1 1.2z" />
              </svg>
            </a>
          </div>

          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="absolute left-1/2 flex shrink-0 -translate-x-1/2 items-center gap-2.5 py-1 lg:static lg:translate-x-0"
            aria-label={site.name}
          >
            <img
              src="/brand/sk-mark-transparent.png"
              alt={site.name}
              className="h-9 w-auto object-contain sm:h-10"
            />
            <div className="hidden leading-tight sm:block">
              <span className="block font-hero text-base font-bold tracking-tight text-[#172b42] lg:text-[17px]">
                SK Tour &amp; Travel
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#77736d]">
                Explore More · Travel Better
              </span>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-4 text-[13px] font-semibold lg:flex xl:gap-6">
            {nav.map(([l, h]) => {
              const active = act === h.slice(1)
              return (
                <a
                  key={h}
                  href={h}
                  onClick={(e) => scrollToSection(e, h)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 transition-colors ${active
                    ? 'font-bold text-[#f47724] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#f47724]'
                    : 'text-[#172b42] hover:text-[#f47724]'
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
              className="hidden items-center gap-1.5 rounded-full bg-[#f47724] px-5 py-2 font-body text-xs font-bold tracking-wide text-white shadow-[0_8px_18px_-6px_rgba(244,119,36,0.45)] transition hover:bg-[#d96416] sm:inline-flex"
            >
              <span>Book a Cab</span>
              <span aria-hidden="true">→</span>
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-navy/20 bg-white text-navy shadow-sm lg:hidden"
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
          className="fixed inset-0 z-50 flex flex-col bg-[#172b42] text-white lg:hidden"
        >
          {/* Drawer Header locked at very top with centered larger logo + close × */}
          <div
            className="relative flex h-[74px] shrink-0 items-center justify-end border-b border-[#f47724]/30 px-4 sm:px-6"
            style={{ background: 'linear-gradient(90deg, #172b42 0%, #1e3550 52%, #24405f 100%)' }}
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
                onOpenOffer()
              }}
              className="w-full rounded-lg border border-gold/50 bg-gold/15 py-2 text-xs font-bold uppercase tracking-wider text-gold transition hover:bg-gold/25"
            >
              ★ Flat 10% OFF Outstation Offer
            </button>
            <a
              href="#booking"
              onClick={(e) => scrollToSection(e, '#booking')}
              className="btn-cta w-full rounded-full py-2.5 font-body text-sm font-bold tracking-wide"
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
    </>
  )
}
