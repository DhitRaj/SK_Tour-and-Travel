'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { DEST_OPTIONS, MIN_OUTSTATION_KM, estimateFare, fleet, packages, site, wa } from '../data/site'
import SelectDropdown from './SelectDropdown'

const POSES = {
  wave: '/assets/mascot/guide-wave.webp',
  point: '/assets/mascot/guide-point.webp',
  map: '/assets/mascot/guide-map.webp',
  cheer: '/assets/mascot/guide-cheer.webp',
}

// Always anchored calmly on the bottom-right corner — distinct pose per section!
const SECTION_ORDER = ['home', 'booking', 'fleet', 'packages', 'roadtrip', 'gallery', 'why-us', 'reviews', 'contact']

const SCENES = {
  home: {
    pose: 'wave',
    say: 'Namaste! Kahan chalna hai? Cab ya tour choose karne ke liye tap karo!',
    cta: 'Plan Trip',
  },
  booking: {
    pose: 'wave',
    say: 'Pickup, drop aur date bharo — turant estimate aur WhatsApp booking!',
    cta: 'Fare Calc',
  },
  fleet: {
    pose: 'point',
    say: '4 se 52 seat tak saari gaadiyan ready hain! Group size batao, best cab batata hoon.',
    cta: 'Match Cab',
  },
  packages: {
    pose: 'map',
    say: 'Ayodhya, Kashi aur Prayagraj — doorstep pickup ke saath best tour plans!',
    cta: 'Route Tips',
  },
  roadtrip: {
    pose: 'point',
    say: 'Scroll karo ya city dot dabao — Lucknow se Varanasi tak 422 km safar dekho!',
    cta: 'Quick Routes',
  },
  gallery: {
    pose: 'cheer',
    say: 'Saaf AC gaadiyan aur time-pe driver — dekho humare safar ki jhalak!',
    cta: 'Book Now',
  },
  'why-us': {
    pose: 'wave',
    say: 'No hidden charges, verified drivers aur 24/7 support — tension-free safar!',
    cta: 'Fare Calc',
  },
  reviews: {
    pose: 'cheer',
    say: 'Google par 4.9/5 rating! Khush families, bharosemand safar.',
    cta: 'Book Now',
  },
  contact: {
    pose: 'wave',
    say: 'Koi bhi sawal ho? Call ya WhatsApp karo, main 24/7 ready hoon!',
    cta: 'Chat Now',
  },
}

const JUMP_LINKS = [
  ['Home', '#home'],
  ['Book', '#booking'],
  ['Fleet', '#fleet'],
  ['Tours', '#packages'],
  ['Route', '#roadtrip'],
  ['Gallery', '#gallery'],
  ['Reviews', '#reviews'],
  ['Contact', '#contact'],
]

const QUICK_GOALS = [
  {
    label: 'Airport Drop / Pickup',
    desc: 'Amausi Airport flat rate ₹799 se start',
    target: '#booking',
    msg: 'Namaste *SK TOUR & TRAVEL*,\nI need a *Lucknow Airport pickup/drop* cab.\nPlease confirm availability.',
    reply: 'Airport cab 15 min pehle pahunchti hai! ₹799 flat se start.',
  },
  {
    label: 'Family Ayodhya Darshan',
    desc: 'NH-27 se Same-day Ram Mandir return',
    target: '#packages',
    msg: 'Namaste *SK TOUR & TRAVEL*,\nI want to book the *Lucknow to Ayodhya Same Day Return* cab.\nPlease share details.',
    reply: 'Badhiya choice! Subah 6 baje niklo — aaram se darshan aur Saryu Aarti!',
  },
  {
    label: 'Varanasi & Kashi (2D/1N)',
    desc: 'Kashi Vishwanath, Ganga Aarti & Sarnath',
    target: '#packages',
    msg: 'Namaste *SK TOUR & TRAVEL*,\nI want details for the *Varanasi 2 Days / 1 Night* package.',
    reply: 'Purvanchal Expressway se fast safar! 5:15 PM tak ghat pahunch jao.',
  },
  {
    label: 'Group Yatra (10–26 Seats)',
    desc: 'Force Urbania VIP & Tempo Traveller',
    target: '#fleet',
    msg: 'Namaste *SK TOUR & TRAVEL*,\nI need a *Force Urbania / Tempo Traveller* for a group trip.\nPlease share quote.',
    reply: '10–17 VIP comfort ke liye Urbania, aur 12–26 ke liye Tempo best hai!',
  },
  {
    label: 'Wedding / Event Bus',
    desc: '35 / 45 / 52 Seater AC Luxury Coach',
    target: '#contact',
    msg: 'Namaste *SK TOUR & TRAVEL*,\nI need a quote for an *AC Tourist Bus* (wedding/event).',
    reply: 'Air-suspension luxury buses available hain — custom quote ke liye WhatsApp karo!',
  },
]

