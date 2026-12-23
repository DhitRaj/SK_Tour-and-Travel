'use client'

import { useEffect, useRef, useState } from 'react'
import { DEST_OPTIONS, packages, wa } from '../data/site'

const byId = (id) => DEST_OPTIONS.find((d) => d.id === id) || {}

// Verified real-world road distances & best highways from central DEST_OPTIONS
const TOTAL_CIRCUIT_KM = byId('varanasi').circuitKm || 422
const STOPS = [
  {
    city: 'Lucknow',
    pos: 0.11,
    circuitKm: 0,
    directKm: '0 km (Start)',
    bestRoute: byId('lucknow').bestRoute,
    boardSub: byId('lucknow').boardSub,
    driveTime: byId('lucknow').driveTime,
    pkg: packages[2],
    landmark: 'lucknow',
  },
  {
    city: 'Ayodhya',
    pos: 0.38,
    circuitKm: byId('ayodhya').circuitKm,
    directKm: `${byId('ayodhya').km} km from LKO`,
    bestRoute: byId('ayodhya').bestRoute,
    boardSub: byId('ayodhya').boardSub,
    driveTime: byId('ayodhya').driveTime,
    pkg: packages[0],
    landmark: 'ayodhya',
  },
  {
    city: 'Prayagraj',
    sub: 'Allahabad',
    pos: 0.65,
    circuitKm: byId('prayagraj').circuitKm,
    directKm: `${byId('prayagraj').km} km from LKO`,
    bestRoute: byId('prayagraj').bestRoute,
    boardSub: byId('prayagraj').boardSub,
    driveTime: byId('prayagraj').driveTime,
    pkg: packages[4],
    landmark: 'prayagraj',
  },
  {
    city: 'Varanasi',
    pos: 0.92,
    circuitKm: byId('varanasi').circuitKm,
    directKm: `${byId('varanasi').km} km from LKO`,
    bestRoute: byId('varanasi').bestRoute,
    boardSub: byId('varanasi').boardSub,
    driveTime: byId('varanasi').driveTime,
    pkg: packages[1],
    landmark: 'varanasi',
  },
]

const STARS = [
  [5, 11, 2.2, 0.0], [10, 24, 1.4, 0.7], [15, 16, 2.6, 1.4], [21, 8, 1.5, 2.1], [27, 21, 2.0, 0.4],
  [33, 13, 1.6, 1.8], [39, 27, 2.1, 1.0], [45, 9, 2.4, 2.5], [51, 19, 1.4, 0.2], [57, 11, 2.1, 1.5],
  [63, 23, 1.5, 2.8], [69, 8, 2.6, 0.9], [75, 21, 2.0, 1.9], [81, 14, 1.4, 0.5], [87, 25, 2.2, 2.2],
  [92, 10, 2.0, 1.2], [18, 33, 1.5, 1.7], [47, 35, 1.4, 0.6], [72, 32, 2.1, 2.4], [84, 34, 1.5, 1.1],
  [29, 30, 1.2, 0.3], [59, 31, 1.3, 2.0], [95, 28, 1.8, 1.3], [8, 36, 1.3, 2.6],
]

const HEADER = 74
const HOLD_START = 0.06 // hold Lucknow cleanly on entry
const HOLD_END = 0.86   // generous 14% (~75vh) hold ON Varanasi before releasing to Gallery
const STOP_SPACING = 760
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const mapRawToJourney = (raw) => clamp((raw - HOLD_START) / (HOLD_END - HOLD_START), 0, 1)
const mapJourneyToRaw = (j) => HOLD_START + clamp(j, 0, 1) * (HOLD_END - HOLD_START)

