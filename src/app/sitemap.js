const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sktourandtravel.in'

export default function sitemap() {
  const routes = [
    '',
    '/lucknow-to-ayodhya-cab',
    '/lucknow-to-varanasi-cab',
    '/lucknow-to-prayagraj-cab',
    '/lucknow-to-naimisharanya-cab',
    '/lucknow-airport-taxi',
    '/tempo-traveller-lucknow',
  ]
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.85,
  }))
}
