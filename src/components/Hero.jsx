'use client'

import { useEffect, useMemo, useState } from 'react'
import { DEST_OPTIONS, MIN_OUTSTATION_KM, estimateFare, fleet, formatDateIN, mailto, wa } from '../data/site'
import { normalizeIndianPhone } from '../lib/validation'
import SelectDropdown from './SelectDropdown'

const TABS = [
  { id: 0, label: 'One Way', icon: 'car' },
  { id: 1, label: 'Round Trip', icon: 'swap' },
  { id: 2, label: 'Local', icon: 'pin' },
  { id: 3, label: 'Airport', icon: 'plane' },
]
const PKGS = ['4 hrs / 40 km', '8 hrs / 80 km', '12 hrs / 120 km']
const TIMES = Array.from({ length: 48 }, (_, i) => {
  const h = Math.floor(i / 2)
  const m = i % 2 ? '30' : '00'
  return `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`
})
// Local timezone YYYY-MM-DD (avoids UTC off-by-one bug between 12:00 AM and 5:30 AM IST)
const today = () => {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function TabIcon({ type, active }) {
  const cls = `h-4 w-4 shrink-0 ${active ? 'text-gold' : 'text-navy/75'}`
  if (type === 'plane') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
      </svg>
    )
  }
  if (type === 'pin') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
      </svg>
    )
  }
  if (type === 'swap') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
      </svg>
    )
  }
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1-3H8.2l-1 3zM7 14.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm10 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
    </svg>
  )
}

const Label = ({ children }) => (
  <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-navy">
    {children}
  </span>
)

const INPUT_BASE =
  'min-h-[44px] w-full rounded-lg border border-line bg-white py-2 pr-3 text-base font-medium text-graphite shadow-sm outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-gold focus:ring-2 focus:ring-gold/25 sm:min-h-[42px] sm:text-[13px]'

function FieldWithIcon({ icon, children }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy/65">
        {icon}
      </span>
      {children}
    </div>
  )
}

