'use client'

import { useState } from 'react'
import Link from 'next/link'
import { fleet, packages, wa } from '../data/site'

const PACKAGE_ROUTES = {
  ayodhya: '/lucknow-to-ayodhya-cab',
  varanasi: '/lucknow-to-varanasi-cab',
  prayagraj: '/lucknow-to-prayagraj-cab',
  naimisharanya: '/lucknow-to-naimisharanya-cab',
}

const FLEET_FILTERS = [
  { id: 'all', label: 'All Fleet' },
  { id: 'cars', label: 'Sedans & SUVs' },
  { id: 'group', label: 'Group & VIP' },
  { id: 'bus', label: 'Luxury Bus' },
]

function getCategory(title) {
  if (title.includes('Bus')) return 'bus'
  if (title.includes('Urbania') || title.includes('Tempo')) return 'group'
  return 'cars'
}

export const SecHead = ({ title, sub, right }) => (
  <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
    <div className="max-w-2xl">
      <h2 className="h-sec">{title}</h2>
      <p className="mt-3 text-slate-600">{sub}</p>
    </div>
    {right}
  </div>
)

export function Fleet() {
  const [filter, setFilter] = useState('all')
  const visibleFleet =
    filter === 'all' ? fleet : fleet.filter((f) => getCategory(f.title) === filter)

  return (
    <section id="fleet" className="section pt-20 sm:pt-24">
      <div className="container">
        <SecHead
          title="Pick your ride"
          sub="Sedans to 52-seater coaches. Clear per-km rates, verified chauffeurs, all-India permits."
          right={
            <div
              role="tablist"
              aria-label="Filter fleet by vehicle type"
              className="glass-card flex w-full flex-wrap gap-1 rounded-xl p-1 sm:w-auto sm:gap-1.5"
            >
              {FLEET_FILTERS.map((f) => {
                const active = filter === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`flex-1 rounded-lg px-2.5 py-2 text-[11px] font-bold uppercase tracking-wide transition sm:flex-none sm:px-3.5 sm:text-xs ${
                      active
                        ? 'bg-[var(--tab-active)] text-white shadow-sm'
                        : 'text-ink hover:bg-card'
                    }`}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
          }
        />

        <div className="glass-dark mb-8 overflow-hidden rounded-2xl text-white">
          <div className="grid items-center gap-6 md:grid-cols-5">
            <div className="p-6 sm:p-8 md:col-span-2">
              <span className="inline-block rounded-full bg-gold/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold">
                Official Branded Fleet
              </span>
              <h3 className="mt-3 font-hero text-2xl font-bold leading-snug sm:text-3xl">
                Clean Cabs, Verified Drivers &amp; Fixed Per-Km Rates
              </h3>
              <p className="mt-2 text-sm text-white/75">
                Spotless, chauffeur-driven vehicles crafted for families, corporate travel &amp; pilgrimage tours.
              </p>
            </div>
            <div className="overflow-hidden md:col-span-3">
              <img
                src="/brand/vehicle-branding.png"
                alt="SK TOUR & TRAVEL Official Branded SUV"
                className="h-full max-h-[260px] w-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div
          className={`grid gap-7 ${
            visibleFleet.length === 1
              ? 'mx-auto max-w-xl grid-cols-1'
              : visibleFleet.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleFleet.map((f) => {
            const vip = f.title === 'Force Urbania'
            const [first, ...rest] = f.rates
            const big = first[1].length <= 14
            return (
              <article
                key={f.title}
                className={`animate-g-pop flex flex-col overflow-hidden rounded-2xl ${
                  vip ? 'glass-dark text-white' : 'glass-card'
                } transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-18px_rgba(16,28,53,.32)]`}
              >
                <div
                  className={`relative aspect-[16/10] ${
                    vip ? 'bg-white/5' : 'bg-gradient-to-br from-paper to-card'
                  }`}
                >
                  <img
                    src={`/assets/${f.img}.svg`}
                    alt={`${f.title} Lucknow`}
                    className="h-full w-full object-contain p-4 transition-transform duration-500 hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${
                      vip ? 'bg-gold text-navy' : 'bg-white text-navy shadow'
                    }`}
                  >
                    {f.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-hero text-2xl font-bold leading-snug sm:text-3xl">
                    {f.title}
                  </h3>
                  <p className={`mt-1 text-sm ${vip ? 'text-white/70' : 'text-slate-600'}`}>
                    {f.sub}
                  </p>
                  <ul className="my-4 grid grid-cols-1 gap-x-3 gap-y-2 text-[13px] min-[440px]:grid-cols-2">
                    {f.feats.map((x) => (
                      <li key={x} className="flex gap-1.5">
                        <span className="text-[var(--cta)]">✓</span>
                        {x}
                      </li>
                    ))}
                  </ul>
                  <div
                    className={`mt-auto border-t pt-4 ${
                      vip ? 'border-white/15' : 'border-line'
                    }`}
                  >
                    {big && (
                      <div className="mb-2">
                        <p className="text-xs opacity-70">{first[0]}</p>
                        <p className="font-hero text-4xl font-extrabold leading-none text-[var(--cta)]">
                          {first[1]}
                        </p>
                      </div>
                    )}
                    <dl className="space-y-1.5 text-[13px]">
                      {(big ? rest : f.rates).map(([k, v]) => (
                        <div key={k} className="flex flex-wrap justify-between gap-x-3">
                          <dt className="opacity-70">{k}</dt>
                          <dd className="font-bold">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <a
                    className="btn-cta mt-4 font-hero text-base font-bold uppercase tracking-wide sm:text-lg"
                    href={wa(`Namaste *SK TOUR & TRAVEL*,\nI want to book *${f.title}* in Lucknow.\nPlease share availability & final fare.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book {f.title}
                  </a>
                </div>
              </article>
            )
          })}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-slate-600">
          *Commercial yellow-plate vehicles with GPS. Tolls, parking &amp; ₹300/night (after 10 PM) extra at actuals.{' '}
          <a href="#faq" className="font-semibold text-brand underline hover:text-gold">
            View billing terms
          </a>
        </p>
      </div>
    </section>
  )
}

export function Packages() {
  return (
    <section id="packages" className="section bg-paper">
      <div className="container">
        <SecHead
          title="Trips from Lucknow"
          sub="Yatras, heritage walks and weekend drives, picked up from your doorstep."
        />
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((p, i) => {
            const isHero = i === 0
            const isCircuit = i === packages.length - 1
            return (
              <article
                key={p.title}
                className={`glass-card flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-18px_rgba(16,28,53,.32)] ${
                  isHero
                    ? 'lg:col-span-2'
                    : isCircuit
                      ? 'lg:col-span-3 lg:grid lg:grid-cols-5'
                      : ''
                }`}
              >
                <div
                  className={`relative ${
                    isCircuit
                      ? 'h-[235px] sm:h-[300px] lg:col-span-3 lg:h-full lg:min-h-[320px]'
                      : 'h-[235px] sm:h-[300px] lg:h-[340px]'
                  }`}
                >
                  <img
                    src={`/assets/${p.img}.svg`}
                    alt={p.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy shadow">
                    {p.badge}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink">
                    {p.dur}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <h3
                      className={`font-hero font-bold leading-snug ${
                        isHero || isCircuit
                          ? 'text-2xl sm:text-3xl lg:text-4xl'
                          : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/80">{p.route}</p>
                  </div>
                </div>
                <div className={`flex flex-1 flex-col gap-3 p-5 ${isCircuit ? 'lg:col-span-2 lg:justify-center lg:p-7' : ''}`}>
                <p className="text-sm text-slate-600">{p.desc}</p>
                <ul className="space-y-1 text-sm">
                  {p.perks.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="text-[var(--cta)]">✓</span>
                      {x}
                    </li>
                  ))}
                </ul>
                {p.tip && (
                  <p className="rounded-xl border border-gold/30 bg-gold/10 px-3 py-2 text-xs text-ink backdrop-blur-sm">
                    <b className="text-brand">Travel Tip:</b> {p.tip}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
                  <p className="text-xs text-slate-600">
                    Starting from{' '}
                    <b className="font-hero text-3xl text-brand">{p.price}</b> {p.unit}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {PACKAGE_ROUTES[p.img] && (
                      <Link
                        href={PACKAGE_ROUTES[p.img]}
                        className="rounded-lg border border-navy/20 bg-white px-3 py-2 text-xs font-bold text-navy transition hover:border-gold hover:bg-paper"
                      >
                        Details →
                      </Link>
                    )}
                    <a
                      className="btn-cta px-5 font-hero text-lg font-bold uppercase"
                      href={wa(`Namaste *SK TOUR & TRAVEL*,\nI want to book the *${p.title}* tour package.\nPlease share details & final fare.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book Tour
                    </a>
                  </div>
                </div>
              </div>
            </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
