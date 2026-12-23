import Link from 'next/link'
import { site, wa } from '@/data/site'

export const metadata = {
  title: `Page Not Found | ${site.name}`,
}

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-4 py-16 text-center">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-line bg-card shadow-card">
        <div
          className="px-6 py-7"
          style={{ background: 'linear-gradient(180deg, #173b5e 0%, #102a44 100%)' }}
        >
          <img
            src="/brand/logo-transparent.png"
            alt={`${site.name} — ${site.tagline}`}
            className="mx-auto h-16 w-auto object-contain"
          />
        </div>
        <div className="p-8 sm:p-9">
          <p className="font-hero text-5xl font-bold leading-none text-brand">404</p>
          <h1 className="mt-2 font-hero text-2xl font-bold text-ink">
            Page Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Yeh page move ho gaya hai ya exist nahi karta. Homepage par jaakar apni cab ya tour
            book karein!
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link href="/" className="btn-cta font-hero text-sm font-bold uppercase tracking-wider">
              Go Home
            </Link>
            <a
              href={wa('Namaste, mujhe Lucknow cab booking me help chahiye.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa font-hero text-sm font-bold uppercase tracking-wider"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
