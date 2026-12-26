'use client'

import { useCallback, useEffect, useState } from 'react'
import { site } from '../data/site'

const STORAGE_KEY = 'sk-intro-seen'
const HOLD_MS = 1400
const EXIT_MS = 600

// Lightweight GPU-only drifting golden bokeh dots (reduced count for zero overdraw)
const BOKEH_DOTS = [
  { left: '16%', bottom: '26%', size: 6, delay: '0.1s', dur: '3.0s' },
  { left: '34%', bottom: '20%', size: 8, delay: '0.4s', dur: '3.5s' },
  { left: '56%', bottom: '18%', size: 6, delay: '0.2s', dur: '3.2s' },
  { left: '74%', bottom: '26%', size: 9, delay: '0.6s', dur: '3.7s' },
  { left: '88%', bottom: '32%', size: 5, delay: '0.8s', dur: '3.1s' },
]

// Highway speed-light streaks (pure transform + opacity)
const STREAKS = [
  { top: '78%', width: '32%', delay: '0.0s', dur: '1.8s', opacity: 0.7 },
  { top: '86%', width: '40%', delay: '0.6s', dur: '2.0s', opacity: 0.5 },
]

/**
 * Luxury Cinematic Intro Splash with 60fps Video-Feel Motion & Split-Curtain Reveal.
 * - Multi-layer film choreography: Ken Burns camera push-in, cinema letterbox bars,
 *   anamorphic golden lens flare pan, rolling highway speed-light streaks,
 *   drifting bokeh particles, logo focus-in with gold sweep, and smooth Split-Curtain exit.
 * - Plays once per browser session (sessionStorage) so repeat navigation stays instant.
 * - Drop any real /brand/intro.mp4 and pass videoSrc="/brand/intro.mp4" to swap backdrop.
 */
