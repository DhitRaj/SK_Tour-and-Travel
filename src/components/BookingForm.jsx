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
  'min-h-[44px] w-full rounded-lg border border-line bg-white py-2 pr-3 text-base font-medium text-[#172b42] shadow-sm outline-none transition placeholder:font-normal placeholder:text-[#77736d]/70 focus:border-gold focus:ring-2 focus:ring-gold/25 sm:min-h-[42px] sm:text-[13px]'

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

export default function BookingForm() {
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
    website: '',
  })
  const [minDate, setMinDate] = useState('')
  const [err, setErr] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(null)

  useEffect(() => {
    const t = today()
    setMinDate(t)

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
  }, [])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const swap = () => setForm({ ...form, from: form.to, to: form.from })

  const isAirport = tab === 3
  const isLocal = tab === 2

  const farePreview = useMemo(() => {
    const baseRate = fleet[0].perKm || 12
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
    if (form.website) return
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
    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, id: bookingId }),
      })
    } catch {
      // Never block WhatsApp booking if network/cache endpoint is unavailable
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
    <form
      onSubmit={submit}
      id="booking"
      className="animate-hero-in relative h-auto w-full scroll-mt-[84px] overflow-visible rounded-[22px] border border-[#efe8dc] bg-white px-4 pb-5 pt-4 text-left text-graphite shadow-[0_24px_54px_-18px_rgba(12,34,64,0.22)] sm:px-6 sm:pb-6 sm:pt-7"
      style={{ animationDelay: '0.18s' }}
    >
      {!saved && (
        <div
          role="tablist"
          aria-label="Trip type"
          className="mx-auto mb-4 grid w-full max-w-[540px] grid-cols-2 gap-1 rounded-2xl border border-[#ece5d9] bg-white p-1 shadow-[0_10px_28px_-10px_rgba(12,34,64,0.18)] sm:-mt-[48px] sm:mb-5 sm:grid-cols-4 sm:rounded-full"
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
                className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:rounded-full ${
                  active
                    ? 'bg-[#172b42] text-white shadow-sm'
                    : 'text-[#172b42] hover:bg-[#ede0d1]'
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
          <div className="mx-auto mt-3 max-w-md rounded-lg border border-line bg-paper/50 p-3 text-left text-xs text-graphite sm:text-sm">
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
              className="btn-wa rounded-full px-6 font-body text-sm font-bold tracking-wide"
            >
              Send on WhatsApp
            </a>
            <a
              href={saved.mailUrl}
              className="btn rounded-full border border-navy/25 bg-white px-5 text-sm font-semibold text-navy hover:bg-paper"
            >
              Send via Email
            </a>
            <button
              type="button"
              onClick={() => setSaved(null)}
              className="btn rounded-full border border-line bg-white px-5 text-sm text-navy hover:bg-paper"
            >
              Book Another
            </button>
          </div>
        </div>
      ) : (
        <>
          <div
            className={`relative grid gap-3 md:grid-cols-2 lg:items-end lg:gap-2.5 ${
              isLocal
                ? 'lg:grid-cols-[1.35fr_1.15fr_0.95fr_0.95fr]'
                : 'lg:grid-cols-[1.2fr_auto_1.2fr_0.9fr_0.9fr]'
            }`}
          >
            <div>
              <Label>From</Label>
              <FieldWithIcon
                icon={
                  <svg className="h-4 w-4 text-[#172b42]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                }
              >
                <input
                  value={form.from}
                  onChange={set('from')}
                  placeholder={placeholders[0]}
                  maxLength={100}
                  className={`${INPUT_BASE} rounded-xl border-[#e5dfd3] pl-9`}
                  aria-label="Pickup location"
                />
              </FieldWithIcon>
            </div>

            {!isLocal && (
              <button
                type="button"
                onClick={swap}
                aria-label="Swap locations"
                className="mx-auto -my-1.5 z-10 grid h-9 w-9 place-items-center rounded-full bg-[#f47724] text-sm font-bold text-white shadow-[0_6px_14px_-4px_rgba(244,119,36,0.52)] transition hover:scale-110 hover:bg-[#d96416] md:hidden lg:mx-0 lg:my-0 lg:mb-1 lg:grid lg:justify-self-center"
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
                    <svg className="h-4 w-4 text-[#172b42]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                    </svg>
                  }
                >
                  <input
                    value={form.to}
                    onChange={set('to')}
                    placeholder={placeholders[1]}
                    maxLength={100}
                    className={`${INPUT_BASE} rounded-xl border-[#e5dfd3] pl-9`}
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
                className={`${INPUT_BASE} rounded-xl border-[#e5dfd3] pl-3`}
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

          <div
            className={`mt-3 grid gap-3 border-t border-line/70 pt-3 md:grid-cols-2 lg:items-end lg:gap-2.5 ${
              tab === 1
                ? 'lg:grid-cols-[1fr_1fr_0.85fr_1.1fr_0.85fr]'
                : 'lg:grid-cols-[1fr_1fr_1.2fr_0.9fr]'
            }`}
          >
            <div>
              <Label>Your Name</Label>
              <FieldWithIcon
                icon={
                  <svg className="h-4 w-4 text-[#172b42]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
                  </svg>
                }
              >
                <input
                  value={form.name}
                  onChange={set('name')}
                  placeholder="Enter your name"
                  maxLength={60}
                  className={`${INPUT_BASE} rounded-xl border-[#e5dfd3] pl-9`}
                  aria-label="Your name"
                />
              </FieldWithIcon>
            </div>

            <div>
              <Label>Mobile Number *</Label>
              <FieldWithIcon
                icon={
                  <svg className="h-4 w-4 text-[#172b42]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
                  className={`${INPUT_BASE} rounded-xl border-[#e5dfd3] pl-9`}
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
                  className={`${INPUT_BASE} rounded-xl border-[#e5dfd3] pl-3`}
                />
              </div>
            )}

            {farePreview ? (
              <div className="flex min-h-[42px] flex-wrap items-center justify-between gap-2 rounded-xl border border-[#f47724]/30 bg-[#fdefe4] px-3.5 py-2 text-xs text-[#172b42]">
                <span className="font-semibold">Est. Sedan Fare · {farePreview.label}</span>
                <span className="font-body text-sm font-extrabold text-[#d96416] tabular-nums">
                  {farePreview.price}
                </span>
              </div>
            ) : (
              <div className="hidden min-h-[42px] items-center gap-2 rounded-xl bg-[#f8f1e9] px-3.5 py-2 text-xs font-medium text-[#172b42]/85 lg:flex">
                <span className="font-bold text-[#f47724]">✓</span>
                <span>Instant confirmation via WhatsApp</span>
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="hidden min-h-[44px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#f47724] px-6 py-2.5 font-body text-sm font-bold tracking-wide text-white shadow-[0_10px_22px_-6px_rgba(244,119,36,0.48)] transition hover:bg-[#d96416] active:translate-y-px disabled:opacity-70 lg:flex"
            >
              <span>{saving ? 'Booking...' : 'Book Now'}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="mt-3 flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#f47724] px-5 py-2.5 font-body text-sm font-bold tracking-wide text-white shadow-[0_10px_22px_-6px_rgba(244,119,36,0.48)] transition hover:bg-[#d96416] active:translate-y-px disabled:opacity-70 lg:hidden"
          >
            <span>{saving ? 'Booking...' : 'Book Now'}</span>
            <span aria-hidden="true">→</span>
          </button>

          {!isLocal && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#ddd0c0]/60 pt-3">
              <span className="mr-1 text-[10px] font-bold uppercase tracking-wider text-[#77736d]">
                Popular:
              </span>
              {[
                ['Ayodhya', 0, 'Ayodhya (Ram Mandir)'],
                ['Varanasi', 0, 'Varanasi (Kashi)'],
                ['Prayagraj', 0, 'Prayagraj (Sangam)'],
                ['Naimisharanya', 0, 'Naimisharanya'],
                ['Airport', 3, 'Amausi Airport (LKO)'],
              ].map(([label, targetTab, destLabel]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setTab(targetTab)
                    setForm((prev) => ({
                      ...prev,
                      from: prev.from.trim() || 'Lucknow',
                      to: destLabel,
                    }))
                  }}
                  className="rounded-full border border-[#ddd0c0] bg-[#f8f1e9] px-2.5 py-1 text-[11px] font-semibold text-[#172b42] transition hover:border-[#f47724] hover:bg-[#fdefe4] hover:text-[#d96416]"
                >
                  {label}
                </button>
              ))}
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
  )
}