const VEH_OPTIONS = fleet.filter((v) => v.perKm > 0)

export default function Mascot() {
  const reduce = useMemo(
    () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  )
  const [scene, setScene] = useState('home')
  const [pastHero, setPastHero] = useState(false)
  const [say, setSay] = useState(SCENES.home.say)
  const [bubble, setBubble] = useState(false)
  const [reactPose, setReactPose] = useState(null)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [drawerSide, setDrawerSide] = useState('right')
  const [tab, setTab] = useState('guide')
  const [destId, setDestId] = useState('ayodhya')
  const [vehTitle, setVehTitle] = useState(VEH_OPTIONS[0].title)
  const [roundTrip, setRoundTrip] = useState(true)
  const ref = useRef({ scene: 'home', bt: 0, rt: 0 })
  const figRef = useRef(null)
  const shadowRef = useRef(null)

  // Preload all 4 transparent WebP poses once on mount for zero-flicker swaps
  useEffect(() => {
    Object.values(POSES).forEach((src) => {
      const img = new window.Image()
      img.decoding = 'async'
      img.src = src
    })
  }, [])

  // Broadcast open/close state so Hero left guide hides cleanly while drawer is open
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('sk-guide-state', { detail: open }))
  }, [open])

  const triggerReaction = (poseName, message, autoCloseBubble = 5500) => {
    const r = ref.current
    setReactPose(poseName)
    if (message) setSay(message)
    setBubble(true)
    clearTimeout(r.rt)
    r.rt = setTimeout(() => setReactPose(null), 2200)
    clearTimeout(r.bt)
    if (autoCloseBubble > 0) {
      r.bt = setTimeout(() => setBubble(false), autoCloseBubble)
    }
  }

  useEffect(() => {
    const r = ref.current
    r.bt = setTimeout(() => setBubble(false), 7000)

    const go = (id) => {
      const sc = SCENES[id]
      if (!sc || id === r.scene) return
      r.scene = id
      setScene(id)
      setReactPose(null)
      setSay(sc.say)
      setBubble(true)
      clearTimeout(r.bt)
      r.bt = setTimeout(() => setBubble(false), 5500)
    }

    // Bulletproof scroll-spy: reveal guide as soon as #booking enters view, track active section cleanly
    let scrollRaf = 0
    const detectActiveSection = () => {
      scrollRaf = 0
      const bookingEl = document.getElementById('booking')
      if (bookingEl) {
        const bRect = bookingEl.getBoundingClientRect()
        setPastHero(bRect.top <= window.innerHeight * 0.88)
      } else {
        setPastHero(window.scrollY > 220)
      }

      const probeY = window.innerHeight * 0.48
      let matched = 'home'
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matched = id
          break
        }
        if (rect.top <= probeY) matched = id
      }
      go(matched)
    }
    const onScrollSpy = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(detectActiveSection)
    }
    addEventListener('scroll', onScrollSpy, { passive: true })
    addEventListener('resize', onScrollSpy)
    detectActiveSection()

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onExternalOpen = (e) => {
      const nextTab = e?.detail || 'guide'
      setHidden(false)
      setDrawerSide('left')
      setTab(nextTab)
      setOpen(true)
      setBubble(false)
      triggerReaction(nextTab === 'routes' ? 'map' : 'wave', null, 0)
    }
    addEventListener('keydown', onKey)
    addEventListener('sk-open-guide', onExternalOpen)

    // Subtle 3D cursor tilt (desktop pointer: fine only, zero React re-renders!)
    let raf = 0
    const onMove = (e) => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const fig = figRef.current
        if (!fig) return
        const rect = fig.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360))
        const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 360))
        fig.style.transform = `perspective(820px) rotateY(${(dx * 16).toFixed(1)}deg) rotateX(${(-dy * 8).toFixed(1)}deg)`
        if (shadowRef.current) {
          shadowRef.current.style.transform = `translate3d(${(-dx * 8).toFixed(1)}px, 0, 0) scaleX(${(1 + Math.abs(dx) * 0.08).toFixed(2)})`
        }
      })
    }
    const fine =
      !reduce &&
      typeof window !== 'undefined' &&
      matchMedia('(pointer: fine)').matches
    if (fine) addEventListener('pointermove', onMove, { passive: true })

    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('sk-open-guide', onExternalOpen)
      removeEventListener('scroll', onScrollSpy)
      removeEventListener('resize', onScrollSpy)
      if (fine) removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
      cancelAnimationFrame(scrollRaf)
      clearTimeout(r.bt)
      clearTimeout(r.rt)
    }
  }, [reduce])

  const openGuide = (initialTab = 'guide') => {
    setDrawerSide('right')
    setTab(initialTab)
    setOpen(true)
    setBubble(false)
    triggerReaction(initialTab === 'routes' ? 'map' : 'wave', null, 0)
  }

  const jumpTo = (hash, reply) => {
    const el = document.querySelector(hash)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reduce ? 'auto' : 'smooth',
      })
    }
    setOpen(false)
    triggerReaction('cheer', reply || 'Yeh lo — aur koi help chahiye to tap karo!', 5000)
  }

  const selectedDest = DEST_OPTIONS.find((d) => d.id === destId) || DEST_OPTIONS[0]
  const selectedVeh = VEH_OPTIONS.find((v) => v.title === vehTitle) || VEH_OPTIONS[0]
  const fareCalc = useMemo(
    () => estimateFare({ dest: selectedDest, perKm: selectedVeh.perKm, roundTrip }),
    [selectedDest, selectedVeh, roundTrip]
  )
  const estimatedKm = fareCalc.billableKm
  const estimatedFare = fareCalc.fare

  const calcWaMsg = [
    '*Fare Estimate Inquiry*',
    `*${site.name}*`,
    '──────────────',
    `*Route:* Lucknow to ${selectedDest.label}`,
    `*Trip Type:* ${selectedDest.isLocal ? 'Local / Flat' : roundTrip ? 'Round Trip' : 'One Way'}`,
    `*Vehicle:* ${selectedVeh.title}`,
    `*Billable Distance:* ${fareCalc.minApplied ? `${estimatedKm} km (min ${MIN_OUTSTATION_KM} km/day)` : `~${estimatedKm} km`}`,
    `*Estimated Fare:* ₹${estimatedFare.toLocaleString('en-IN')}* (+ tolls & ₹300/night after 10 PM if applicable)`,
    '──────────────',
    'Please share final confirmation.',
  ].join('\n')

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => {
          setHidden(false)
          triggerReaction('wave', 'Wapas aa gaya! Koi help chahiye to tap karo.')
        }}
        className="fixed bottom-5 right-5 z-30 hidden items-center gap-2 rounded-full border border-white/25 bg-ink px-4 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-xl transition hover:bg-brand sm:flex"
      >
        <span className="h-2 w-2 rounded-full bg-green-400" />
        Ask Guide
      </button>
    )
  }

  const sc = SCENES[scene] || SCENES.home
  const pose = reactPose || sc.pose

  const handleBubbleCta = () => {
    if (sc.cta === 'Fare Calc') return openGuide('calc')
    if (sc.cta === 'Route Tips' || sc.cta === 'Quick Routes') return openGuide('routes')
    if (sc.cta === 'Chat Now') {
      window.open(
        wa('Namaste *SK TOUR & TRAVEL*,\nI want to book a cab in Lucknow. Please share details.'),
        '_blank',
        'noopener,noreferrer'
      )
      return
    }
    return openGuide('guide')
  }

  return (
    <>
      {/* Click-outside catcher: tap anywhere outside drawer to close it & restore guide */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-black/15 backdrop-blur-[1px]"
        />
      )}

      {/* Interactive Guide Drawer — opens LEFT on Hero (next to Hero guide), RIGHT on other sections */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="SK Yatra Tour Guide"
          onClick={(e) => e.stopPropagation()}
          className={`animate-g-pop fixed bottom-[72px] z-40 flex max-h-[min(540px,calc(100svh-140px))] w-[min(345px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-line bg-card text-ink shadow-2xl sm:bottom-24 ${
            drawerSide === 'left' ? 'left-3 sm:left-6' : 'right-3 sm:right-5'
          }`}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between border-b border-gold/25 px-4 py-2.5 text-white"
            style={{ background: 'linear-gradient(135deg, #172b42 0%, #24405f 100%)' }}
          >
            <div className="flex items-center gap-3">
              <img
                src="/brand/logo-transparent.png"
                alt={site.name}
                className="h-9 w-auto shrink-0 object-contain"
              />
              <div className="border-l border-white/15 pl-3 leading-tight">
                <p className="font-hero text-xs font-bold uppercase tracking-wider text-gold">
                  Yatra Guide
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-white/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                  Online · 24/7 Helper
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close guide panel"
              className="grid h-7 w-7 place-items-center bg-transparent text-xl font-bold leading-none text-red-500 transition hover:scale-110 hover:text-red-400"
            >
              ×
            </button>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-3 border-b border-line bg-paper/70 p-1 text-xs font-bold uppercase tracking-wide">
            {[
              ['guide', 'Guide'],
              ['calc', 'Fare Calc'],
              ['routes', 'Routes'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTab(id)
                  setReactPose(id === 'routes' ? 'map' : id === 'calc' ? 'point' : 'wave')
                }}
                className={`rounded-lg py-2 transition ${tab === id ? 'bg-card text-brand shadow-sm' : 'text-slate-600 hover:text-ink'
                  }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-3.5 text-sm">
            {tab === 'guide' && (
              <div className="space-y-3">
                <p className="rounded-xl bg-paper/80 px-3 py-2 text-xs text-ink">
                  Namaste! Batao kahan jaana hai — main turant best cab ya tour dikhata hoon.
                </p>

                <div className="space-y-2">
                  {QUICK_GOALS.map((g) => (
                    <div
                      key={g.label}
                      className="rounded-xl border border-line bg-white/80 p-2.5 transition hover:border-brand/50"
                    >
                      <button
                        type="button"
                        onClick={() => jumpTo(g.target, g.reply)}
                        className="w-full text-left"
                      >
                        <p className="font-bold text-ink">{g.label}</p>
                        <p className="text-[11px] text-slate-600">{g.desc}</p>
                      </button>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => jumpTo(g.target, g.reply)}
                          className="rounded-md bg-paper px-2.5 py-1 text-[11px] font-semibold text-brand hover:bg-brand hover:text-white"
                        >
                          Show Section
                        </button>
                        <a
                          href={wa(g.msg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md bg-green-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-green-800"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Jump to section
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {JUMP_LINKS.map(([label, href]) => (
                      <button
                        key={href}
                        type="button"
                        onClick={() => jumpTo(href)}
                        className="rounded-full border border-line bg-cream px-2.5 py-1 text-[11px] font-semibold text-ink transition hover:border-brand hover:text-brand"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'calc' && (
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase text-slate-600">
                    Destination from Lucknow
                  </label>
                  <SelectDropdown
                    compact
                    ariaLabel="Destination from Lucknow"
                    value={destId}
                    options={DEST_OPTIONS.map((d) => ({ value: d.id, label: d.label }))}
                    onChange={(val) => {
                      setDestId(val)
                      triggerReaction('cheer', null, 0)
                    }}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase text-slate-600">
                    Vehicle Type
                  </label>
                  <SelectDropdown
                    compact
                    ariaLabel="Vehicle type"
                    value={vehTitle}
                    options={VEH_OPTIONS.map((v) => ({
                      value: v.title,
                      label: `${v.title} (${v.seats} seats · ₹${v.perKm}/km)`,
                    }))}
                    onChange={setVehTitle}
                  />
                </div>

                {!selectedDest.isLocal && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRoundTrip(true)}
                      className={`rounded-lg border py-2 text-xs font-bold transition ${roundTrip
                        ? 'border-brand bg-brand text-white'
                        : 'border-line bg-cream text-ink'
                        }`}
                    >
                      Round Trip
                    </button>
                    <button
                      type="button"
                      onClick={() => setRoundTrip(false)}
                      className={`rounded-lg border py-2 text-xs font-bold transition ${!roundTrip
                        ? 'border-brand bg-brand text-white'
                        : 'border-line bg-cream text-ink'
                        }`}
                    >
                      One Way
                    </button>
                  </div>
                )}

                <div className="rounded-xl border border-dashed border-gold/70 bg-paper p-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-600">
                      {fareCalc.minApplied ? 'Min Billable Distance' : 'Est. Distance'}
                    </span>
                    <span className="font-bold text-ink">
                      {fareCalc.minApplied ? `${estimatedKm} km (min/day)` : `~${estimatedKm} km`}
                    </span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-600">Estimated Fare</span>
                    <span className="font-hero text-3xl font-extrabold leading-none text-brand">
                      ₹{estimatedFare.toLocaleString('en-IN')}*
                    </span>
                  </div>
                  <p className="mt-2 border-t border-line pt-2 text-[11px] leading-snug text-slate-600">
                    <b>Guide Tip:</b> {selectedDest.tip}
                  </p>
                </div>

                <a
                  href={wa(calcWaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta w-full font-hero text-lg font-bold uppercase"
                >
                  Confirm Quote on WhatsApp
                </a>
                <p className="text-center text-[10px] text-slate-500">
                  *Includes local distance buffer. Toll tax, state tax &amp; parking extra at actuals; night charge ₹300/night after 10:00 PM.
                </p>
              </div>
            )}

            {tab === 'routes' && (
              <div className="space-y-2.5">
                {packages.slice(0, 5).map((p) => (
                  <div
                    key={p.title}
                    className="rounded-xl border border-line bg-white/80 p-3 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-hero text-lg font-extrabold uppercase leading-tight text-ink">
                          {p.shortTitle || p.title}
                        </p>
                        <p className="text-[11px] text-slate-500">{p.dur}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-paper px-2 py-0.5 text-xs font-bold text-brand">
                        {p.price}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-snug text-slate-600">
                      <b>Tip:</b> {p.tip}
                    </p>
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={() => jumpTo('#packages', `${p.shortTitle} ki details yeh rahi!`)}
                        className="rounded-md bg-paper px-2.5 py-1 text-[11px] font-semibold text-brand"
                      >
                        Details
                      </button>
                      <a
                        href={wa(`Namaste *SK TOUR & TRAVEL*,\nI want to book *${p.title}*.\nPlease share availability & fare.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md bg-gold px-2.5 py-1 text-[11px] font-bold text-white"
                      >
                        Book Tour
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sticky Call / WhatsApp footer */}
          <div className="grid grid-cols-2 gap-2 border-t border-line bg-paper/70 p-2.5">
            <a
              href={`tel:${site.phone}`}
              className="rounded-lg bg-ink py-2 text-center text-xs font-bold text-white transition hover:brightness-125"
            >
              Call 24/7
            </a>
            <a
              href={wa('Namaste *SK TOUR & TRAVEL*,\nI need a cab from Lucknow. Please share details.')}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-700 py-2 text-center text-xs font-bold text-white transition hover:bg-green-800"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Mobile (< sm): handled by sticky bottom Call | WhatsApp | Guide bar in App.jsx */}

      {/* Tablet/Desktop (sm+): Compact, Grounded Corner Guide — appears from #booking onward, never overlaps text */}
      <div
        className={`pointer-events-none fixed bottom-3 right-3 z-30 hidden flex-col items-end transition-all duration-300 sm:flex lg:right-4 ${
          !pastHero || open ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
        style={{ visibility: !pastHero || open ? 'hidden' : 'visible' }}
      >
        {/* Compact contextual tip bubble (auto-closes cleanly so text stays unobstructed) */}
        {!open && bubble && pastHero && (
          <div className="animate-g-pop pointer-events-auto relative mb-1.5 w-max max-w-[195px] rounded-2xl border border-[#ddd0c0] bg-white px-3 py-2 text-left text-[11px] leading-snug text-[#172b42] shadow-[0_14px_30px_-14px_rgba(23,43,66,0.28)] sm:max-w-[215px]">
            <p className="font-medium">{say}</p>
            <button
              type="button"
              onClick={handleBubbleCta}
              className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#f47724] px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-[#d96416]"
            >
              {sc.cta} <span aria-hidden="true">→</span>
            </button>
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 right-8 h-3 w-3 rotate-45 border-b border-r border-[#ddd0c0] bg-white"
            />
          </div>
        )}

        {/* Full-Body Character with silky in-place pose crossfade */}
        <div className="relative flex flex-col items-center">
          {/* Small clean red cross (no background circle) */}
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              setHidden(true)
            }}
            aria-label="Hide guide"
            className="pointer-events-auto absolute -right-1 top-0 z-20 grid h-5 w-5 place-items-center bg-transparent text-base font-extrabold leading-none text-red-600 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)] transition hover:scale-125 hover:text-red-700"
          >
            ×
          </button>

          <div
            ref={figRef}
            className="will-change-transform"
            style={{
              transformStyle: 'preserve-3d',
              transition: reduce ? 'none' : 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
              transformOrigin: '50% 88%',
            }}
          >
            <button
              type="button"
              onClick={() => (open ? setOpen(false) : openGuide('guide'))}
              aria-label="Open SK Yatra Tour Guide"
              title="Ask SK Yatra Guide"
              className={`pointer-events-auto group relative block h-[132px] w-[90px] cursor-pointer focus:outline-none sm:h-[148px] sm:w-[100px] lg:h-[168px] lg:w-[114px] ${reduce ? '' : 'animate-g-breathe'
                }`}
            >
              {Object.entries(POSES).map(([name, src]) => {
                const active = name === pose
                return (
                  <img
                    key={name}
                    src={src}
                    alt={active ? 'SK Yatra Tour Guide' : ''}
                    aria-hidden={!active}
                    draggable={false}
                    className="pointer-events-none absolute bottom-0 left-1/2 h-full w-auto max-w-none select-none object-contain drop-shadow-[0_14px_20px_rgba(11,36,51,0.34)] transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.06]"
                    style={{
                      opacity: active ? 1 : 0,
                      transform: active
                        ? 'translate3d(-50%, 0, 0) scale(1)'
                        : 'translate3d(-50%, 10px, 0) scale(0.94)',
                      zIndex: active ? 2 : 1,
                    }}
                  />
                )
              })}
            </button>
          </div>

          {/* Grounded 3D shadow shifting subtly opposite cursor tilt */}
          <div
            ref={shadowRef}
            aria-hidden="true"
            className="pointer-events-none -mt-1.5 h-2.5 w-16 rounded-full bg-[#172b42]/25 blur-[4px] transition-transform duration-200 will-change-transform sm:w-20"
          />

          {/* Subtle label pill below when bubble closes */}
          {!open && !bubble && (
            <button
              type="button"
              onClick={() => openGuide('guide')}
              className="pointer-events-auto mt-1 whitespace-nowrap rounded-full bg-[#172b42] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#f47724]"
            >
              Ask Guide
            </button>
          )}
        </div>
      </div>
    </>
  )
}