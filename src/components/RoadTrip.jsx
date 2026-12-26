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

const HEADER = 68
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
        <path d="M18 150V88q0-30 30-30t30 30v62H18zm144 0V88q0-30 30-30t30 30v62h-60z" fill="#172b42" opacity=".48" />
        <path d="M62 150V72q0-44 58-54 58 10 58 54v78H62z" fill="#24405f" opacity=".95" />
        <path d="M94 150V104q0-28 26-34 26 6 26 34v46H94z" fill="#f3e3cc" opacity=".82" />
        <circle cx="120" cy="24" r="6" fill="#fde68a" />
        <path d="M120 4v18M112 12h16" stroke="#f47724" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="0" y="142" width="240" height="8" fill="#172b42" opacity=".42" />
      </svg>
    )
  }
  if (type === 'ayodhya') {
    return (
      <svg viewBox="0 0 260 155" className="h-32 w-auto sm:h-40" aria-hidden="true">
        <path d="M22 155V106l28-30 28 30v49H22zm160 0V106l28-30 28 30v49h-56z" fill="#b85d28" opacity=".86" />
        <path d="M74 155V80l56-64 56 64v75H74z" fill="#d97530" opacity=".96" />
        <path d="M98 155V96l32-38 32 38v59H98z" fill="#eb9b58" opacity=".78" />
        <path d="M116 155v-34q0-16 14-16t14 16v34h-28z" fill="#6b2e13" opacity=".55" />
        <line x1="130" y1="6" x2="130" y2="24" stroke="#f47724" strokeWidth="3.5" />
        <polygon points="130,6 162,13 130,20" fill="#f47724" className="animate-rt-flag" />
        <line x1="50" y1="64" x2="50" y2="76" stroke="#f47724" strokeWidth="2" />
        <polygon points="50,64 68,68 50,72" fill="#f47724" className="animate-rt-flag" style={{ animationDelay: '0.45s' }} />
        <line x1="210" y1="64" x2="210" y2="76" stroke="#f47724" strokeWidth="2" />
        <polygon points="210,64 228,68 210,72" fill="#f47724" className="animate-rt-flag" style={{ animationDelay: '0.9s' }} />
        <rect x="0" y="147" width="260" height="8" fill="#6b2e13" opacity=".4" />
      </svg>
    )
  }
  if (type === 'prayagraj') {
    return (
      <svg viewBox="0 0 260 150" className="h-32 w-auto sm:h-40" aria-hidden="true">
        <rect x="0" y="114" width="260" height="36" fill="#3a6b94" opacity=".72" />
        <path d="M10 116Q65 44 130 116Q195 44 250 116" fill="none" stroke="#172b42" strokeWidth="5.5" opacity=".88" />
        <rect x="125" y="14" width="10" height="104" fill="#172b42" opacity=".9" />
        <line x1="130" y1="18" x2="40" y2="114" stroke="#172b42" strokeWidth="2.2" opacity=".62" />
        <line x1="130" y1="18" x2="220" y2="114" stroke="#172b42" strokeWidth="2.2" opacity=".62" />
        <line x1="130" y1="36" x2="72" y2="114" stroke="#172b42" strokeWidth="1.8" opacity=".48" />
        <line x1="130" y1="36" x2="188" y2="114" stroke="#172b42" strokeWidth="1.8" opacity=".48" />
        <path d="M12 128q26-6 52 0t52 0 52 0 52 0 28 0" fill="none" stroke="#f8e5cc" strokeWidth="2.5" opacity=".85" className="animate-rt-ripple" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 260 155" className="h-32 w-auto sm:h-40" aria-hidden="true">
      <rect x="0" y="122" width="260" height="33" fill="#172b42" opacity=".72" />
      <path d="M22 122V86l20-28 20 28v36H22zm52 0V74l28-38 28 38v48H74zm64 0V82l24-32 24 32v40h-48zm54 0V90l20-24 20 24v32h-40z" fill="#24405f" opacity=".95" />
      <circle cx="102" cy="36" r="3" fill="#fde68a" className="animate-rt-flicker" />
      <circle cx="162" cy="50" r="3" fill="#fde68a" className="animate-rt-flicker" style={{ animationDelay: '0.6s' }} />
      {[42, 82, 128, 174, 216].map((x, idx) => (
        <ellipse
          key={idx}
          cx={x}
          cy={134 + (idx % 2) * 5}
          rx="6"
          ry="2.2"
          fill="#f47724"
          className="animate-rt-flicker"
          style={{ animationDelay: `${idx * 0.35}s` }}
        />
      ))}
      <path d="M18 144h224" stroke="#fde68a" strokeWidth="2" opacity=".58" className="animate-rt-ripple" />
    </svg>
  )
}

