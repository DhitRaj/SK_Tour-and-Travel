# SK TOUR & TRAVEL — Technical Architecture & Audit Report

**Audit Date:** 2026-12-22
**Architecture:** Next.js 14.2.35 (App Router) · React 18 · Tailwind CSS 3.4.14
**Hosting Target:** Vercel Free Tier (₹0/month · Zero-Database · Zero-Admin)
**Brand System:** Primary `#173B5E` · Deep `#102A44` · Royal Gold `#D4AF62` · Warm Ivory `#F7F4ED` · Graphite `#252A32`

---

## 1. Architecture Overview

- **Type:** Static-first Single-Page Application (SPA) built on Next.js 14 App Router with static prerendering (`6/6` routes).
- **Backend / Database / Auth / Admin:** **None by design.** Previously removed per project cost constraint (`₹0/month`). All bookings flow directly to WhatsApp (`https://wa.me/...`) with an optional client-side POST webhook (`NEXT_PUBLIC_FORM_WEBHOOK_URL`).
- **Dynamic Client-Only Chunks (`ssr: false`):** `RoadTrip.jsx` and `Mascot.jsx` are code-split via `next/dynamic` inside `src/App.jsx` to keep initial SSR payload lean (`20.7 kB` route, `108 kB` First Load JS).

## 2. Directory Structure

```text
SkTour&Travel/
├── docs/TECHNICAL_AUDIT.md
├── public/
│   ├── manifest.json
│   ├── assets/
│   │   ├── ayodhya.svg, lucknow.svg, naimisharanya.svg, prayagraj.svg, up.svg, varanasi.svg
│   │   ├── dzire-sedan.svg, ertiga-carens.svg, force-urbania.svg, innova-crysta.svg, tempo-traveller.svg, tourist-bus.svg
│   │   ├── gallery/ (g1.svg .. g8.svg)
│   │   ├── mascot/ (guide-cheer.webp, guide-map.webp, guide-point.webp, guide-wave.webp)
│   │   └── roadtrip/ (tour-suv.webp)
│   └── brand/
│       ├── apple-touch-icon.png, favicon.png, icon-192.png, icon-512.png
│       ├── hero-lucknow-scene.webp
│       ├── logo-primary-dark.png (social preview / Open Graph / JSON-LD)
│       ├── logo-transparent.png (Header, Mobile Menu, Offer Modal, Footer, Guide Drawer, 404)
│       └── vehicle-branding.png (Fleet showcase banner)
├── src/
│   ├── App.jsx
│   ├── app/ (globals.css, layout.jsx, not-found.jsx, page.jsx, robots.js, sitemap.js)
│   ├── components/ (Analytics.jsx, Blocks.jsx, Cards.jsx, Footer.jsx, Hero.jsx, Mascot.jsx, RoadTrip.jsx, SelectDropdown.jsx)
│   ├── data/site.js
│   └── lib/validation.js
├── next.config.mjs
├── package.json / package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── vercel.json
```

## 3. Discovered Routes

| Route | Source File | Type | Purpose |
|---|---|---|---|
| `/` | `src/app/page.jsx` → `src/App.jsx` | Static (`○`) | Main homepage (all 9 sections) |
| `/_not-found` | `src/app/not-found.jsx` | Static (`○`) | Branded 404 fallback |
| `/robots.txt` | `src/app/robots.js` | Static (`○`) | Crawler rules + sitemap pointer |
| `/sitemap.xml` | `src/app/sitemap.js` | Static (`○`) | XML sitemap |

*No `/api/*`, `/admin`, `/login`, or separate subpage routes exist.*

## 4. Feature Inventory & Functionality Status

| Feature | Component(s) | Data / Integration | Status |
|---|---|---|---|
| Sticky Header & Scroll-Spy Nav | `src/App.jsx`, `src/data/site.js` | Smooth scroll + `rAF` scroll-spy (`Home`, `Book`, `Fleet`, `Tours`, `Route`, `Gallery`, `Reviews`, `FAQ`, `Contact`) | Fully functional |
| Mobile Hamburger Menu | `src/App.jsx` | Scroll-lock on open, `Escape` close, compact links, `Book Now` / `Call` / `WhatsApp` | Fully functional |
| 10% OFF Offer Modal | `src/App.jsx` | Triggered from top bar (`md+`), `Escape`/backdrop close, WhatsApp/Call links | Fully functional |
| Hero & 4-Tab Booking Form | `src/components/Hero.jsx`, `SelectDropdown.jsx`, `validation.js` | `One Way`, `Round Trip`, `Local`, `Airport`, Indian mobile regex, honeypot, `maxLength`, optional webhook + WhatsApp ref ID (`SK-...`) | Fully functional |
| Fleet Showcase & Category Filters | `src/components/Cards.jsx` | `All Fleet`, `Sedans & SUVs`, `Group & VIP`, `Luxury Bus`, WhatsApp source attribution | Fully functional |
| Tour Packages | `src/components/Cards.jsx` | Package cards, `Travel Tip:` callouts, WhatsApp booking | Fully functional |
| 2D Parallax RoadTrip | `src/components/RoadTrip.jsx` | Auto Morning→Day→Sunset→Night, exact anchor camera math for `Lucknow → Ayodhya → Prayagraj → Varanasi` (`422 km`), `‹/›` controls, Varanasi hold buffer | Fully functional |
| Gallery & Lightbox | `src/components/Blocks.jsx` | Responsive grid + full-screen lightbox (`ArrowLeft`/`ArrowRight`/`Escape`) | Fully functional |
| Why Us & Service Areas | `src/components/Blocks.jsx` | Static feature & Lucknow locality badges | Fully functional |
| Google Reviews & FAQ Accordion | `src/components/Blocks.jsx` | Sample review cards (placeholders), direct Google Maps links, 5-question accordion | Partially functional (placeholder review copy/URL) |
| Callback Form & Footer | `src/components/Footer.jsx`, `SelectDropdown.jsx`, `validation.js` | Validation, honeypot, optional webhook + WhatsApp, brand links, dead `#` social links hidden | Fully functional |
| Yatra Guide Mascot & Drawer | `src/components/Mascot.jsx` | Hero left guide (`sk-open-guide`), scroll-spy pose switching (`wave`/`point`/`map`/`cheer`), mobile compact `● Guide` dot below Hero, Fare Calc, Route tips, click-outside close | Fully functional |
| Optional Analytics | `src/components/Analytics.jsx` | Regex-guarded Microsoft Clarity & GA4 (`anonymize_ip: true`) | Fully functional (inactive until env vars set) |

