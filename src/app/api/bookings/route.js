import crypto from 'crypto'
import { NextResponse } from 'next/server'
import { getCache, incrementCounter, setCache } from '../../../lib/redis'
import { normalizeIndianPhone } from '../../../lib/validation'

const BOOKING_TTL_SECONDS = 86400 // 24 hours
const RATE_LIMIT_WINDOW_SECONDS = 60
const RATE_LIMIT_MAX_REQUESTS = 10
const SAFE_BOOKING_ID = /^SK-[A-Z0-9]{4,8}$/
const ALLOWED_SOURCES = new Set(['hero_form', 'footer_contact', 'guide_chat'])
const ALLOWED_TRIPS = new Set(['One Way', 'Round Trip', 'Local', 'Airport', 'Callback Request'])

function generateBookingId() {
  return `SK-${crypto.randomBytes(3).toString('hex').toUpperCase()}`
}

export async function POST(request) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown'

    const count = await incrementCounter(
      `sk:ratelimit:booking:${ip}`,
      RATE_LIMIT_WINDOW_SECONDS
    )
    if (count > RATE_LIMIT_MAX_REQUESTS) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please wait a minute and try again.' },
        { status: 429 }
      )
    }

    const body = await request.json()
    if (body?.website) {
      return NextResponse.json({ ok: true, ignored: true }, { status: 200 })
    }

    const phone = normalizeIndianPhone(body?.phone)
    const from = String(body?.from || '').trim().slice(0, 100)
    if (!phone || !from) {
      return NextResponse.json(
        { ok: false, error: 'Valid pickup location and 10-digit Indian mobile number are required.' },
        { status: 400 }
      )
    }

    // Validate client ref format and prevent overwriting an existing cached booking key
    const requestedId = String(body?.id || '').trim().toUpperCase()
    let id = SAFE_BOOKING_ID.test(requestedId) ? requestedId : generateBookingId()
    const existing = await getCache(`sk:booking:${id}`)
    if (existing.hit) {
      id = generateBookingId()
    }

    const rawSource = String(body?.source || 'hero_form').trim()
    const rawTrip = String(body?.tripType || 'One Way').trim()

    const record = {
      id,
      source: ALLOWED_SOURCES.has(rawSource) ? rawSource : 'hero_form',
      tripType: ALLOWED_TRIPS.has(rawTrip) ? rawTrip : 'One Way',
      name: String(body?.name || 'Guest').trim().slice(0, 60),
      phone,
      from,
      to: String(body?.to || '').trim().slice(0, 100),
      pkg: String(body?.pkg || '').trim().slice(0, 40),
      date: String(body?.date || '').trim().slice(0, 20),
      time: String(body?.time || '').trim().slice(0, 20),
      ret: String(body?.ret || '').trim().slice(0, 20),
      createdAt: new Date().toISOString(),
    }

    await setCache(`sk:booking:${id}`, record, BOOKING_TTL_SECONDS)

    const webhookUrl = process.env.FORM_WEBHOOK_URL
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(4000),
        })
      } catch {
        // Never fail the client booking flow if the external webhook is slow or down
      }
    }

    return NextResponse.json({ ok: true, id, cached: true }, { status: 201 })
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid booking payload.' }, { status: 400 })
  }
}