export default function IntroSplash({ videoSrc = '' }) {
  // Starts in 'playing' immediately on Frame 0 (zero Hero flash!).
  // Returning visitors in same session are hidden synchronously by html.sk-no-intro CSS.
  const [stage, setStage] = useState('playing') // 'playing' | 'exiting' | 'done'

  const finishIntro = useCallback(() => {
    setStage((prev) => {
      if (prev === 'exiting' || prev === 'done') return prev
      try {
        sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        // Ignore restricted storage errors
      }
      return 'exiting'
    })
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (document.documentElement.classList.contains('sk-no-intro')) {
      setStage('done')
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const exitTimer = setTimeout(finishIntro, HOLD_MS)
    const onKey = (e) => {
      if (e.key === 'Escape') finishIntro()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      clearTimeout(exitTimer)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [finishIntro])

  useEffect(() => {
    if (stage !== 'exiting') return
    document.body.style.overflow = ''
    const doneTimer = setTimeout(() => setStage('done'), EXIT_MS)
    return () => clearTimeout(doneTimer)
  }, [stage])

  if (stage === 'done') return null

  const exiting = stage === 'exiting'

  return (
    <div
      id="sk-intro"
      role="dialog"
      aria-modal="true"
      aria-label={`Welcome to ${site.name}`}
      className="fixed inset-0 z-[100] overflow-hidden"
    >
        {/* Left Split-Curtain Panel */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#081728] transition-transform duration-[600ms] ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform ${
          exiting ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="absolute inset-y-0 right-0 w-[1.5px] bg-gradient-to-b from-transparent via-gold/90 to-transparent" />
      </div>

      {/* Right Split-Curtain Panel */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#081728] transition-transform duration-[600ms] ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform ${
          exiting ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="absolute inset-y-0 left-0 w-[1.5px] bg-gradient-to-b from-transparent via-gold/90 to-transparent" />
      </div>

      {/* Full-Viewport Cinematic Stage */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ease-out ${
          exiting ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Dynamic Camera Push-In Backdrop */}
        {videoSrc ? (
          <video
            src={videoSrc}
            autoPlay
            muted
            playsInline
            loop
            className="animate-sk-ken-burns absolute inset-0 h-full w-full object-cover opacity-80"
          />
        ) : (
          <img
            src="/brand/intro-backdrop.webp"
            alt=""
            aria-hidden="true"
            decoding="sync"
            className="animate-sk-ken-burns absolute inset-0 h-full w-full object-cover object-center opacity-90"
          />
        )}

        {/* Moody Deep Navy & Warm Horizon Color Grade */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(23,59,94,0.16) 0%, rgba(12,32,53,0.58) 58%, rgba(6,16,30,0.88) 100%)',
          }}
        />

        {/* Subtle Rolling Highway Speed-Light Streaks */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {STREAKS.map((s, idx) => (
            <span
              key={idx}
              className="animate-sk-streak absolute left-0 h-[2px] rounded-full"
              style={{
                top: s.top,
                width: s.width,
                animationDelay: s.delay,
                animationDuration: s.dur,
                opacity: s.opacity,
                background:
                  'linear-gradient(90deg, rgba(212,175,98,0) 0%, rgba(240,216,150,0.85) 55%, rgba(255,255,255,0.9) 85%, rgba(255,255,255,0) 100%)',
              }}
            />
          ))}
        </div>

        {/* Drifting Golden Bokeh / Atmospheric Dust Particles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {BOKEH_DOTS.map((dot, idx) => (
            <span
              key={idx}
              className="animate-sk-bokeh absolute rounded-full bg-[#f0d896]"
              style={{
                left: dot.left,
                bottom: dot.bottom,
                width: dot.size,
                height: dot.size,
                animationDelay: dot.delay,
                animationDuration: dot.dur,
              }}
            />
          ))}
        </div>

        {/* Sweeping Anamorphic Golden Lens Flare Behind Logo */}
        <div
          aria-hidden="true"
          className="animate-sk-flare-pan pointer-events-none absolute left-0 top-[34%] h-[3px] w-[55%] rounded-full sm:top-[32%]"
          style={{
            background:
              'linear-gradient(90deg, rgba(212,175,98,0) 0%, rgba(212,175,98,0.65) 45%, rgba(255,251,235,0.95) 50%, rgba(212,175,98,0.65) 55%, rgba(212,175,98,0) 100%)',
          }}
        />

        {/* Cinema Letterbox Bars (smoothly retract on exit) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-8 bg-[#050d18]/90 transition-transform duration-500 sm:h-11 ${
            exiting ? '-translate-y-full' : 'animate-sk-letterbox-top'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-[#050d18]/90 transition-transform duration-500 sm:h-11 ${
            exiting ? 'translate-y-full' : 'animate-sk-letterbox-bot'
          }`}
        />

        {/* Skip Intro Button */}
        <button
          type="button"
          onClick={finishIntro}
          className="absolute right-4 top-10 z-20 rounded-full border border-white/25 bg-[#0c2035]/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-white/90 transition hover:border-gold hover:bg-gold hover:text-navy sm:right-6 sm:top-14"
        >
          Skip ›
        </button>

        {/* Logo Reveal Centerpiece (upper twilight sky above SUV & Rumi Darwaza) */}
        <div className="animate-sk-logo-rise relative z-10 -mt-20 flex flex-col items-center px-6 text-center sm:-mt-28 md:-mt-32">
          <div className="relative overflow-hidden rounded-2xl px-4 py-2">
            <img
              src="/brand/logo-transparent.png"
              alt={`${site.name} — ${site.tagline}`}
              className="mx-auto h-24 w-auto object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)] sm:h-32 md:h-36"
            />
            <span
              aria-hidden="true"
              className="animate-sk-gold-sweep pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-[#f5e3ac]/55 to-transparent"
            />
          </div>

          <p className="animate-sk-tagline mt-3 font-hero text-[11px] font-bold uppercase tracking-[0.28em] text-gold sm:text-xs">
            {site.tagline}
          </p>

          {/* Center-Expanding Royal Gold Hairline */}
          <div className="mt-4 h-[1.5px] w-44 overflow-hidden rounded-full bg-white/15 sm:w-56">
            <div className="animate-sk-progress-line h-full w-full bg-gradient-to-r from-transparent via-[#f0d896] to-transparent" />
          </div>

          <p className="mt-3 text-[11px] font-medium tracking-[0.18em] text-white/75 uppercase">
            Lucknow · Ayodhya · Varanasi · Prayagraj
          </p>
        </div>
      </div>
    </div>
  )
}
