import { NextResponse } from 'next/server'
import { billingTerms, DEST_OPTIONS, fleet, packages, site } from '../../../data/site'
import { withCache } from '../../../lib/redis'

export const revalidate = 3600 // Revalidate cached catalog every 1 hour

const CATALOG_CACHE_KEY = 'sk:catalog:v1'
const CATALOG_TTL_SECONDS = 3600 // 1 hour

export async function GET() {
  const { data, cache, source } = await withCache(
    CATALOG_CACHE_KEY,
    CATALOG_TTL_SECONDS,
    async () => ({
      brand: site.name,
      rating: site.rating,
      fleet,
      packages,
      destinations: DEST_OPTIONS,
      billingTerms,
      updatedAt: new Date().toISOString(),
    })
  )

  return NextResponse.json(data, {
    status: 200,
    headers: {
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=86400',
      'X-Cache': cache,
      'X-Cache-Source': source,
    },
  })
}
