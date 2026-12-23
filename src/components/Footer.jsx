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
    const webhookUrl = process.env.NEXT_PUBLIC_FORM_WEBHOOK_URL
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id,
            source: 'callback_form',
            name: safeName,
            phone: validPhone,
            service: data.Service,
            details: safeDetails,
          }),
        })
      } catch {
        // Fallback to WhatsApp
      }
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
    <section id="contact" className="section bg-paper">
      <div className="glass-card container grid rounded-2xl lg:grid-cols-5">
        <div
          className="rounded-t-2xl p-6 text-white sm:p-8 lg:col-span-2 lg:rounded-l-2xl lg:rounded-tr-none"
          style={{
            background: 'linear-gradient(160deg, var(--hero-from), var(--hero-to))',
          }}
        >
          <h2 className="h-sec !text-white">Talk to us, any hour</h2>
          <p className="mt-3 text-white">
            Trip, wedding bus, corporate car or yatra. Call or WhatsApp and we reply fast.
          </p>
          <dl className="mt-8 space-y-5 text-sm">
            <div>
              <dt className="text-white/90">Call</dt>
              <dd className="font-hero text-2xl font-bold sm:text-3xl">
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
            className="btn-cta w-full font-hero text-xl font-bold uppercase disabled:opacity-70"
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
    <h4 className="mb-4 font-hero text-xl font-bold uppercase text-white">
      {children}
    </h4>
  )

  return (
    <footer
      className="text-sm text-white/90"
      style={{ background: 'linear-gradient(180deg, #173b5e 0%, #102a44 100%)' }}
    >
      <div className="bg-gold text-navy">
        <div className="container flex flex-wrap items-center justify-between gap-4 py-6">
          <p className="font-hero text-2xl font-bold leading-snug sm:text-3xl">
            Need a cab from Lucknow? Call or WhatsApp 24/7.
          </p>
          <a
            href={wa('Hello, I want to book a cab')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-md bg-navy px-7 py-3 text-center font-hero text-sm font-bold uppercase tracking-wider text-white transition hover:brightness-110 sm:w-auto"
          >
            WhatsApp Now
          </a>
        </div>
      </div>

      <div className="container grid gap-8 pb-12 pt-12 sm:gap-10 sm:pt-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
              if (window.location.hash) window.history.replaceState(null, '', window.location.pathname)
            }}
            className="mb-4 inline-flex items-center"
            aria-label={site.name}
          >
            <img
              src="/brand/logo-transparent.png"
              alt={`${site.name} — ${site.tagline}`}
              className="h-16 w-auto object-contain sm:h-[72px]"
            />
          </a>
          <p>
            Cab rental, airport transfers, pilgrimage packages, Tempo Travellers and
            luxury buses in Lucknow, UP.
          </p>
          <ul className="mt-4 space-y-1">
            <li>
              <a href={`tel:${site.phone}`} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            {site.phone2 && (
              <li>
                <a href={`tel:${site.phone2}`} className="hover:text-white">
                  {site.phone2}
                </a>
              </li>
            )}
            <li className="break-all">
              <a
                href={mailto('Cab Booking Inquiry — SK TOUR & TRAVEL', 'Namaste SK TOUR & TRAVEL,\n\nI want to inquire about cab booking.\n')}
                className="hover:text-white hover:underline"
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
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-bold text-white transition hover:bg-gold hover:text-navy"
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
                <a href="#fleet" className="hover:text-white">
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
                <a href="#packages" className="hover:text-white">
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ColHead>Google Verified</ColHead>
          <div className="glass-dark rounded-2xl p-4">
            <p className="font-hero text-4xl font-extrabold text-[var(--cta)]">
              ★ {site.rating}
            </p>
            <p className="text-xs">Rated by 500+ passengers</p>
            <a
              href={site.google}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta mt-3 w-full"
            >
              Open Google Profile
            </a>
          </div>
          <p className="mb-2 mt-4 text-xs">We accept</p>
          <div className="flex flex-wrap gap-2">
            {['UPI', 'Cash', 'Net Banking'].map((p) => (
              <span
                key={p}
                className="rounded-full border border-white/20 px-3 py-1 text-xs"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container border-t border-white/10 py-5 text-center text-xs">
        <div className="mb-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[11px] text-white/75">
          <a href="/lucknow-to-ayodhya-cab" className="hover:text-gold hover:underline">
            Lucknow to Ayodhya Cab
          </a>
          <a href="/lucknow-to-varanasi-cab" className="hover:text-gold hover:underline">
            Lucknow to Varanasi Cab
          </a>
          <a href="/lucknow-to-prayagraj-cab" className="hover:text-gold hover:underline">
            Lucknow to Prayagraj Cab
          </a>
          <a href="/lucknow-to-naimisharanya-cab" className="hover:text-gold hover:underline">
            Lucknow to Naimisharanya Cab
          </a>
          <a href="/lucknow-airport-taxi" className="hover:text-gold hover:underline">
            Lucknow Airport Taxi
          </a>
          <a href="/tempo-traveller-lucknow" className="hover:text-gold hover:underline">
            Tempo Traveller Lucknow
          </a>
        </div>
        <p>© 2026 {site.name} Lucknow. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