## 5. Environment Variables Referenced

| Variable | File(s) | Required? | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `layout.jsx`, `robots.js`, `sitemap.js` | Optional | Canonical URL (defaults to `https://sktourandtravel.in`) |
| `NEXT_PUBLIC_FORM_WEBHOOK_URL` | `Hero.jsx`, `Footer.jsx` | Optional | External form webhook (e.g. Formspree/Apps Script) |
| `NEXT_PUBLIC_CLARITY_ID` | `Analytics.jsx` | Optional | Microsoft Clarity heatmaps & recordings |
| `NEXT_PUBLIC_GA_ID` | `Analytics.jsx` | Optional | Google Analytics 4 |

*No private secrets or hardcoded API keys were found in the repository.*

## 6. Security Audit Findings

- **Strong Baseline:**
  - `vercel.json` enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security` (2 yrs + preload), and a scoped `Content-Security-Policy` with `form-action 'self' https://wa.me;`.
  - JSON-LD in `layout.jsx` escapes `<` as `\u003c`.
  - `Analytics.jsx` validates IDs strictly against `/^[a-zA-Z0-9_-]{4,32}$/`.
  - Forms enforce `normalizeIndianPhone()`, `maxLength`, and honeypot (`website`) filtering; `wa()` caps messages at `500` chars.
  - External `target="_blank"` links include `rel="noopener noreferrer"`.
- **Advisory / Low-Risk Notes:**
  - `script-src` in `vercel.json` includes `'unsafe-inline' 'unsafe-eval'` for Next.js compatibility; acceptable on static Next.js 14 without nonce middleware.
  - `NEXT_PUBLIC_FORM_WEBHOOK_URL` runs client-side; ensure the target webhook enforces rate limiting / CORS / spam filtering on its side.

## 7. Performance & Code Quality Findings

- **Dependencies (`package.json`):** Ultra-lean — only `next`, `react`, `react-dom` (prod) and `autoprefixer`, `postcss`, `tailwindcss` (dev). Zero bloat.
- **Console Logs:** **0** found across `src/`.
- **CSS Classes:** All **12** custom utility/keyframe classes in `globals.css` actively referenced.
- **Opportunity (Non-Breaking):** `vercel.json` sets `Cache-Control: public, max-age=31536000, immutable` on `/assets/(.*)` — adding the same rule for `/brand/(.*)` later would improve repeat-visit caching for logos and hero imagery.
- **Opportunity (Content/Trust):** Replace placeholder phone numbers (`+91XXXXXXXXXX`), email (`hello@example.com`), generic Google Maps URL, sample review quotes, and SVG fleet/gallery placeholders in `src/data/site.js` & `public/assets/` with real business assets.

## 8. Cleanup Summary

- **Deleted in Prior Cleanup Passes (already removed):**
  - `public/assets/SK_TOUR_TRAVEL_Full_Brand_Package/` (`17` unused raw files, `1.83 MB`)
  - `public/brand/logo-horizontal.png` (`67.2 KB`)
  - `public/brand/hero-lucknow-mobile.webp` (`63.3 KB`)
  - `public/brand/icon-badge.png` (`73.85 KB`)
  - Dead CSS (`.btn-navy`, `@keyframes hero-aurora`, `.animate-hero-aurora`) & unused imports (`site` in `Hero.jsx`, `guideWave` in `Mascot.jsx`)
- **Deleted in This Pass:** None additional — all remaining **59** project files (`17` src + `34` public + `8` root) are verified actively used or required.
- **Preserved Intentionally:** `logo-primary-dark.png` (social/OG/JSON-LD), `logo-transparent.png`, `hero-lucknow-scene.webp`, `vehicle-branding.png`, all PWA icons, all 4 mascot WebPs, `tour-suv.webp`, and all 20 SVGs.

## 9. Build & Verification Results

- Last full production build: `node ./node_modules/next/dist/bin/next build` → **`exit code 0`**, `✓ Compiled successfully`, lint/type checks passed, **`6/6` static pages generated** (`/` = `20.7 kB`, First Load JS = `108 kB`).
- Note: Headless sandbox cannot access `fonts.googleapis.com` (expected offline warning; works normally in browsers/Vercel) and cannot launch interactive Chrome visual emulation.
