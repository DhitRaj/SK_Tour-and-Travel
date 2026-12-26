/**
 * Zero-dependency production smoke test script.
 * Usage:
 *   npm run start   (in one terminal)
 *   node scripts/smoke.mjs http://127.0.0.1:3000
 */

const base = (process.argv[2] || 'http://127.0.0.1:3000').replace(/\/$/, '')

const ROUTES = [
  '/',
  '/lucknow-airport-taxi',
  '/lucknow-to-ayodhya-cab',
  '/lucknow-to-varanasi-cab',
  '/lucknow-to-prayagraj-cab',
  '/lucknow-to-naimisharanya-cab',
  '/tempo-traveller-lucknow',
  '/robots.txt',
  '/sitemap.xml',
]

let failed = 0

async function check(label, fn) {
  try {
    await fn()
    console.log(`PASS  ${label}`)
  } catch (err) {
    failed += 1
    console.error(`FAIL  ${label}: ${err.message}`)
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg)
}

for (const path of ROUTES) {
  await check(`GET ${path}`, async () => {
    const res = await fetch(`${base}${path}`)
    assert(res.status === 200, `expected 200, got ${res.status}`)
  })
}

await check('GET /api/catalog', async () => {
  const res = await fetch(`${base}/api/catalog`)
  assert(res.status === 200, `expected 200, got ${res.status}`)
  const data = await res.json()
  assert(Array.isArray(data.fleet) && data.fleet.length >= 6, 'fleet array missing')
  assert(res.headers.get('x-cache'), 'missing x-cache header')
})

await check('POST /api/bookings (invalid -> 400)', async () => {
  const res = await fetch(`${base}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: '', phone: '123' }),
  })
  assert(res.status === 400, `expected 400, got ${res.status}`)
})

await check('POST /api/bookings (valid -> 201)', async () => {
  const res = await fetch(`${base}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      source: 'hero_form',
      tripType: 'One Way',
      name: 'Smoke Test',
      phone: '9876543210',
      from: 'Lucknow',
      to: 'Ayodhya',
      date: '2026-12-30',
      time: '7:00 AM',
    }),
  })
  assert(res.status === 201, `expected 201, got ${res.status}`)
  const data = await res.json()
  assert(data.ok && /^SK-[A-Z0-9]{4,8}$/.test(data.id), `unexpected booking id: ${data.id}`)
})

if (failed > 0) {
  console.error(`\n${failed} smoke test(s) failed.`)
  process.exit(1)
}
console.log('\nAll smoke tests passed.')