function TreeSvg({ idKey = '0', variant = 'full', size = 'md', className = '', style }) {
  const dims =
    size === 'lg'
      ? 'h-28 w-auto sm:h-32'
      : size === 'sm'
        ? 'h-20 w-auto sm:h-24'
        : 'h-24 w-auto sm:h-28'
  const gid = `rt-leaf-${variant}-${size}-${idKey}`
  return (
    <svg viewBox="0 0 90 112" className={`${dims} ${className}`} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={variant === 'warm' ? '#7ba372' : '#6f9b78'} />
          <stop offset="52%" stopColor={variant === 'warm' ? '#497353' : '#3d6654'} />
          <stop offset="100%" stopColor="#26473a" />
        </linearGradient>
      </defs>
      {/* Trunk & branching limbs */}
      <path d="M41 112 L42 66 L48 66 L49 112 Z" fill="#5b412d" />
      <path d="M44 82 L31 67 M46 78 L60 65" stroke="#4a3423" strokeWidth="3" strokeLinecap="round" />
      {/* Layered lush botanical canopy with distinct leaf lobes */}
      <circle cx="28" cy="56" r="18" fill="#2c5041" />
      <circle cx="62" cy="56" r="18" fill="#2c5041" />
      <circle cx="45" cy="40" r="24" fill={`url(#${gid})`} />
      <circle cx="26" cy="46" r="15" fill={`url(#${gid})`} />
      <circle cx="64" cy="46" r="15" fill={`url(#${gid})`} />
      <circle cx="45" cy="24" r="14" fill={variant === 'warm' ? '#8ab27b' : '#7ba682'} />
      {/* Crisp sunlit top leaf highlights */}
      <path d="M34 26 Q42 15 51 22 Q43 29 34 26 Z" fill="#b4d0a1" opacity="0.72" />
      <path d="M18 44 Q24 35 33 41 Q26 47 18 44 Z" fill="#a2c494" opacity="0.58" />
      <path d="M55 37 Q63 29 70 36 Q62 42 55 37 Z" fill="#a2c494" opacity="0.58" />
      <ellipse cx="42" cy="54" rx="11" ry="7" fill="#5a8569" opacity="0.48" />
      <ellipse cx="56" cy="52" rx="7" ry="5" fill="#4f785d" opacity="0.42" />
      {/* Small dark leaf depth pockets */}
      <path d="M32 62 Q38 56 44 63 Q38 66 32 62 Z" fill="#1f3b30" opacity="0.55" />
      <path d="M51 60 Q57 55 62 61 Q56 64 51 60 Z" fill="#1f3b30" opacity="0.5" />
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
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ddd0c0] bg-white/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#172b42] sm:text-[11px]">
          Stop {i + 1} of {STOPS.length} · {stop.city}
          {stop.sub ? ` (${stop.sub})` : ''}
        </span>
        <span className="rounded-full border border-[#f47724]/30 bg-[#fdefe4] px-2.5 py-0.5 text-[10px] font-bold text-[#d96416] sm:text-[11px]">
          {stop.directKm}
        </span>
      </div>

      <h3 className="mt-2 font-hero text-lg font-bold leading-snug text-[#172b42] sm:text-2xl">
        {pkg.title}
      </h3>
      <p className="mt-1 text-[11px] font-semibold text-[#172b42]/85 sm:text-xs">{stop.bestRoute}</p>
      <p className="mt-0.5 text-[11px] font-medium text-[#77736d]">{stop.driveTime} · {pkg.dur}</p>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#ddd0c0]/70 pt-2.5">
        <p className="flex flex-wrap items-baseline gap-1.5 text-[11px] font-medium text-[#77736d] sm:text-xs">
          <span>Starting from</span>
          <b className="font-body text-xl font-extrabold leading-none text-[#172b42] tabular-nums sm:text-2xl">
            {pkg.price}
          </b>
          <span>{pkg.unit}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            className="btn-cta min-h-[38px] rounded-full px-4 py-1.5 font-body text-xs font-bold tracking-wide text-white shadow-md sm:min-h-[40px] sm:px-5 sm:text-sm"
            href={wa(`Namaste *SK TOUR & TRAVEL*,\nI want to book *${pkg.title}*\n${stop.bestRoute}\nPlease share availability & fare.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Tour →
          </a>
          <a
            className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-[#ddd0c0] bg-white/85 px-3.5 py-1.5 text-xs font-bold text-[#172b42] shadow-sm transition hover:border-[#f47724] hover:text-[#f47724] sm:min-h-[40px] sm:px-4 sm:text-sm"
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
        {/* Dynamic Sky: Editorial Morning -> Golden Hour -> Deep Navy Night */}
        <div
          ref={skyMorningRef}
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, #4b7da8 0%, #9cbdd6 48%, #efe7dc 82%, #f8f1e9 100%)',
          }}
        />
        <div
          ref={skyGoldenRef}
          aria-hidden="true"
          className="absolute inset-0 opacity-0"
          style={{
            background: 'linear-gradient(180deg, #2d4c70 0%, #d48c58 46%, #f4c89a 78%, #f8e5cc 100%)',
          }}
        />
        <div
          ref={skyNightRef}
          aria-hidden="true"
          className="absolute inset-0 opacity-0"
          style={{
            background: 'linear-gradient(180deg, #0d1a2b 0%, #172b42 48%, #24405f 82%, #2d4969 100%)',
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

        {/* Layer 2: Multi-layered Gradient Mountain Range + Rolling Foothills */}
        <div
          ref={worldFarRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[174px] left-0 will-change-transform sm:bottom-[130px]"
          style={{ width: '3800px' }}
        >
          <svg viewBox="0 0 3800 220" className="h-[155px] w-[3800px] sm:h-[195px]" preserveAspectRatio="none">
            <defs>
              <linearGradient id="rt-mtn-far" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8ba6b8" stopOpacity="0.82" />
                <stop offset="55%" stopColor="#b4c4c0" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#d8dfd6" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="rt-mtn-mid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#587b75" />
                <stop offset="62%" stopColor="#75948a" />
                <stop offset="100%" stopColor="#94ab9f" />
              </linearGradient>
              <linearGradient id="rt-mtn-near" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3c6252" />
                <stop offset="100%" stopColor="#587e6c" />
              </linearGradient>
            </defs>
            {/* Distant alpine peak ridge */}
            <path
              d="M0 220 L0 128 L140 52 L285 112 L460 28 L645 104 L830 42 L1030 116 L1240 24 L1460 98 L1670 38 L1880 112 L2100 22 L2320 96 L2520 44 L2740 118 L2960 26 L3170 98 L3380 40 L3580 114 L3800 58 L3800 220 Z"
              fill="url(#rt-mtn-far)"
            />
            {/* Mid mountain range with natural slopes */}
            <path
              d="M0 220 L0 148 Q120 82 260 132 L430 78 L620 142 Q780 68 960 128 L1160 72 L1380 140 Q1560 66 1760 130 L1980 74 L2190 138 Q2390 64 2590 128 L2790 78 L3000 140 Q3200 70 3400 132 L3610 80 L3800 144 L3800 220 Z"
              fill="url(#rt-mtn-mid)"
              opacity="0.92"
            />
            {/* Foreground lush rolling foothills */}
            <path
              d="M0 220 L0 164 Q190 108 420 156 T880 148 T1360 160 T1840 144 T2320 158 T2800 146 T3280 158 T3800 148 L3800 220 Z"
              fill="url(#rt-mtn-near)"
              opacity="0.96"
            />
          </svg>
        </div>

        {/* Layer 3: Midground City Landmarks anchored mathematically so EVERY stop parks at center frame */}
        <div
          ref={worldMidRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[170px] left-0 h-[250px] will-change-transform sm:bottom-[128px]"
          style={{ width: '3600px' }}
        >
          {STOPS.map((stop, idx) => (
            <div
              key={stop.city}
              className="absolute bottom-0 flex -translate-x-1/2 items-end"
              style={{ left: `calc(min(48vw, 480px) + ${idx * STOP_SPACING}px)` }}
            >
              <TreeSvg
                idKey={`l-${idx}`}
                variant={idx % 2 === 0 ? 'cool' : 'warm'}
                size="lg"
                className="animate-rt-sway mr-6"
                style={{ animationDelay: `${idx * 0.6}s`, animationDuration: `${4.1 + (idx % 3) * 0.5}s` }}
              />

              <div className="relative flex flex-col items-center">
                <div className="mb-1 rounded-lg border border-[#f8f1e9]/80 bg-[#172b42] px-3 py-1 text-center shadow-lg">
                  <p className="font-hero text-base font-bold leading-none tracking-wide text-white sm:text-lg">
                    {stop.city}
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold text-[#f47724]">{stop.boardSub}</p>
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
                <TreeSvg
                  idKey={`r1-${idx}`}
                  variant="warm"
                  size="md"
                  className="animate-rt-sway hidden sm:block"
                  style={{ animationDelay: `${idx * 0.8 + 0.3}s`, animationDuration: '4.6s' }}
                />
                <TreeSvg
                  idKey={`r2-${idx}`}
                  variant="cool"
                  size="sm"
                  className="animate-rt-sway hidden sm:block"
                  style={{ animationDelay: `${idx * 0.5 + 0.9}s`, animationDuration: '3.9s' }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Layer 4: Asphalt Expressway (raised above sticky mobile bottom bar!) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[56px] h-[116px] sm:bottom-0 sm:h-[128px]"
          style={{
            background: 'linear-gradient(180deg, #2d3844 0%, #202933 55%, #171e26 100%)',
          }}
        >
          <div className="h-3 w-full bg-[#4c6b5c]" />
          <div className="h-1.5 w-full bg-[#f47724]/90" />

          <div className="relative flex h-[80px] items-center overflow-hidden sm:h-[90px]">
            <div
              ref={worldRoadRef}
              className="flex items-center gap-16 whitespace-nowrap will-change-transform"
              style={{ width: '5600px' }}
            >
              {Array.from({ length: 56 }).map((_, i) => (
                <div key={i} className="h-2 w-16 shrink-0 rounded-full bg-[#f8f1e9]/85" />
              ))}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-2 bg-[#11161c]" />
        </div>

        {/* Layer 5: 2D Illustrated Innova Crysta Tour SUV (both wheels clearly ON the road above mobile sticky bar!) */}
        <div className="pointer-events-none absolute bottom-[88px] left-1/2 z-10 -translate-x-1/2 sm:bottom-[42px]">
          <div ref={carRef} className="relative will-change-transform">
            {/* Soft Continuous Silencer Exhaust Smoke Puffs (pure GPU transform+opacity) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-3 bottom-6 flex items-center"
            >
              <span className="animate-rt-smoke h-2.5 w-2.5 rounded-full bg-[#f8f1e9]/75" />
              <span className="animate-rt-smoke -ml-1.5 h-3 w-3 rounded-full bg-[#f8f1e9]/55" style={{ animationDelay: '0.6s' }} />
              <span className="animate-rt-smoke -ml-2 h-3.5 w-3.5 rounded-full bg-[#f8f1e9]/40" style={{ animationDelay: '1.2s' }} />
            </div>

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
              className="absolute -right-24 bottom-3 h-20 w-28 rounded-r-full bg-gradient-to-r from-amber-100/80 via-amber-100/28 to-transparent blur-sm transition-opacity sm:-right-48 sm:bottom-6 sm:h-28 sm:w-56"
              style={{
                opacity: 0.28,
                clipPath: 'polygon(0% 34%, 100% 0%, 100% 100%, 0% 66%)',
              }}
            />

            <div className="relative w-[225px] min-[400px]:w-[250px] sm:w-[320px] md:w-[360px]">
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

        {/* Desktop Live Speed, Circuit Distance & Time-of-Day HUD */}
        <div
          className="absolute bottom-4 left-5 z-20 hidden items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#172b42] sm:flex"
          style={GLASS_CARD_STYLE}
        >
          <span>
            <b className="font-body text-base font-extrabold text-[#172b42] tabular-nums">{hud.km}</b> / {TOTAL_CIRCUIT_KM} km
          </span>
          <span className="h-3 w-px bg-[#172b42]/25" />
          <span>
            <b className="font-body text-base font-extrabold text-[#f47724] tabular-nums">{hud.kmh}</b> km/h
          </span>
          <span className="h-3 w-px bg-[#172b42]/25" />
          <span className="text-[#172b42]/75">{hud.label}</span>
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
          className="absolute inset-x-0 top-[76px] z-20 mx-auto w-[min(94%,520px)] sm:top-[102px]"
          aria-live="polite"
        >
          {active >= 0 ? (
            <StopCard key={active} i={active} pkg={STOPS[active].pkg} />
          ) : (
            <p
              className="mx-auto w-fit rounded-full px-4 py-2 text-xs font-bold text-[#172b42] sm:text-sm"
              style={GLASS_CARD_STYLE}
            >
              Best Route: Lucknow → Ayodhya (NH-27) → Prayagraj (NH-330) → Varanasi (NH-19)
            </p>
          )}

          {/* Mobile-only HUD + Skip Route row neatly below StopCard — zero overlap on SUV, wheels, or temple! */}
          <div className="mt-2.5 flex items-center justify-between gap-2 sm:hidden">
            <div
              className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[10.5px] font-bold text-[#172b42]"
              style={GLASS_CARD_STYLE}
            >
              <span>
                <b className="font-body text-xs font-extrabold text-[#172b42] tabular-nums">{hud.km}</b>/{TOTAL_CIRCUIT_KM} km
              </span>
              <span className="h-3 w-px bg-[#172b42]/25" />
              <span>
                <b className="font-body text-xs font-extrabold text-[#f47724] tabular-nums">{hud.kmh}</b> km/h
              </span>
            </div>
            <a
              href="#gallery"
              className="rounded-full border border-white/40 bg-[#172b42]/90 px-3.5 py-1.5 text-[10.5px] font-bold text-white shadow-md transition hover:bg-[#f47724]"
            >
              Skip Route ↓
            </a>
          </div>
        </div>

        {/* Desktop Skip Route button cleanly in top-right sky corner */}
        <a
          href="#gallery"
          className="absolute right-5 top-4 z-20 hidden rounded-full border border-white/40 bg-[#172b42]/90 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-sm transition hover:bg-[#f47724] hover:text-white sm:inline-flex"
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
