'use client'

import BookingForm from './BookingForm'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-[#f8f1e9] text-[#172b42]"
    >
      {/* Editorial Serif Hero — warm cream canvas with layered independent photography (ZERO blur / ZERO white fade) */}
      <div className="container relative z-10 pb-14 pt-8 sm:pb-18 sm:pt-12 lg:pb-24 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Zone: Editorial serif headline & calm hierarchy */}
          <div className="animate-hero-in text-center lg:col-span-5 lg:text-left">
            <span className="inline-flex items-center gap-2 border-b border-[#f47724]/50 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f47724]">
              Lucknow&apos;s Trusted Travel Partner
            </span>

            <h1 className="mt-4 font-hero text-[clamp(2.45rem,5.2vw,4.1rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#172b42]">
              Discover{' '}
              <span className="italic text-[#f47724]">Lucknow,</span>
              <span className="mt-1 block">Travel Beyond.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-md text-[15px] font-normal leading-relaxed text-[#77736d] lg:mx-0">
              Every journey deserves comfort. Explore Lucknow and beyond with trusted drivers, comfortable vehicles and transparent fares.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#f47724] px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-[0_14px_28px_-10px_rgba(244,119,36,0.52)] transition hover:-translate-y-0.5 hover:bg-[#d96416]"
              >
                <span>Book Your Ride</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#packages"
                className="inline-flex items-center gap-1.5 border-b border-[#172b42]/40 pb-1 text-sm font-semibold text-[#172b42] transition hover:border-[#f47724] hover:text-[#f47724]"
              >
                <span>Explore Our Tours</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right Zone: Layered Independent Architectural + Vehicle Photography (identical design on mobile, tablet & desktop) */}
          <div
            className="animate-hero-in relative pb-10 sm:pb-12 lg:col-span-7 lg:pb-0"
            style={{ animationDelay: '0.12s' }}
          >
            {/* Primary large architectural frame */}
            <div className="ml-auto w-[94%] overflow-hidden rounded-[20px] bg-[#ede0d1] shadow-[0_24px_54px_-24px_rgba(23,43,66,0.22)] sm:rounded-[22px] lg:w-full">
              <img
                src="/brand/hero-bara-imambara.webp"
                alt="Bara Imambara golden-hour architecture in Lucknow"
                fetchPriority="high"
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>

            {/* Overlapping sharp secondary executive sedan editorial inset — same bottom-left overlap on mobile & desktop */}
            <div className="absolute bottom-0 left-0 w-[56%] overflow-hidden rounded-[14px] border-[3px] border-[#f8f1e9] bg-[#ede0d1] shadow-[0_16px_34px_-14px_rgba(23,43,66,0.32)] sm:w-[52%] sm:rounded-[18px] sm:border-4 lg:-bottom-10 lg:-left-8 lg:w-[52%]">
              <img
                src="/brand/hero-lucknow-bright.webp"
                alt="Premium white sedan in front of Rumi Darwaza, Lucknow"
                className="aspect-[16/10] w-full object-cover object-[78%_56%]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Editorial Booking Interface crossing into next section */}
      <div className="relative z-20 mx-auto w-[min(94%,1180px)] pb-2 sm:mt-4 lg:mt-8">
        <BookingForm />
      </div>

      {/* Slim White Trust Metrics Strip below Booking Bar (exact reference style) */}
      <div className="container relative z-10 mt-5">
        <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-center gap-x-6 gap-y-2.5 rounded-2xl border border-[#ddd0c0] bg-white px-5 py-3 text-xs font-semibold text-[#172b42] shadow-[0_8px_24px_-16px_rgba(23,43,66,0.16)] sm:text-[13px]">
          <span className="inline-flex items-center gap-2">
            <svg className="h-4 w-4 text-[#172b42]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z" />
            </svg>
            Trusted by 500+ Happy Travellers
          </span>
          <span className="hidden h-4 w-px bg-navy/15 sm:block" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#f59e0b]">★★★★★</span>
            <span>4.9/5 Customer Rating</span>
          </span>
          <span className="hidden h-4 w-px bg-navy/15 sm:block" aria-hidden="true" />
          <span className="inline-flex items-center gap-2">
            <svg className="h-4 w-4 text-[#172b42]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 10.4l3.3 2-.8 1.3L11 13V7h2v5.4z" />
            </svg>
            24/7 Support
          </span>
          <span className="hidden h-4 w-px bg-navy/15 sm:block" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5">
            <svg className="h-4 w-4 text-[#172b42]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
            </svg>
            Serving Lucknow &amp; Nearby Areas
          </span>
        </div>
      </div>

      {/* OUR SERVICES — Editorial 4-column strip on clean White */}
      <div className="mt-10 border-y border-[#ddd0c0]/70 bg-white py-11 sm:mt-12 sm:py-16">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f47724]">
              Our Services
            </span>
            <h2 className="mt-2 font-hero text-3xl font-bold leading-tight text-[#172b42] sm:text-4xl">
              Thoughtful Travel, Every Mile
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Airport Transfers',
                desc: 'Punctual Amausi Airport (LKO) pickups and drops with flight tracking and zero waiting stress.',
                icon: (
                  <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                ),
              },
              {
                title: 'Outstation Cabs',
                desc: 'Comfortable one-way and round-trip highways across Uttar Pradesh at clear per-km billing.',
                icon: (
                  <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.2 0h9.6l-1-3H8.2l-1 3zM7 14.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm10 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                ),
              },
              {
                title: 'Local City Travel',
                desc: 'Flexible 4 hr, 8 hr and 12 hr packages for heritage sightseeing, business meetings and errands.',
                icon: (
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                ),
              },
              {
                title: 'Religious Tours',
                desc: 'Peaceful curated yatras to Ayodhya, Varanasi, Prayagraj and Naimisharanya with courteous drivers.',
                icon: (
                  <path d="M12 2l2.2 5.4L20 8l-4.4 3.8L17 18l-5-3-5 3 1.4-6.2L4 8l5.8-.6L12 2z" />
                ),
              },
            ].map((srv) => (
              <div key={srv.title} className="text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#f8f1e9] text-[#f47724]">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {srv.icon}
                  </svg>
                </span>
                <h3 className="mt-4 font-hero text-xl font-bold text-[#172b42]">{srv.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77736d]">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US — Asymmetric Editorial Band on Warm Beige (#EDE0D1) */}
      <div className="bg-[#ede0d1] py-12 sm:py-20">
        <div className="container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f47724]">
              Why Choose Us
            </span>
            <h2 className="mt-2 font-hero text-3xl font-bold leading-tight text-[#172b42] sm:text-4xl">
              Crafted for Peace of Mind on Every Road
            </h2>

            <div className="mt-8 divide-y divide-[#172b42]/10 border-y border-[#172b42]/10">
              {[
                ['01', 'Well-Maintained Fleet', 'Spotless AC sedans, SUVs, Tempo Travellers and luxury coaches.'],
                ['02', 'Verified Chauffeurs', 'Courteous, background-checked drivers who know every UP highway.'],
                ['03', 'Transparent Pricing', 'Upfront per-km rates with receipts for tolls and parking.'],
                ['04', 'Instant Confirmation', 'Fast booking via call or WhatsApp — no clunky app downloads.'],
                ['05', '24/7 Trip Assistance', 'Dedicated support for early-morning flights and late-night returns.'],
              ].map(([num, title, desc]) => (
                <div key={num} className="flex items-start gap-4 py-4">
                  <span className="font-hero text-lg font-bold text-[#f47724]">{num}</span>
                  <div>
                    <h3 className="font-semibold text-[#172b42]">{title}</h3>
                    <p className="mt-0.5 text-sm text-[#77736d]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[22px] bg-[#f8f1e9] shadow-[0_22px_50px_-24px_rgba(23,43,66,0.22)] lg:col-span-5">
            <img
              src="/assets/destinations/ayodhya.webp"
              alt="Ayodhya Shri Ram Mandir golden hour pilgrimage journey"
              className="aspect-[16/10] w-full object-cover object-center sm:aspect-[4/3]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
