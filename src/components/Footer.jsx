'use client'

import { useState } from 'react'
import { fleet, mailto, packages, site, wa } from '../data/site'
import { normalizeIndianPhone } from '../lib/validation'
import SelectDropdown from './SelectDropdown'

const SERVICE_OPTIONS = [...fleet.map((f) => f.title), ...packages.map((p) => p.title)]

export function Contact() {
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(null)
  const [err, setErr] = useState('')
  const [service, setService] = useState(SERVICE_OPTIONS[0])

  const onSubmit = async (e) => {
    e.preventDefault()
    const fd = new FormData(e.target)
    const data = Object.fromEntries(fd)
    if (data.website) return // silently ignore automated bot submissions
    const validPhone = normalizeIndianPhone(data.Phone)
    if (!validPhone) {
      setErr('Please enter a valid 10-digit Indian mobile number (starting with 6–9).')
      return
    }
    setErr('')
    setSaving(true)

    const id = `SK-${Date.now().toString(36).toUpperCase().slice(-5)}`
    const safeName = String(data.Name || '').trim().slice(0, 60)
    const safeDetails = String(data.Details || '').trim().slice(0, 400)
    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          source: 'callback_form',
          tripType: String(data.Service || 'Callback').slice(0, 30),
          name: safeName,
          phone: validPhone,
          from: String(data.Service || 'Lucknow').slice(0, 100),
          to: safeDetails.slice(0, 100),
        }),
      })
    } catch {
      // Never block WhatsApp fallback if API is unreachable
    }

    setSaving(false)
    const waLines = [
      '*Callback Request*',
      `*SK TOUR & TRAVEL* · Ref: ${id}`,
      '──────────────',
      `*Name:* ${safeName}`,
      `*Mobile:* ${validPhone}`,
      `*Service:* ${data.Service}`,
      safeDetails && `*Details:* ${safeDetails}`,
      '──────────────',
      'Please call back with availability & quote.',
    ].filter(Boolean)

    const mailLines = waLines.map((l) => l.replace(/\*/g, ''))
    const waUrl = wa(waLines.join('\n'))
    const mailUrl = mailto(`Callback Request ${id} — ${data.Service}`, mailLines.join('\n'))
    setDone({ id, name: safeName, waUrl, mailUrl })
    window.open(waUrl, '_blank', 'noopener,noreferrer')
    e.target.reset()
    setService(SERVICE_OPTIONS[0])
  }

  return (
    <section id="contact" className="section bg-white">
      <div className="container grid overflow-hidden rounded-3xl border border-[#ddd0c0] bg-white shadow-[0_18px_46px_-22px_rgba(23,43,66,0.18)] lg:grid-cols-5">
        <div
          className="p-6 text-white sm:p-10 lg:col-span-2"
          style={{
            background: 'linear-gradient(155deg, #172b42 0%, #24405f 100%)',
          }}
        >
          <h2 className="h-sec !text-white">Talk to us, any hour</h2>
          <p className="mt-3 text-white">
            Trip, wedding bus, corporate car or yatra. Call or WhatsApp and we reply fast.
          </p>
          <dl className="mt-8 space-y-5 text-sm">
            <div>
              <dt className="text-white/90">Call</dt>
              <dd className="font-body text-2xl font-extrabold tabular-nums sm:text-3xl">
                <a href={`tel:${site.phone}`}>{site.phone}</a>
              </dd>
              {site.phone2 && (
                <dd>
                  <a href={`tel:${site.phone2}`}>{site.phone2}</a>
                </dd>
              )}
            </div>
            <div>
              <dt className="text-white/90">WhatsApp</dt>
              <dd>
                <a
                  href={wa('Hello, I need cab service')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline"
                >
                  Start a chat
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-white/90">Office</dt>
              <dd>{site.address}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 p-6 sm:p-8 lg:col-span-3">
          <h3 className="font-hero text-2xl font-bold text-navy sm:text-3xl">
            Request a Callback
          </h3>
          {done && (
            <div className="rounded-xl border border-green-300 bg-green-50 p-3 text-sm text-green-900">
              <p>
                <b>Saved!</b> Thank you {done.name}
                {done.id ? ` (Ref: ${done.id})` : ''}. Our team will call you soon.
              </p>
              <div className="mt-2 flex flex-wrap gap-4">
                <a
                  href={done.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-bold text-green-800 underline"
                >
                  Send on WhatsApp →
                </a>
                <a
                  href={done.mailUrl}
                  className="inline-block font-bold text-navy underline"
                >
                  Send via Email →
                </a>
              </div>
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="Name" maxLength={60} className="field" placeholder="Full name" required />
            <input
              name="Phone"
              type="tel"
              inputMode="numeric"
              maxLength={15}
              className="field"
              placeholder="10-digit mobile number"
              required
            />
          </div>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <SelectDropdown
            name="Service"
            ariaLabel="Select service"
            value={service}
            options={SERVICE_OPTIONS}
            onChange={setService}
          />
          <textarea
            name="Details"
            rows="4"
            maxLength={400}
            className="field"
            placeholder="Travel date, destination, passengers"
          />
          {err && (
            <p className="text-xs font-medium text-red-600" role="alert">
              {err}
            </p>
          )}
          <button
            type="submit"
            disabled={saving}
            className="btn-cta w-full rounded-full py-3.5 font-body text-sm font-bold tracking-wide text-white disabled:opacity-70"
          >
            {saving ? 'Sending...' : 'Request Callback & WhatsApp'}
          </button>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  const ColHead = ({ children }) => (
    <h4 className="mb-4 font-hero text-lg font-bold text-[#172b42]">
      {children}
    </h4>
  )

  return (
    <footer className="border-t border-[#ddd0c0] bg-[#ede0d1] text-sm text-[#77736d]">
      {/* Refined Inset Editorial CTA Card */}
      <div className="container pt-10 sm:pt-12">
        <div
          className="flex flex-col items-start justify-between gap-6 rounded-3xl px-6 py-8 text-white shadow-[0_20px_48px_-22px_rgba(23,43,66,0.34)] sm:flex-row sm:items-center sm:px-10 sm:py-10"
          style={{ background: 'linear-gradient(135deg, #172b42 0%, #24405f 100%)' }}
        >
          <div className="max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f47724]">
              24/7 Dispatch Desk
            </span>
            <p className="mt-1.5 font-hero text-2xl font-bold leading-snug text-white sm:text-3xl">
              Need a cab from Lucknow? We&apos;re ready whenever you are.
            </p>
          </div>
          <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto sm:shrink-0">
            <a
              href={wa('Hello, I want to book a cab')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#f47724] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(244,119,36,0.5)] transition hover:bg-[#d96416] sm:flex-none"
            >
              <span>WhatsApp Now</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={`tel:${site.phone}`}
              className="inline-flex flex-1 items-center justify-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:flex-none"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Editorial Footer Columns on Warm Beige (#EDE0D1) */}
      <div className="container grid gap-9 pb-12 pt-12 sm:gap-10 sm:pt-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
              if (window.location.hash) window.history.replaceState(null, '', window.location.pathname)
            }}
            className="mb-4 inline-flex items-center gap-2.5"
            aria-label={site.name}
          >
            <img
              src="/brand/sk-mark-transparent.png"
              alt={site.name}
              className="h-9 w-auto object-contain"
            />
            <div className="leading-tight">
              <span className="block font-hero text-base font-bold text-[#172b42]">
                SK Tour &amp; Travel
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#77736d]">
                Explore More · Travel Better
              </span>
            </div>
          </a>
          <p className="leading-relaxed text-[#77736d]">
            Cab rental, airport transfers, pilgrimage packages, Tempo Travellers and
            luxury buses in Lucknow, UP.
          </p>
          <ul className="mt-4 space-y-1.5 font-medium text-[#172b42]">
            <li>
              <a href={`tel:${site.phone}`} className="transition hover:text-[#f47724]">
                {site.phone}
              </a>
            </li>
            {site.phone2 && (
              <li>
                <a href={`tel:${site.phone2}`} className="transition hover:text-[#f47724]">
                  {site.phone2}
                </a>
              </li>
            )}
            <li className="break-all font-normal text-[#77736d]">
              <a
                href={mailto('Cab Booking Inquiry — SK TOUR & TRAVEL', 'Namaste SK TOUR & TRAVEL,\n\nI want to inquire about cab booking.\n')}
                className="transition hover:text-[#f47724] hover:underline"
              >
                {site.email}
              </a>
            </li>
          </ul>
          <div className="mt-4 flex gap-2">
            {[
              ['f', site.fb, 'Facebook'],
              ['ig', site.ig, 'Instagram'],
              ['G', site.google, 'Google Business'],
            ]
              .filter(([, href]) => href && href !== '#')
              .map(([label, href, name]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid h-9 w-9 place-items-center rounded-full border border-[#ddd0c0] bg-white text-xs font-bold text-[#172b42] transition hover:border-[#f47724] hover:bg-[#f47724] hover:text-white"
                >
                  {label}
                </a>
              ))}
          </div>
        </div>

        <div>
          <ColHead>Fleet &amp; Rates</ColHead>
          <ul className="space-y-2">
            {[...fleet.map((f) => f.title), 'Lucknow Airport Taxi'].map((t) => (
              <li key={t}>
                <a href="#fleet" className="transition hover:text-[#172b42] hover:underline">
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ColHead>Tour Packages</ColHead>
          <ul className="space-y-2">
            {packages.map((p) => (
              <li key={p.title}>
                <a href="#packages" className="transition hover:text-[#172b42] hover:underline">
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ColHead>Google Verified</ColHead>
          <div className="rounded-2xl border border-[#ddd0c0] bg-white p-5 shadow-[0_10px_28px_-18px_rgba(23,43,66,0.16)]">
            <p className="font-body text-4xl font-extrabold tracking-tight text-[#172b42] tabular-nums">
              <span className="text-[#f47724]">★</span> {site.rating}
            </p>
            <p className="mt-1 text-xs text-[#77736d]">Rated by 500+ passengers on Google</p>
            <a
              href={site.google}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#172b42] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#f47724]"
            >
              Open Google Profile
            </a>
          </div>
          <p className="mb-2 mt-4 text-xs font-semibold text-[#172b42]">We accept</p>
          <div className="flex flex-wrap gap-2">
            {['UPI', 'Cash', 'Net Banking'].map((p) => (
              <span
                key={p}
                className="rounded-full border border-[#ddd0c0] bg-[#f8f1e9] px-3 py-1 text-xs font-medium text-[#172b42]"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Bottom Legal & Route Bar */}
      <div className="border-t border-[#ddd0c0] bg-[#f8f1e9]/60">
        <div className="container py-5 text-center text-xs text-[#77736d]">
          <div className="mb-2.5 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-[11px]">
            <a href="/lucknow-to-ayodhya-cab" className="transition hover:text-[#f47724] hover:underline">
              Lucknow to Ayodhya Cab
            </a>
            <a href="/lucknow-to-varanasi-cab" className="transition hover:text-[#f47724] hover:underline">
              Lucknow to Varanasi Cab
            </a>
            <a href="/lucknow-to-prayagraj-cab" className="transition hover:text-[#f47724] hover:underline">
              Lucknow to Prayagraj Cab
            </a>
            <a href="/lucknow-to-naimisharanya-cab" className="transition hover:text-[#f47724] hover:underline">
              Lucknow to Naimisharanya Cab
            </a>
            <a href="/lucknow-airport-taxi" className="transition hover:text-[#f47724] hover:underline">
              Lucknow Airport Taxi
            </a>
            <a href="/tempo-traveller-lucknow" className="transition hover:text-[#f47724] hover:underline">
              Tempo Traveller Lucknow
            </a>
          </div>
          <p className="text-[#172b42]/80">© 2026 {site.name} Lucknow. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
