import Link from 'next/link'
import { site, wa } from '@/data/site'

export const metadata = {
  title: `Page Not Found | ${site.name}`,
}

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f8f1e9] px-4 py-16 text-center text-[#172b42]">
      <div className="w-full max-w-md overflow-hidden rounded-[22px] border border-[#ddd0c0] bg-white shadow-[0_24px_54px_-22px_rgba(23,43,66,0.18)]">
        <div className="border-b border-[#ddd0c0] bg-[#ede0d1] px-6 py-7">
          <img
            src="/brand/sk-mark-transparent.png"
            alt={`${site.name} — ${site.tagline}`}
            className="mx-auto h-12 w-auto object-contain"
          />
          <p className="mt-2 font-hero text-base font-bold tracking-[0.06em] text-[#172b42]">
            {site.name}
          </p>
        </div>
        <div className="p-8 sm:p-9">
          <p className="font-hero text-5xl font-bold leading-none text-[#f47724]">404</p>
          <h1 className="mt-2 font-hero text-2xl font-bold text-[#172b42]">
            Page Not Found
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#77736d]">
            Yeh page move ho gaya hai ya exist nahi karta. Homepage par jaakar apni cab ya tour
            book karein!
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#f47724] px-5 text-sm font-bold text-white shadow-[0_10px_22px_-8px_rgba(244,119,36,0.5)] transition hover:bg-[#d96416]"
            >
              Go Home
            </Link>
            <a
              href={wa('Namaste, mujhe Lucknow cab booking me help chahiye.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa min-h-[44px] rounded-full text-sm font-bold"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