function LandmarkSvg({ type }) {
  if (type === 'lucknow') {
    return (
      <svg viewBox="0 0 240 150" className="h-32 w-auto sm:h-40" aria-hidden="true">
        <path d="M18 150V88q0-30 30-30t30 30v62H18zm144 0V88q0-30 30-30t30 30v62h-60z" fill="#0b2433" opacity=".42" />
        <path d="M62 150V72q0-44 58-54 58 10 58 54v78H62z" fill="#0e4f6e" opacity=".9" />
        <path d="M94 150V104q0-28 26-34 26 6 26 34v46H94z" fill="#d9eef8" opacity=".72" />
        <circle cx="120" cy="24" r="6" fill="#fde68a" />
        <path d="M120 4v18M112 12h16" stroke="#cc4b0c" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="0" y="142" width="240" height="8" fill="#0b2433" opacity=".32" />
      </svg>
    )
  }
  if (type === 'ayodhya') {
    return (
      <svg viewBox="0 0 260 155" className="h-32 w-auto sm:h-40" aria-hidden="true">
        <path d="M22 155V106l28-30 28 30v49H22zm160 0V106l28-30 28 30v49h-56z" fill="#b45309" opacity=".82" />
        <path d="M74 155V80l56-64 56 64v75H74z" fill="#d97706" opacity=".95" />
        <path d="M98 155V96l32-38 32 38v59H98z" fill="#f59e0b" opacity=".7" />
        <path d="M116 155v-34q0-16 14-16t14 16v34h-28z" fill="#7c2d12" opacity=".48" />
        <line x1="130" y1="6" x2="130" y2="24" stroke="#cc4b0c" strokeWidth="3.5" />
        <polygon points="130,6 160,13 130,20" fill="#cc4b0c" />
        <rect x="0" y="147" width="260" height="8" fill="#7c2d12" opacity=".36" />
      </svg>
    )
  }
  if (type === 'prayagraj') {
    return (
      <svg viewBox="0 0 260 150" className="h-32 w-auto sm:h-40" aria-hidden="true">
        <rect x="0" y="114" width="260" height="36" fill="#0284c7" opacity=".58" />
        <path d="M10 116Q65 44 130 116Q195 44 250 116" fill="none" stroke="#0b2433" strokeWidth="5.5" opacity=".8" />
        <rect x="125" y="14" width="10" height="104" fill="#0b2433" opacity=".8" />
        <line x1="130" y1="18" x2="40" y2="114" stroke="#0b2433" strokeWidth="2.2" opacity=".55" />
        <line x1="130" y1="18" x2="220" y2="114" stroke="#0b2433" strokeWidth="2.2" opacity=".55" />
        <line x1="130" y1="36" x2="72" y2="114" stroke="#0b2433" strokeWidth="1.8" opacity=".45" />
        <line x1="130" y1="36" x2="188" y2="114" stroke="#0b2433" strokeWidth="1.8" opacity=".45" />
        <path d="M12 128q26-6 52 0t52 0 52 0 52 0 28 0" fill="none" stroke="#fef3c7" strokeWidth="2.5" opacity=".82" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 260 155" className="h-32 w-auto sm:h-40" aria-hidden="true">
      <rect x="0" y="122" width="260" height="33" fill="#0b2433" opacity=".6" />
      <path d="M22 122V86l20-28 20 28v36H22zm52 0V74l28-38 28 38v48H74zm64 0V82l24-32 24 32v40h-48zm54 0V90l20-24 20 24v32h-40z" fill="#1e293b" opacity=".9" />
      <circle cx="102" cy="36" r="3" fill="#fde68a" />
      <circle cx="162" cy="50" r="3" fill="#fde68a" />
      {[42, 82, 128, 174, 216].map((x, idx) => (
        <ellipse key={idx} cx={x} cy={134 + (idx % 2) * 5} rx="6" ry="2.2" fill="#fde68a" opacity=".92" />
      ))}
      <path d="M18 144h224" stroke="#fbbf24" strokeWidth="2" opacity=".52" />
    </svg>
  )
}

const GLASS_CARD_STYLE = {
  background:
    'linear-gradient(135deg, rgba(255, 255, 255, 0.90) 0%, rgba(246, 247, 245, 0.84) 100%)',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  border: '1px solid rgba(255, 255, 255, 0.86)',
  boxShadow:
    '0 16px 36px -14px rgba(13, 25, 30, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.94)',
}

const GLASS_DARK_STYLE = {
  background: 'rgba(13, 25, 30, 0.86)',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  border: '1px solid rgba(212, 168, 83, 0.32)',
}

function StopCard({ i, pkg }) {
  const stop = STOPS[i]
  return (
    <div
      className="animate-g-pop rounded-2xl p-3.5 sm:p-5"
      style={GLASS_CARD_STYLE}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/60 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-navy shadow-sm">
          Stop {i + 1} of {STOPS.length} · {stop.city}
          {stop.sub ? ` (${stop.sub})` : ''}
        </span>
        <span className="rounded-full border border-gold/50 bg-gold/25 px-2.5 py-0.5 text-[11px] font-bold text-navy">
          {stop.directKm}
        </span>
      </div>

      <h3 className="mt-2 font-hero text-xl font-bold leading-snug text-navy sm:text-3xl">
        {pkg.title}
      </h3>
      <p className="mt-1.5 text-xs font-semibold text-navy/85">{stop.bestRoute}</p>
      <p className="mt-0.5 text-[11px] font-medium text-navy/70">{stop.driveTime} · {pkg.dur}</p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/50 pt-3">
        <p className="text-xs font-medium text-navy/80">
          Starting from{' '}
          <b className="font-hero text-2xl text-navy sm:text-3xl">{pkg.price}</b>{' '}
          {pkg.unit}
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            className="btn-cta px-4 py-2 font-hero text-base font-bold uppercase shadow-md sm:px-5 sm:text-lg"
            href={wa(`Namaste *SK TOUR & TRAVEL*,\nI want to book *${pkg.title}*\n${stop.bestRoute}\nPlease share availability & fare.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Tour
          </a>
          <a
            className="btn rounded-lg border border-white/70 bg-white/55 px-4 py-2 text-xs font-bold text-navy shadow-sm backdrop-blur-sm transition hover:bg-white/85 sm:text-sm"
            href="#packages"
          >
            All Packages
          </a>
        </div>
      </div>
    </div>
  )
}

export default function RoadTrip() {
  const secRef = useRef(null)
  const skyMorningRef = useRef(null)
  const skyGoldenRef = useRef(null)
  const skyNightRef = useRef(null)
  const horizonGlowRef = useRef(null)
  const starsRef = useRef(null)
  const sunRef = useRef(null)
  const sunCoreRef = useRef(null)
  const moonRef = useRef(null)
  const cloudsRef = useRef(null)
  const birdsRef = useRef(null)
  const worldFarRef = useRef(null)
  const worldMidRef = useRef(null)
  const worldRoadRef = useRef(null)
  const lampGlowRefs = useRef([])
  const lampConeRefs = useRef([])
  const headlightRef = useRef(null)
  const carRef = useRef(null)
  const wheelLRef = useRef(null)
  const wheelRRef = useRef(null)
  const exhaustRef = useRef(null)
  const fillRef = useRef(null)
  const hintRef = useRef(null)

  const [active, setActive] = useState(0)
  const [reached, setReached] = useState(0)
  const [hud, setHud] = useState({ km: 0, kmh: 0, pct: 0, label: 'Morning' })

  const targetP = useRef(0)
  const smoothP = useRef(0)
  const wheelAngle = useRef(0)

  const jumpToStop = (i) => {
    const idx = clamp(i, 0, STOPS.length - 1)
    const el = secRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const total = Math.max(1, el.offsetHeight - (window.innerHeight - HEADER))
    const rawTarget = mapJourneyToRaw(STOPS[idx].pos)
    window.scrollTo({
      top: top - HEADER + rawTarget * total,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    const onScroll = () => {
      const el = secRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = Math.max(1, r.height - (innerHeight - HEADER))
      const raw = clamp((HEADER - r.top) / total, 0, 1)
      targetP.current = mapRawToJourney(raw)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()

    let raf = 0
    let lastTime = performance.now()
    let lastStop = -1
    let maxReached = -1
    let lastHudUpdate = 0

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      const prev = smoothP.current
      if (reduce) {
        smoothP.current = targetP.current
      } else {
        const alpha = 1 - Math.exp(-10 * dt)
        smoothP.current += (targetP.current - smoothP.current) * alpha
      }
      const p = smoothP.current
      const dp = p - prev
      const speed = dp / dt
      const absSpeed = Math.abs(speed)

      // Time-of-day factor (Auto: 0 = Morning Day, 0.5 = Golden Sunset, 1 = Full Night)
      const tod = clamp(p, 0, 1)

      const morningOp = clamp(1 - tod * 2.0, 0, 1)
      const goldenOp = clamp(tod < 0.55 ? tod * 2.2 : 1 - (tod - 0.55) * 2.3, 0, 1)
      const nightOp = clamp((tod - 0.5) * 2.2, 0, 1)

      if (skyMorningRef.current) skyMorningRef.current.style.opacity = morningOp.toFixed(3)
      if (skyGoldenRef.current) skyGoldenRef.current.style.opacity = goldenOp.toFixed(3)
      if (skyNightRef.current) skyNightRef.current.style.opacity = nightOp.toFixed(3)

      // Stars fade in naturally during civil/astronomical twilight
      if (starsRef.current) {
        starsRef.current.style.opacity = clamp((tod - 0.54) * 2.5, 0, 1).toFixed(3)
      }

      // True atmospheric sunset horizon bloom behind the distant hills
      if (horizonGlowRef.current) {
        const glowPeak = Math.max(0, 1 - Math.abs(tod - 0.62) / 0.28)
        horizonGlowRef.current.style.opacity = (glowPeak * 0.9).toFixed(3)
      }

      // True parabolic solar arc across the sky dome (left-east rise -> noon apex -> right-west set behind hills)
      if (sunRef.current && sunCoreRef.current) {
        const sunT = clamp(tod / 0.78, 0, 1)
        const sunAngle = sunT * Math.PI
        const sunXvw = 12 + sunT * 74
        const sunTopPct = 56 - Math.sin(sunAngle) * 44
        const sunOp = clamp(1 - Math.max(0, (tod - 0.66) * 6.5), 0, 1)

        sunRef.current.style.left = `${sunXvw.toFixed(2)}%`
        sunRef.current.style.top = `${sunTopPct.toFixed(2)}%`
        sunRef.current.style.opacity = sunOp.toFixed(3)

        // Color temperature shifts: Morning amber -> Noon bright white -> Sunset deep saffron-orange
        const warmth = Math.max(0, 1 - Math.sin(sunAngle))
        const r = 255
        const g = Math.round(252 - warmth * 92)
        const b = Math.round(232 - warmth * 165)
        sunCoreRef.current.style.background = `radial-gradient(circle, rgb(255,253,242) 0%, rgb(${r},${g},${b}) 58%, rgba(${r},${Math.max(120, g - 25)},${Math.max(50, b - 40)},0.92) 100%)`
        sunCoreRef.current.style.boxShadow = `0 0 ${Math.round(32 + warmth * 26)}px ${Math.round(14 + warmth * 14)}px rgba(${r},${g},${b},0.65), 0 0 ${Math.round(90 + warmth * 60)}px ${Math.round(34 + warmth * 26)}px rgba(${r},${Math.max(130, g - 20)},${Math.max(60, b - 50)},0.38)`
      }

      // True opposite-horizon lunar arc: Crescent moon rises gracefully into the starry night sky
      if (moonRef.current) {
        const moonT = clamp((tod - 0.5) / 0.5, 0, 1)
        const moonXvw = 88 - moonT * 18
        const moonTopPct = 52 - Math.sin(moonT * (Math.PI * 0.68)) * 38
        const moonOp = clamp((tod - 0.5) * 2.8, 0, 1)
        moonRef.current.style.left = `${moonXvw.toFixed(2)}%`
        moonRef.current.style.top = `${moonTopPct.toFixed(2)}%`
        moonRef.current.style.opacity = moonOp.toFixed(3)
        moonRef.current.style.transform = `translate(-50%, -50%) rotate(${(-18 + moonT * 10).toFixed(1)}deg)`
      }

      // Streetlights + warm ground light cones glow brightly at night
      const lampOp = clamp((tod - 0.35) * 1.75, 0.18, 1)
      lampGlowRefs.current.forEach((n) => {
        if (n) n.style.opacity = lampOp.toFixed(2)
      })
      const coneOp = clamp((tod - 0.45) * 1.85, 0, 0.55)
      lampConeRefs.current.forEach((n) => {
        if (n) n.style.opacity = coneOp.toFixed(2)
      })

      // SUV headlight beam gets brighter and longer at dusk/night!
      if (headlightRef.current) {
        const hlOp = clamp(0.28 + tod * 0.72, 0.28, 1)
        headlightRef.current.style.opacity = hlOp.toFixed(2)
      }

      // Birds fade softly at night
      if (birdsRef.current) {
        birdsRef.current.style.opacity = clamp(0.55 - nightOp * 0.55, 0, 0.55).toFixed(2)
        birdsRef.current.style.transform = `translate3d(${(
          -p * 620 +
          ((now * 0.012) % 900)
        ).toFixed(1)}px, ${Math.sin(now * 0.002) * 6}px, 0)`
      }

      // Exact camera alignment: every stop (Lucknow -> Ayodhya -> Prayagraj -> Varanasi)
      // lands DEAD-CENTER behind the SUV at its exact stop progress (0.11, 0.38, 0.65, 0.92)!
      const journeySpan = STOPS[STOPS.length - 1].pos - STOPS[0].pos // 0.81
      const camNorm = (p - STOPS[0].pos) / journeySpan
      const midTravel = camNorm * ((STOPS.length - 1) * STOP_SPACING) // 0 -> 2280px at Varanasi
      const tx = -midTravel
      if (cloudsRef.current) {
        cloudsRef.current.style.transform = `translate3d(${(tx * 0.16).toFixed(1)}px, 0, 0)`
        cloudsRef.current.style.opacity = clamp(0.86 - nightOp * 0.55, 0.3, 0.86).toFixed(2)
      }
      if (worldFarRef.current) {
        worldFarRef.current.style.transform = `translate3d(${(tx * 0.36).toFixed(1)}px, 0, 0)`
      }
      if (worldMidRef.current) {
        worldMidRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`
      }
      if (worldRoadRef.current) {
        worldRoadRef.current.style.transform = `translate3d(${(tx * 1.45).toFixed(1)}px, 0, 0)`
      }

      // Spin wheels proportional to scroll motion
      wheelAngle.current += dp * 5400
      const rotStr = `rotate(${wheelAngle.current.toFixed(1)}deg)`
      if (wheelLRef.current) wheelLRef.current.style.transform = rotStr
      if (wheelRRef.current) wheelRRef.current.style.transform = rotStr

      // Subtle suspension bounce + speed pitch
      if (carRef.current) {
        const bounce = reduce ? 0 : Math.sin(p * 120) * Math.min(2.6, absSpeed * 11)
        const pitch = reduce ? 0 : clamp(-speed * 6.5, -2.4, 2.4)
        carRef.current.style.transform = `translate3d(0, ${bounce.toFixed(
          2
        )}px, 0) rotate(${pitch.toFixed(2)}deg)`
      }

      if (exhaustRef.current) {
        exhaustRef.current.style.opacity = clamp(absSpeed * 3.8, 0, 0.75).toFixed(2)
      }
      if (fillRef.current) {
        fillRef.current.style.width = `${clamp(p, 0, 1) * 100}%`
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = p < 0.04 ? 1 : 0
      }

      // Nearest stop detection
      let nearest = -1
      let bestDist = 0.13
      STOPS.forEach((s, i) => {
        const d = Math.abs(p - s.pos)
        if (d < bestDist) {
          bestDist = d
          nearest = i
        }
      })
      if (nearest !== lastStop) {
        lastStop = nearest
        setActive(nearest)
        if (nearest > maxReached) {
          maxReached = nearest
          setReached(nearest)
        }
      }

      if (now - lastHudUpdate > 90) {
        lastHudUpdate = now
        const label =
          tod < 0.3 ? 'Morning' : tod < 0.56 ? 'Day' : tod < 0.76 ? 'Sunset' : 'Night'
        setHud({
          km: Math.round(clamp(p, 0, 1) * TOTAL_CIRCUIT_KM),
          kmh: Math.min(96, Math.round(absSpeed * 210)),
          pct: Math.round(clamp(p, 0, 1) * 100),
          label,
        })
      }
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="roadtrip" ref={secRef} className="relative h-[420svh] md:h-[540svh]">
      <h2 className="sr-only">
        Road trip from Lucknow to Ayodhya, Prayagraj (Allahabad) and Varanasi
      </h2>

      <div
        className="sticky overflow-hidden"
        style={{
          top: `${HEADER}px`,
          height: `calc(100svh - ${HEADER}px)`,
        }}
      >
        {/* Dynamic Sky: Morning -> Golden Hour -> Deep Night */}
        <div
          ref={skyMorningRef}
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, #2788c2 0%, #8ed1ef 50%, #e4f5fc 80%, #e4f5fc 100%)',
          }}
        />
        <div
          ref={skyGoldenRef}
          aria-hidden="true"
          className="absolute inset-0 opacity-0"
          style={{
            background: 'linear-gradient(180deg, #35679b 0%, #d49a6f 50%, #fde7c2 80%, #fde7c2 100%)',
          }}
        />
        <div
          ref={skyNightRef}
          aria-hidden="true"
          className="absolute inset-0 opacity-0"
          style={{
            background: 'linear-gradient(180deg, #071324 0%, #102744 50%, #243b55 82%, #2c4257 100%)',
          }}
        />

        {/* Twinkling Night Starfield (behind hills & clouds) */}
        <div
          ref={starsRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0"
        >
          {STARS.map(([left, top, size, delay], idx) => (
            <span
              key={idx}
              className="animate-rt-twinkle absolute rounded-full bg-amber-50"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                animationDelay: `${delay}s`,
                animationDuration: `${2.8 + (idx % 4) * 0.7}s`,
                boxShadow: '0 0 6px 1px rgba(254, 243, 199, 0.75)',
              }}
            />
          ))}
        </div>

        {/* Sunset Atmospheric Horizon Bloom (behind hills) */}
        <div
          ref={horizonGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[110px] h-[220px] opacity-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 72% at 72% 100%, rgba(255, 146, 72, 0.75) 0%, rgba(255, 196, 120, 0.35) 45%, rgba(255, 196, 120, 0) 100%)',
          }}
        />

        {/* True Arcing Realistic Sun with Color-Temperature Shift & Corona */}
        <div
          ref={sunRef}
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
          style={{ left: '12%', top: '56%' }}
        >
          <div
            ref={sunCoreRef}
            className="h-20 w-20 rounded-full sm:h-24 sm:w-24"
            style={{
              background:
                'radial-gradient(circle, rgb(255,253,242) 0%, rgb(255,220,145) 58%, rgba(255,190,95,0.92) 100%)',
              boxShadow:
                '0 0 42px 18px rgba(255,220,145,0.65), 0 0 110px 42px rgba(255,190,95,0.38)',
            }}
          />
        </div>

        {/* True Transparent SVG Crescent Moon (zero fake dark-circle cutout!) */}
        <div
          ref={moonRef}
          aria-hidden="true"
          className="pointer-events-none absolute opacity-0 will-change-transform"
          style={{ left: '88%', top: '52%', transform: 'translate(-50%, -50%)' }}
        >
          <div
            className="absolute -inset-6 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(226, 240, 255, 0.38) 0%, rgba(186, 214, 250, 0.14) 50%, rgba(186, 214, 250, 0) 100%)',
            }}
          />
          <svg
            viewBox="0 0 100 100"
            className="relative h-16 w-16 drop-shadow-[0_0_18px_rgba(240,248,255,0.65)] sm:h-20 sm:w-20"
          >
            <defs>
              <mask id="sk-crescent-mask">
                <rect width="100" height="100" fill="black" />
                <circle cx="50" cy="50" r="38" fill="white" />
                <circle cx="64" cy="40" r="31" fill="black" />
              </mask>
              <radialGradient id="sk-moon-grad" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#fffdf5" />
                <stop offset="65%" stopColor="#eef2ff" />
                <stop offset="100%" stopColor="#c7d8ee" />
              </radialGradient>
            </defs>
            <g mask="url(#sk-crescent-mask)">
              <circle cx="50" cy="50" r="38" fill="url(#sk-moon-grad)" />
              <circle cx="34" cy="54" r="9" fill="#9fb6d4" opacity="0.22" />
              <circle cx="42" cy="70" r="6" fill="#9fb6d4" opacity="0.18" />
              <circle cx="29" cy="39" r="5" fill="#9fb6d4" opacity="0.16" />
            </g>
          </svg>
        </div>

        {/* Gliding Distant Birds */}
        <div
          ref={birdsRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-[18%] top-[18%] flex gap-5 opacity-55 will-change-transform"
        >
          {[0, 1, 2].map((b) => (
            <svg
              key={b}
              width="24"
              height="12"
              viewBox="0 0 24 12"
              className="text-ink"
              style={{ marginTop: b === 1 ? -10 : b * 5 }}
            >
              <path
                d="M1 8q5-6 11-1 6-5 11 1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ))}
        </div>

        {/* Layer 1: Parallax Clouds */}
        <div
          ref={cloudsRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[9%] flex gap-60 whitespace-nowrap will-change-transform"
          style={{ width: '260%' }}
        >
          {[180, 140, 220, 155, 195, 165].map((w, i) => (
            <div
              key={i}
              className="relative mt-2 h-10 shrink-0 rounded-full bg-white/80 blur-[1px]"
              style={{
                width: w,
                transform: `translateY(${(i % 3) * 18}px)`,
              }}
            >
              <div className="absolute -top-4 left-6 h-8 w-14 rounded-full bg-white/85" />
              <div className="absolute -top-5 left-16 h-10 w-16 rounded-full bg-white/80" />
            </div>
          ))}
        </div>

        {/* Layer 2: Organic SVG Rolling Distant Hills */}
        <div
          ref={worldFarRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[120px] left-0 will-change-transform sm:bottom-[132px]"
          style={{ width: '3800px' }}
        >
          <svg viewBox="0 0 3800 180" className="h-[130px] w-[3800px] sm:h-[165px]" preserveAspectRatio="none">
            <path
              d="M0 180 L0 110 Q180 28 380 96 T760 88 T1140 62 T1520 98 T1900 54 T2280 96 T2660 66 T3040 100 T3420 58 T3800 94 L3800 180 Z"
              fill="#6fae99"
              opacity="0.65"
            />
            <path
              d="M0 180 L0 132 Q220 72 440 124 T880 116 T1320 96 T1760 128 T2200 92 T2640 126 T3080 104 T3520 128 L3800 110 L3800 180 Z"
              fill="#4d9379"
              opacity="0.82"
            />
          </svg>
        </div>

        {/* Layer 3: Midground City Landmarks anchored mathematically so EVERY stop parks at center frame */}
        <div
          ref={worldMidRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[114px] left-0 h-[250px] will-change-transform sm:bottom-[128px]"
          style={{ width: '3600px' }}
        >
          {STOPS.map((stop, idx) => (
            <div
              key={stop.city}
              className="absolute bottom-0 flex -translate-x-1/2 items-end"
              style={{ left: `calc(min(48vw, 480px) + ${idx * STOP_SPACING}px)` }}
            >
              <div className="mr-8 flex flex-col items-center">
                <div className="relative h-16 w-14 rounded-full bg-[#2b8255] shadow-inner sm:h-20 sm:w-16">
                  <div className="absolute right-2 top-2 h-8 w-8 rounded-full bg-[#3ea670] opacity-65" />
                </div>
                <div className="-mt-1 h-8 w-3 bg-[#6b4423]" />
              </div>

              <div className="relative flex flex-col items-center">
                <div className="mb-1 rounded-lg border-2 border-white bg-[#0a6c99] px-3 py-1 text-center shadow-lg">
                  <p className="font-hero text-base font-extrabold uppercase leading-none tracking-wide text-white sm:text-lg">
                    {stop.city}
                  </p>
                  <p className="text-[10px] font-semibold text-amber-200">{stop.boardSub}</p>
                </div>
                <LandmarkSvg type={stop.landmark} />
              </div>

              <div className="ml-12 flex items-end gap-14">
                <div className="relative flex flex-col items-center">
                  <div
                    ref={(n) => (lampGlowRefs.current[idx] = n)}
                    className="h-3 w-10 rounded-full bg-amber-100 shadow-[0_0_28px_12px_rgba(253,230,138,0.88)] transition-opacity"
                    style={{ opacity: 0.18 }}
                  />
                  {/* Warm downward light cone for Night View */}
                  <div
                    ref={(n) => (lampConeRefs.current[idx] = n)}
                    className="pointer-events-none absolute top-3 h-28 w-24 opacity-0 transition-opacity"
                    style={{
                      background: 'linear-gradient(180deg, rgba(254, 243, 199, 0.52) 0%, rgba(254, 243, 199, 0) 100%)',
                      clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
                    }}
                  />
                  <div className="h-28 w-1.5 bg-[#334155]" />
                </div>
                <div className="hidden flex-col items-center sm:flex">
                  <div className="h-16 w-14 rounded-full bg-[#226e47]" />
                  <div className="-mt-1 h-8 w-3 bg-[#6b4423]" />
                </div>
                <div className="hidden flex-col items-center sm:flex">
                  <div className="h-12 w-10 rounded-full bg-[#319060]" />
                  <div className="-mt-1 h-6 w-2 bg-[#6b4423]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Layer 4: Asphalt Expressway */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[116px] sm:h-[128px]"
          style={{
            background: 'linear-gradient(180deg, #35414b 0%, #263038 55%, #1d252b 100%)',
          }}
        >
          <div className="h-3 w-full bg-[#358f5f]" />
          <div className="h-1.5 w-full bg-amber-400/90" />

          <div className="relative flex h-[80px] items-center overflow-hidden sm:h-[90px]">
            <div
              ref={worldRoadRef}
              className="flex items-center gap-16 whitespace-nowrap will-change-transform"
              style={{ width: '5600px' }}
            >
              {Array.from({ length: 56 }).map((_, i) => (
                <div key={i} className="h-2 w-16 shrink-0 rounded-full bg-white/85" />
              ))}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-2 bg-[#161c21]" />
        </div>

        {/* Layer 5: 2D Illustrated Innova Crysta Tour SUV */}
        <div className="pointer-events-none absolute bottom-[34px] left-1/2 z-10 -translate-x-1/2 sm:bottom-[42px]">
          <div ref={carRef} className="relative will-change-transform">
            <div
              ref={exhaustRef}
              aria-hidden="true"
              className="absolute -left-10 bottom-6 flex items-center gap-1.5 opacity-0 transition-opacity"
            >
              <span className="h-3 w-3 rounded-full bg-white/70 blur-[2px]" />
              <span className="h-4 w-4 rounded-full bg-white/50 blur-[3px]" />
              <span className="h-5 w-5 rounded-full bg-white/30 blur-[4px]" />
            </div>

            {/* Bright Night-Responsive Headlight Beam */}
            <div
              ref={headlightRef}
              aria-hidden="true"
              className="absolute -right-36 bottom-4 h-24 w-44 rounded-r-full bg-gradient-to-r from-amber-100/80 via-amber-100/28 to-transparent blur-sm transition-opacity sm:-right-48 sm:bottom-6 sm:h-28 sm:w-56"
              style={{
                opacity: 0.28,
                clipPath: 'polygon(0% 34%, 100% 0%, 100% 100%, 0% 66%)',
              }}
            />

            <div className="relative w-[240px] sm:w-[320px] md:w-[360px]">
              <img
                src="/assets/roadtrip/tour-suv.webp"
                alt="SK TOUR & TRAVEL Innova Crysta Tour SUV"
                draggable={false}
                className="block h-auto w-full select-none drop-shadow-[0_12px_16px_rgba(0,0,0,0.34)]"
              />

              <div
                ref={wheelLRef}
                aria-hidden="true"
                className="absolute rounded-full border border-dashed border-white/45 will-change-transform"
                style={{ left: '16.5%', bottom: '7.5%', width: '12.5%', aspectRatio: '1 / 1' }}
              />
              <div
                ref={wheelRRef}
                aria-hidden="true"
                className="absolute rounded-full border border-dashed border-white/45 will-change-transform"
                style={{ left: '73.5%', bottom: '7.5%', width: '12.5%', aspectRatio: '1 / 1' }}
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto -mt-3 h-4 w-[84%] rounded-full bg-black/50 blur-[6px]"
          />
        </div>

        {/* Live Speed, Circuit Distance & Time-of-Day HUD */}
        <div
          className="absolute bottom-[68px] left-3 z-20 flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold text-navy sm:bottom-4 sm:left-5 sm:text-xs"
          style={GLASS_CARD_STYLE}
        >
          <span>
            <b className="font-hero text-base text-navy">{hud.km}</b> / {TOTAL_CIRCUIT_KM} km
          </span>
          <span className="h-3 w-px bg-navy/25" />
          <span>
            <b className="font-hero text-base text-[#b88e3a]">{hud.kmh}</b> km/h
          </span>
          <span className="hidden h-3 w-px bg-navy/25 sm:inline-block" />
          <span className="hidden text-navy/75 sm:inline">{hud.label}</span>
        </div>

        {/* Frosted 4-Stop Progress Bar: Lucknow -> Ayodhya -> Prayagraj -> Varanasi */}
        <div
          className="absolute inset-x-0 top-2.5 z-20 mx-auto w-[min(96%,580px)] rounded-2xl px-2.5 pb-2 pt-2 sm:top-4 sm:w-[min(94%,580px)] sm:px-6 sm:pb-2.5"
          style={GLASS_CARD_STYLE}
        >
          <div className="relative h-7">
            <div className="absolute left-3 right-3 top-2.5 h-1.5 rounded-full bg-ink/15">
              <div
                ref={fillRef}
                className="h-full rounded-full bg-[var(--cta)]"
                style={{ width: `${hud.pct}%` }}
              />
            </div>
            {STOPS.map((s, i) => (
              <button
                key={s.city}
                type="button"
                onClick={() => jumpToStop(i)}
                aria-label={`Drive to ${s.city}`}
                title={`${s.city} — ${s.directKm}`}
                className="absolute top-0 -translate-x-1/2 text-center transition hover:scale-110"
                style={{ left: `calc(12px + (100% - 24px) * ${i / (STOPS.length - 1)})` }}
              >
                <i
                  className={`mx-auto block h-6 w-6 rounded-full border-[3px] border-white shadow ${
                    reached >= i ? 'bg-[var(--cta)]' : 'bg-ink/40'
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="mt-1 flex items-center justify-between gap-1 text-[9.5px] font-bold text-ink min-[390px]:text-[10.5px] sm:gap-2 sm:text-xs">
            <button
              type="button"
              onClick={() => jumpToStop((active >= 0 ? active : reached) - 1)}
              disabled={(active >= 0 ? active : reached) <= 0}
              aria-label="Previous stop"
              className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-white text-navy transition hover:border-gold hover:bg-gold disabled:opacity-35 sm:h-6 sm:w-6"
            >
              ‹
            </button>
            <div className="flex flex-1 justify-between gap-0.5">
              {STOPS.map((s, i) => (
                <button
                  key={s.city}
                  type="button"
                  onClick={() => jumpToStop(i)}
                  className={`truncate transition hover:text-brand ${
                    active === i ? 'text-[var(--cta)]' : ''
                  }`}
                >
                  {s.city}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => jumpToStop((active >= 0 ? active : reached) + 1)}
              disabled={(active >= 0 ? active : reached) >= STOPS.length - 1}
              aria-label="Next stop"
              className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-white text-navy transition hover:border-gold hover:bg-gold disabled:opacity-35 sm:h-6 sm:w-6"
            >
              ›
            </button>
          </div>
        </div>

        {/* Glassmorphic StopCard floating cleanly ABOVE the scenic highway */}
        <div
          className="absolute inset-x-0 top-[92px] z-20 mx-auto w-[min(92%,520px)] sm:top-[102px]"
          aria-live="polite"
        >
          {active >= 0 ? (
            <StopCard key={active} i={active} pkg={STOPS[active].pkg} />
          ) : (
            <p
              className="mx-auto w-fit rounded-full px-4 py-2 text-xs font-bold text-navy sm:text-sm"
              style={GLASS_CARD_STYLE}
            >
              Best Route: Lucknow → Ayodhya (NH-27) → Prayagraj (NH-330) → Varanasi (NH-19)
            </p>
          )}
        </div>

        <a
          href="#gallery"
          className="absolute bottom-[68px] right-3 z-20 rounded-full border border-white/50 bg-navy/90 px-3.5 py-1.5 text-[11px] font-bold text-white shadow-lg backdrop-blur-sm transition hover:bg-gold hover:text-navy sm:bottom-4 sm:right-5 sm:text-xs"
        >
          Skip Route ↓
        </a>

        <p
          ref={hintRef}
          className="absolute inset-x-0 bottom-2 z-20 mx-auto hidden w-fit rounded-full px-4 py-1 text-[11px] font-semibold text-white shadow-lg transition-opacity sm:bottom-3 sm:block sm:text-xs"
          style={GLASS_DARK_STYLE}
        >
          Scroll karo — Morning se Starry Night tak 422 km ka best spiritual route!
        </p>
      </div>
    </section>
  )
}