export default function Hero() {
  const [tab, setTab] = useState(0)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    from: '',
    to: '',
    date: '',
    time: '7:00 AM',
    pkg: PKGS[1],
    ret: '',
    website: '', // honeypot anti-bot field
  })
  const [minDate, setMinDate] = useState('')
  const [err, setErr] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(null)
  const [guideOpen, setGuideOpen] = useState(false)

  useEffect(() => {
    const t = today()
    setMinDate(t)

    // Support shareable booking prefill query params: ?trip=round&from=Lucknow&to=Ayodhya
    const params = new URLSearchParams(window.location.search)
    const tripParam = (params.get('trip') || '').toLowerCase()
    const fromParam = (params.get('from') || '').trim().slice(0, 100)
    const toParam = (params.get('to') || '').trim().slice(0, 100)
    if (tripParam === 'round') setTab(1)
    else if (tripParam === 'local') setTab(2)
    else if (tripParam === 'airport') setTab(3)
    else if (tripParam === 'oneway') setTab(0)

    setForm((prev) => ({
      ...prev,
      date: prev.date || t,
      from: fromParam || prev.from,
      to: toParam || prev.to,
    }))

    const onGuideState = (e) => setGuideOpen(Boolean(e?.detail))
    window.addEventListener('sk-guide-state', onGuideState)
    return () => window.removeEventListener('sk-guide-state', onGuideState)
  }, [])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const swap = () => setForm({ ...form, from: form.to, to: form.from })

  const isAirport = tab === 3
  const isLocal = tab === 2

  // Quick live fare preview inside Hero Booking Card (uses central estimateFare + 250 km/day minimum)
  const farePreview = useMemo(() => {
    const baseRate = fleet[0].perKm || 12 // Sedan base rate ₹12/km
    if (isAirport) return { label: 'Flat Airport Sedan', price: '₹799*' }
    if (isLocal) {
      if (form.pkg.startsWith('4')) return { label: 'Local 4hr/40km Sedan', price: '₹1,199*' }
      if (form.pkg.startsWith('12')) return { label: 'Local 12hr/120km Sedan', price: '₹2,499*' }
      return { label: 'Local 8hr/80km Sedan', price: '₹1,800*' }
    }
    const q = `${form.to} ${form.from}`.toLowerCase()
    const match = DEST_OPTIONS.find(
      (d) => !d.isLocal && d.keywords.some((kw) => q.includes(kw))
    )
    if (!match) return null
    const isRoundTrip = tab === 1
    const calc = estimateFare({ dest: match, perKm: baseRate, roundTrip: isRoundTrip })
    const city = match.label.split(' (')[0]
    const basis = calc.minApplied
      ? `Min ${MIN_OUTSTATION_KM} km/day billing`
      : `${isRoundTrip ? 'Round Trip' : 'One Way'} ~${calc.billableKm} km`
    return {
      label: `${city} (${basis}) · + Tolls`,
      price: `₹${calc.fare.toLocaleString('en-IN')}*`,
    }
  }, [isAirport, isLocal, form.pkg, form.to, form.from, tab])

  const placeholders = useMemo(
    () =>
      isAirport
        ? ['Pickup (Lucknow area or Airport)', 'Drop (Airport or Lucknow area)']
        : ['Enter Pickup Location', 'Enter Drop Location'],
    [isAirport]
  )

  const submit = async (e) => {
    e.preventDefault()
    if (form.website) return // silently ignore automated bot submissions
    if (!form.from.trim()) return setErr('Please enter pickup location')
    const validPhone = normalizeIndianPhone(form.phone)
    if (!validPhone) {
      return setErr('Please enter a valid 10-digit Indian mobile number (starting with 6–9)')
    }
    setErr('')
    setSaving(true)

    const payload = {
      source: 'hero_form',
      tripType: TABS[tab].label,
      name: form.name.trim().slice(0, 60) || 'Guest',
      phone: validPhone,
      from: form.from.trim().slice(0, 100),
      to: isLocal ? '' : form.to.trim().slice(0, 100),
      pkg: isLocal ? form.pkg : '',
      date: form.date,
      time: form.time,
      ret: tab === 1 ? form.ret : '',
    }

    const bookingId = `SK-${Date.now().toString(36).toUpperCase().slice(-5)}`
    const webhookUrl = process.env.NEXT_PUBLIC_FORM_WEBHOOK_URL
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...payload, id: bookingId }),
        })
      } catch {
        // Never block WhatsApp booking if optional webhook fails
      }
    }

    setSaving(false)

    const prettyDate = formatDateIN(payload.date)
    const prettyRet = payload.ret ? formatDateIN(payload.ret) : ''
    const waLines = [
      '*New Cab Booking Request*',
      `*SK TOUR & TRAVEL* · Ref: ${bookingId}`,
      '──────────────',
      `*Trip Type:* ${payload.tripType}`,
      `*Name:* ${payload.name}`,
      `*Mobile:* ${payload.phone}`,
      `*From:* ${payload.from}`,
      !isLocal && `*To:* ${payload.to || '-'}`,
      isLocal && `*Package:* ${payload.pkg}`,
      tab === 1 && `*Return Date:* ${prettyRet || '-'}`,
      `*Pickup Date:* ${prettyDate}`,
      `*Pickup Time:* ${payload.time}`,
      farePreview && `*Est. Sedan Fare:* ${farePreview.price} (+ tolls & ₹300/night after 10 PM if applicable)`,
      '──────────────',
      'Please confirm availability & final fare.',
    ].filter(Boolean)

    const mailLines = waLines.map((l) => l.replace(/\*/g, ''))
    const waUrl = wa(waLines.join('\n'))
    const mailUrl = mailto(
      `Cab Booking ${bookingId} — ${payload.tripType} (${payload.from}${payload.to ? ` to ${payload.to}` : ''})`,
      mailLines.join('\n')
    )
    setSaved({ ...payload, date: prettyDate, ret: prettyRet, id: bookingId, waUrl, mailUrl })
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-ivory text-navy"
    >
      {/* Mobile / Tablet (< lg): Clean airy Sky-Blue to Warm Ivory background (zero image clutter, blazing fast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, #d7e8f5 0%, #eef4f9 36%, #f7f4ed 100%)',
        }}
      />

      {/* Desktop (lg+): Full-bleed Bright Sky-Blue & Warm Ivory Atmospheric Heritage Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <img
          src="/brand/hero-lucknow-scene.webp"
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-[72%_44%] brightness-[1.08] contrast-[1.03] saturate-[1.08]"
        />
        {/* Light airy sky-blue tint on far left only — keeps airplane, Rumi Darwaza & sedan vivid! */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(210,231,245,0.68) 0%, rgba(236,244,250,0.42) 34%, rgba(247,244,237,0.12) 60%, rgba(247,244,237,0) 100%)',
          }}
        />
        {/* Subtle bottom softness into the Premium Blue strip */}
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              'linear-gradient(180deg, rgba(247,244,237,0) 0%, rgba(247,244,237,0.38) 100%)',
          }}
        />
      </div>

      {/* Main Responsive Stage */}
      <div className="container relative z-10 pb-7 pt-6 sm:pb-9 sm:pt-8 lg:pb-11 lg:pt-11">
        <div className="relative flex flex-col items-center lg:flex-row lg:items-end lg:gap-4">
          {/* Original Travel Guide Mascot — fixed compact height so Hero never stretches */}
          <div
            className={`animate-hero-in relative hidden shrink-0 transition-opacity duration-200 lg:block ${
              guideOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          >
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('sk-open-guide', { detail: 'guide' }))}
              aria-label="Open SK Yatra Tour Guide"
              title="Tap to open SK Yatra Guide, Fare Calc & Routes"
              className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
            >
              <img
                src="/assets/mascot/guide-point.webp"
                alt="SK Tour & Travel Guide welcoming visitors"
                className="h-[320px] w-auto -scale-x-100 select-none object-contain drop-shadow-[0_14px_22px_rgba(23,59,94,0.22)] transition-transform duration-300 group-hover:-translate-y-1 xl:h-[365px]"
                draggable={false}
              />
              <span className="-mt-1 inline-flex items-center gap-1.5 rounded-full bg-navy/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md transition group-hover:bg-gold group-hover:text-navy">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                Ask Yatra Guide
              </span>
            </button>
          </div>

          {/* Center / Main Column: Bright Headline + Trust Strip + Clean Ivory Booking Card */}
          <div className="w-full flex-1">
            {/* Headline Block */}
            <div
              className="animate-hero-in text-center lg:pl-2 lg:text-left"
              style={{ animationDelay: '0.06s' }}
            >
              <div className="mb-3 flex items-center justify-center gap-3 lg:hidden">
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('sk-open-guide', { detail: 'guide' }))}
                  aria-label="Open SK Yatra Tour Guide"
                  className={`shrink-0 cursor-pointer transition-opacity focus:outline-none ${
                    guideOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
                  }`}
                >
                  <img
                    src="/assets/mascot/guide-point.webp"
                    alt="SK Tour & Travel Guide"
                    className="h-24 w-auto -scale-x-100 select-none object-contain drop-shadow-md sm:h-28"
                    draggable={false}
                  />
                </button>
                <div className="text-left">
                  <h1 className="font-hero text-[clamp(1.6rem,5.4vw,2.4rem)] font-bold leading-[1.08] tracking-tight text-navy">
                    Best Cab Service in
                    <span className="block font-extrabold text-[#102a44]">Lucknow</span>
                  </h1>
                </div>
              </div>

              <h1 className="hidden font-hero text-[clamp(2.4rem,4.5vw,3.6rem)] font-bold leading-[1.05] tracking-tight text-navy lg:block">
                Best Cab Service in
                <span className="block font-extrabold text-[#102a44]">Lucknow</span>
              </h1>

              <p className="mx-auto mt-2 max-w-xl text-xs font-medium text-graphite sm:text-sm lg:mx-0 lg:text-[15px]">
                Outstation, Airport &amp; Pilgrimage Cabs at Clear Per-Km Rates.
              </p>

              {/* 4 Compact Consistent Trust Indicators */}
              <div className="mx-auto mt-4 grid max-w-md grid-cols-4 gap-2 text-center sm:max-w-lg lg:mx-0">
                {[
                  {
                    label: 'Safe &\nReliable',
                    icon: (
                      <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z" />
                    ),
                  },
                  {
                    label: '24/7\nService',
                    icon: (
                      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 10.4l3.3 2-.8 1.3L11 13V7h2v5.4z" />
                    ),
                  },
                  {
                    label: 'Multiple\nVehicles',
                    icon: (
                      <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1-3H8.2l-1 3zM7 14.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm10 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                    ),
                  },
                  {
                    label: 'Transparent\nPricing',
                    textIcon: '₹',
                  },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-1">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-navy/20 bg-white/85 text-navy shadow-sm sm:h-10 sm:w-10">
                      {item.textIcon ? (
                        <span className="font-hero text-base font-extrabold">{item.textIcon}</span>
                      ) : (
                        <svg className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          {item.icon}
                        </svg>
                      )}
                    </span>
                    <span className="whitespace-pre-line text-[10px] font-semibold leading-tight text-navy sm:text-[11px]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Glassmorphic Warm Ivory Booking Card with Subtle Royal Gold Border */}
            <form
              onSubmit={submit}
              id="booking"
              className="animate-hero-in relative mt-5 w-full max-w-[820px] scroll-mt-[96px] rounded-2xl px-3.5 pb-4 pt-4 text-left text-graphite sm:mt-8 sm:px-6 sm:pb-5 sm:pt-8 lg:mt-8"
              style={{
                animationDelay: '0.16s',
                background:
                  'linear-gradient(135deg, rgba(247, 244, 237, 0.72) 0%, rgba(255, 255, 255, 0.54) 100%)',
                backdropFilter: 'blur(14px) saturate(145%)',
                WebkitBackdropFilter: 'blur(14px) saturate(145%)',
                border: '1.5px solid rgba(212, 175, 98, 0.78)',
                boxShadow:
                  '0 20px 46px -18px rgba(23, 59, 94, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
              }}
            >
              {/* Floating Centered Glassmorphic Pill Tabs (integrated cleanly on mobile, floating on sm+) */}
              {!saved && (
                <div
                  role="tablist"
                  aria-label="Trip type"
                  className="mx-auto mb-3.5 grid w-full max-w-[500px] grid-cols-2 gap-1 rounded-xl border border-gold/50 bg-white/85 p-1 shadow-[0_8px_22px_-10px_rgba(23,59,94,0.28)] backdrop-blur-md sm:-mt-[50px] sm:mb-4 sm:grid-cols-4 sm:rounded-full"
                >
                  {TABS.map((t, i) => {
                    const active = tab === i
                    return (
                      <button
                        key={t.label}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTab(i)}
                        className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold transition sm:rounded-full ${
                          active
                            ? 'bg-navy text-white shadow-sm'
                            : 'text-navy hover:bg-paper'
                        }`}
                      >
                        <TabIcon type={t.icon} active={active} />
                        <span>{t.label}</span>
                      </button>
                    )
                  })}
                </div>
              )}

              {saved ? (
                <div className="py-2 text-center">
                  <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-700">
                    ✓
                  </div>
                  <h2 className="font-hero text-xl font-bold text-navy sm:text-2xl">
                    Booking Request Ready!
                  </h2>
                  <p className="mx-auto mt-1.5 max-w-md text-sm text-graphite">
                    Thank you <b>{saved.name}</b>! Your <b>{saved.tripType}</b> request (Ref:{' '}
                    <b className="text-navy">{saved.id}</b>) is ready. We will confirm on{' '}
                    <b>{saved.phone}</b> shortly.
                  </p>
                  <div className="mx-auto mt-3 max-w-md rounded-lg border border-line bg-white p-3 text-left text-xs text-graphite sm:text-sm">
                    <p><b>From:</b> {saved.from}</p>
                    {saved.to && <p><b>To:</b> {saved.to}</p>}
                    {saved.pkg && <p><b>Package:</b> {saved.pkg}</p>}
                    <p><b>Pickup:</b> {saved.date} at {saved.time}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <a
                      href={saved.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-wa px-6 font-hero text-sm font-bold uppercase tracking-wider"
                    >
                      Send on WhatsApp
                    </a>
                    <a
                      href={saved.mailUrl}
                      className="btn rounded-lg border border-navy/25 bg-white px-5 text-sm font-semibold text-navy hover:bg-paper"
                    >
                      Send via Email
                    </a>
                    <button
                      type="button"
                      onClick={() => setSaved(null)}
                      className="btn rounded-lg border border-line bg-white px-5 text-sm text-navy hover:bg-paper"
                    >
                      Book Another
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Row 1: From ⇄ To (or Package) | Pick Up Date | Pick Up Time */}
                  <div
                    className={`relative grid gap-3 md:grid-cols-2 lg:items-end lg:gap-2.5 ${
                      isLocal
                        ? 'lg:grid-cols-[1.35fr_1.1fr_0.9fr_0.9fr]'
                        : 'lg:grid-cols-[1.15fr_auto_1.15fr_0.85fr_0.85fr]'
                    }`}
                  >
                    <div>
                      <Label>From</Label>
                      <FieldWithIcon
                        icon={
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                          </svg>
                        }
                      >
                        <input
                          value={form.from}
                          onChange={set('from')}
                          placeholder={placeholders[0]}
                          maxLength={100}
                          className={`${INPUT_BASE} pl-9`}
                          aria-label="Pickup location"
                        />
                      </FieldWithIcon>
                    </div>

                    {!isLocal && (
                      <button
                        type="button"
                        onClick={swap}
                        aria-label="Swap locations"
                        className="grid h-8 w-8 place-items-center justify-self-end rounded-full bg-gold text-xs font-bold text-navy shadow-sm transition hover:scale-110 md:hidden lg:mb-1.5 lg:grid lg:justify-self-center"
                      >
                        ⇄
                      </button>
                    )}

                    {isLocal ? (
                      <div>
                        <Label>Package</Label>
                        <SelectDropdown
                          compact
                          ariaLabel="Local package"
                          value={form.pkg}
                          options={PKGS}
                          onChange={(val) => setForm((prev) => ({ ...prev, pkg: val }))}
                        />
                      </div>
                    ) : (
                      <div>
                        <Label>To</Label>
                        <FieldWithIcon
                          icon={
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                            </svg>
                          }
                        >
                          <input
                            value={form.to}
                            onChange={set('to')}
                            placeholder={placeholders[1]}
                            maxLength={100}
                            className={`${INPUT_BASE} pl-9`}
                            aria-label="Drop location"
                          />
                        </FieldWithIcon>
                      </div>
                    )}

                    <div>
                      <Label>Pick Up Date</Label>
                      <input
                        type="date"
                        min={minDate}
                        value={form.date}
                        onChange={set('date')}
                        className={`${INPUT_BASE} pl-3`}
                      />
                    </div>

                    <div>
                      <Label>Pick Up Time</Label>
                      <SelectDropdown
                        compact
                        ariaLabel="Pick up time"
                        value={form.time}
                        options={TIMES}
                        onChange={(val) => setForm((prev) => ({ ...prev, time: val }))}
                      />
                    </div>
                  </div>

                  {/* Row 2: Your Name | Mobile Number * | (Return Date) | Royal Gold Book Now CTA */}
                  <div
                    className={`mt-3 grid gap-3 md:grid-cols-2 lg:items-end lg:gap-2.5 ${
                      tab === 1
                        ? 'lg:grid-cols-[1fr_1fr_0.85fr_1.05fr]'
                        : 'lg:grid-cols-[1fr_1fr_1.05fr]'
                    }`}
                  >
                    <div>
                      <Label>Your Name</Label>
                      <FieldWithIcon
                        icon={
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
                          </svg>
                        }
                      >
                        <input
                          value={form.name}
                          onChange={set('name')}
                          placeholder="Enter your name"
                          maxLength={60}
                          className={`${INPUT_BASE} pl-9`}
                          aria-label="Your name"
                        />
                      </FieldWithIcon>
                    </div>

                    <div>
                      <Label>Mobile Number *</Label>
                      <FieldWithIcon
                        icon={
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.22 2.21z" />
                          </svg>
                        }
                      >
                        <input
                          type="tel"
                          inputMode="numeric"
                          value={form.phone}
                          onChange={set('phone')}
                          placeholder="10-digit mobile number"
                          maxLength={15}
                          className={`${INPUT_BASE} pl-9`}
                          aria-label="Mobile number"
                          required
                        />
                      </FieldWithIcon>
                      <input
                        type="text"
                        name="website"
                        value={form.website}
                        onChange={set('website')}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="hidden"
                      />
                    </div>

                    {tab === 1 && (
                      <div>
                        <Label>Return Date</Label>
                        <input
                          type="date"
                          min={form.date}
                          value={form.ret}
                          onChange={set('ret')}
                          className={`${INPUT_BASE} pl-3`}
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={saving}
                      className="flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold px-5 py-2.5 font-hero text-sm font-extrabold uppercase tracking-wider text-navy shadow-[0_8px_20px_-6px_rgba(212,175,98,0.65)] transition hover:brightness-105 active:translate-y-px disabled:opacity-70"
                    >
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-navy text-[11px] text-gold">
                        →
                      </span>
                      <span>{saving ? 'Booking...' : 'Book Now'}</span>
                    </button>
                  </div>

                  {farePreview && (
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gold/45 bg-gold/15 px-3 py-1.5 text-xs text-navy">
                      <span className="font-semibold">Est. Sedan Fare · {farePreview.label}</span>
                      <span className="font-hero text-sm font-extrabold text-navy">
                        {farePreview.price}
                      </span>
                    </div>
                  )}

                  {err && (
                    <p className="mt-2.5 text-center text-xs font-semibold text-red-600" role="alert">
                      {err}
                    </p>
                  )}
                </>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Clean Premium Blue Bottom Strip */}
      <div className="relative z-10 border-t-2 border-gold bg-navy text-white">
        <div className="container flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-3 text-xs font-medium sm:justify-between sm:text-sm">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5">
            {[
              '24/7 Available',
              'Zero Hidden Charges',
              'Verified Drivers',
              'Comfortable Ride',
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5 text-white/95">
                <span className="text-gold">✓</span>
                {item}
              </span>
            ))}
          </div>
          <p className="hidden font-hero text-sm font-bold italic tracking-wide text-gold lg:block">
            Explore More. Travel Better.
          </p>
        </div>
      </div>
    </section>
  )
}
