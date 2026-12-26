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
      <p className="mt-3 text-[15px] leading-relaxed text-[#77736d]">{sub}</p>
    </div>
    {right}
  </div>
)

export function Fleet() {
  const [filter, setFilter] = useState('all')
  const visibleFleet =
    filter === 'all' ? fleet : fleet.filter((f) => getCategory(f.title) === filter)

  return (
    <section id="fleet" className="section bg-[#f8f1e9] pt-20 sm:pt-24">
      <div className="container">
        <SecHead
          title="Pick your ride"
          sub="Sedans to 52-seater coaches. Clear per-km rates, verified chauffeurs, all-India permits."
          right={
            <div
              role="tablist"
              aria-label="Filter fleet by vehicle type"
              className="grid w-full grid-cols-2 gap-1.5 rounded-2xl border border-[#ddd0c0] bg-white p-1.5 shadow-[0_8px_22px_-16px_rgba(23,43,66,0.18)] sm:flex sm:w-auto sm:flex-nowrap sm:rounded-full sm:p-1"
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
                    className={`whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold tracking-wide transition sm:rounded-full sm:px-4 ${
                      active
                        ? 'bg-[#172b42] text-white shadow-sm'
                        : 'text-[#172b42] hover:bg-[#ede0d1]'
                    }`}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
          }
        />

        <div className="mb-10 overflow-hidden rounded-3xl border border-[#ddd0c0] bg-[#172b42] text-white shadow-[0_18px_42px_-20px_rgba(23,43,66,0.3)]">
          <div className="grid items-center md:grid-cols-5">
            <div className="flex flex-col justify-center p-6 sm:p-9 md:col-span-2">
              <span className="inline-block w-fit rounded-full bg-[#f47724] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-white">
                Official Branded Fleet
              </span>
              <h3 className="mt-3.5 font-hero text-[22px] font-bold leading-[1.2] text-white sm:text-3xl">
                Clean Cabs, Verified Drivers &amp; Fixed Per-Km Rates
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                Spotless, chauffeur-driven vehicles crafted for families, corporate travel &amp; pilgrimage tours.
              </p>
            </div>
            <div className="flex items-center justify-center bg-[#ede0d1] md:col-span-3 md:self-stretch">
              <img
                src="/brand/vehicle-branding.png"
                alt="SK TOUR & TRAVEL Official Branded SUV"
                className="block h-auto w-full object-contain md:h-full md:max-h-[300px]"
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
                className={`animate-g-pop flex flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                  vip
                    ? 'border-[#2c4a6d] bg-gradient-to-br from-[#24405f] to-[#172b42] text-white shadow-[0_18px_40px_-20px_rgba(23,43,66,0.42)] hover:shadow-[0_24px_48px_-18px_rgba(23,43,66,0.52)]'
                    : 'border-[#ddd0c0] bg-white text-[#172b42] shadow-[0_12px_32px_-20px_rgba(23,43,66,0.18)] hover:shadow-[0_22px_44px_-18px_rgba(23,43,66,0.26)]'
                }`}
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden ${
                    vip
                      ? 'bg-gradient-to-br from-[#2a4a6d] via-[#1b3450] to-[#12243a]'
                      : 'bg-gradient-to-br from-[#f8f1e9] to-[#ede0d1]'
                  }`}
                >
                  <img
                    src={`/assets/fleet/${f.img}.webp`}
                    alt={`${f.title} Lucknow`}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ${
                      vip
                        ? 'bg-[#f47724] text-white shadow-sm'
                        : 'bg-white text-[#172b42] shadow-sm'
                    }`}
                  >
                    {f.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3
                    className={`font-hero text-[22px] font-bold leading-snug sm:text-2xl ${
                      vip ? 'text-white' : 'text-[#172b42]'
                    }`}
                  >
                    {f.title}
                  </h3>
                  <p
                    className={`mt-1 text-sm leading-relaxed ${
                      vip ? 'text-white/80' : 'text-[#77736d]'
                    }`}
                  >
                    {f.sub}
                  </p>

                  <ul
                    className={`my-5 grid grid-cols-1 gap-x-3 gap-y-2 text-[13px] min-[440px]:grid-cols-2 ${
                      vip ? 'text-white/90' : 'text-[#172b42]'
                    }`}
                  >
                    {f.feats.map((x) => (
                      <li key={x} className="flex items-start gap-2 leading-snug">
                        <span className="mt-0.5 shrink-0 font-bold text-[#f47724]">✓</span>
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`mt-auto border-t pt-4 ${
                      vip ? 'border-white/15' : 'border-[#ddd0c0]'
                    }`}
                  >
                    {big && (
                      <div className="mb-3">
                        <p
                          className={`text-[11px] font-semibold uppercase tracking-wider ${
                            vip ? 'text-white/75' : 'text-[#77736d]'
                          }`}
                        >
                          {first[0]}
                        </p>
                        <p className="mt-0.5 font-body text-3xl font-extrabold leading-none tracking-tight text-[#f47724] tabular-nums sm:text-[34px]">
                          {first[1]}
                        </p>
                      </div>
                    )}
                    <dl className="space-y-2 text-[13px]">
                      {(big ? rest : f.rates).map(([k, v]) => (
                        <div key={k} className="flex items-baseline justify-between gap-3">
                          <dt
                            className={`shrink-0 ${
                              vip ? 'text-white/80' : 'text-[#77736d]'
                            }`}
                          >
                            {k}
                          </dt>
                          <dd
                            className={`text-right font-semibold leading-snug tabular-nums ${
                              vip ? 'text-white' : 'text-[#172b42]'
                            }`}
                          >
                            {v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <a
                    className="btn-cta mt-5 w-full rounded-full py-3 font-body text-sm font-bold tracking-wide text-white"
                    href={wa(`Namaste *SK TOUR & TRAVEL*,\nI want to book *${f.title}* in Lucknow.\nPlease share availability & final fare.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book {f.title} →
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        <p className="mt-7 text-xs leading-relaxed text-[#77736d]">
          *Commercial yellow-plate vehicles with GPS. Tolls, parking &amp; ₹300/night (after 10 PM) extra at actuals.{' '}
          <a href="#faq" className="font-semibold text-[#172b42] underline transition hover:text-[#f47724]">
            View billing terms
          </a>
        </p>
      </div>
    </section>
  )
}

const PACKAGE_IMAGES = {
  ayodhya: '/assets/destinations/ayodhya.webp',
  lucknow: '/assets/destinations/lucknow.webp',
  varanasi: '/assets/destinations/varanasi.webp',
  naimisharanya: '/assets/destinations/naimisharanya.webp',
  prayagraj: '/assets/destinations/prayagraj.webp',
  up: '/assets/destinations/up.webp',
}

export function Packages() {
  return (
    <section id="packages" className="section bg-white">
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
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#ddd0c0] bg-white shadow-[0_12px_32px_-18px_rgba(23,43,66,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-18px_rgba(23,43,66,0.24)] ${
                  isHero
                    ? 'lg:col-span-2'
                    : isCircuit
                      ? 'lg:col-span-3 lg:grid lg:grid-cols-5'
                      : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    isCircuit
                      ? 'aspect-[16/10] sm:h-[260px] lg:col-span-2 lg:aspect-auto lg:h-full lg:min-h-[300px]'
                      : 'aspect-[16/10] sm:h-[235px] lg:h-[250px]'
                  }`}
                >
                  <img
                    src={PACKAGE_IMAGES[p.img]}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Clean corner pills only — zero heavy overlay covering the image */}
                  <span className="absolute left-4 top-4 rounded-full bg-[#f47724] px-3 py-1 text-xs font-bold text-white shadow-sm">
                    {p.badge}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#172b42] shadow-sm">
                    {p.dur}
                  </span>
                </div>
                <div className={`flex flex-1 flex-col gap-3 p-5 sm:p-6 ${isCircuit ? 'lg:col-span-3 lg:justify-center lg:p-8' : ''}`}>
                <div>
                  <h3
                    className={`font-hero font-bold leading-snug text-[#172b42] ${
                      isHero || isCircuit
                        ? 'text-xl sm:text-2xl lg:text-[28px]'
                        : 'text-lg sm:text-xl'
                    }`}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#f47724] sm:text-[13px]">{p.route}</p>
                </div>
                <p className="text-sm leading-relaxed text-[#77736d]">{p.desc}</p>
                <ul className="space-y-1.5 text-[13px] text-[#172b42]">
                  {p.perks.map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <span className="mt-0.5 shrink-0 font-bold text-[#f47724]">✓</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                {p.tip && (
                  <p className="rounded-xl border border-[#f47724]/25 bg-[#fdefe4] px-3.5 py-2.5 text-xs leading-relaxed text-[#172b42]">
                    <b className="text-[#d96416]">Travel Tip:</b> {p.tip}
                  </p>
                )}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#ddd0c0] pt-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77736d]">
                      Starting from
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-baseline gap-1.5">
                      <b className="font-body text-2xl font-extrabold leading-none text-[#172b42] tabular-nums sm:text-[26px]">
                        {p.price}
                      </b>
                      <span className="text-xs text-[#77736d]">{p.unit}</span>
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {PACKAGE_ROUTES[p.img] && (
                      <Link
                        href={PACKAGE_ROUTES[p.img]}
                        className="rounded-full border border-[#ddd0c0] bg-white px-4 py-2.5 text-xs font-bold text-[#172b42] transition hover:border-[#f47724] hover:text-[#f47724]"
                      >
                        Details →
                      </Link>
                    )}
                    <a
                      className="btn-cta rounded-full px-5 py-2.5 font-body text-sm font-bold tracking-wide text-white"
                      href={wa(`Namaste *SK TOUR & TRAVEL*,\nI want to book the *${p.title}* tour package.\nPlease share details & final fare.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book Tour →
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
