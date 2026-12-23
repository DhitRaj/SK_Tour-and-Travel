'use client'

import Script from 'next/script'

/**
 * Zero-DB, zero-cost optional analytics loader.
 * Activates ONLY when env vars are set in Vercel:
 *   NEXT_PUBLIC_CLARITY_ID (Microsoft Clarity — free heatmaps & session recordings)
 *   NEXT_PUBLIC_GA_ID      (Google Analytics 4)
 */
const SAFE_ID = /^[a-zA-Z0-9_-]{4,32}$/

export default function Analytics() {
  const rawClarity = process.env.NEXT_PUBLIC_CLARITY_ID || ''
  const rawGa = process.env.NEXT_PUBLIC_GA_ID || ''
  const clarityId = SAFE_ID.test(rawClarity) ? rawClarity : ''
  const gaId = SAFE_ID.test(rawGa) ? rawGa : ''

  if (!clarityId && !gaId) return null

  return (
    <>
      {clarityId && (
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");`}
        </Script>
      )}
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
    </>
  )
}
