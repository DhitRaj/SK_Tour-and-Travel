/**
 * Production-ready Upstash Redis REST Cache with automatic in-memory fallback.
 * - Zero extra npm dependencies (uses native fetch — works on Node, Edge & Vercel Serverless).
 * - If UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are not set, transparently
 *   falls back to a TTL-aware in-memory Map so local dev and builds never break.
 */

const REDIS_URL = (process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '')
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || ''
const hasRedis = Boolean(REDIS_URL && REDIS_TOKEN)

// Safe process-local fallback cache (Map<string, { value: string, expiresAt: number }>)
const memoryCache = globalThis.__skMemoryCache || new Map()
globalThis.__skMemoryCache = memoryCache

async function redisCommand(command) {
  if (!hasRedis) return null
  const res = await fetch(REDIS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
    cache: 'no-store',
  })
  if (!res.ok) {
    throw new Error(`Upstash Redis HTTP ${res.status}`)
  }
  const json = await res.json()
  return json.result ?? null
}

/**
 * Read a JSON value from Redis (or memory fallback).
 */
export async function getCache(key) {
  if (hasRedis) {
    try {
      const raw = await redisCommand(['GET', key])
      if (raw !== null) {
        return { hit: true, source: 'redis', value: JSON.parse(raw) }
      }
      return { hit: false, source: 'redis', value: null }
    } catch {
      // Fall through silently to memory cache if Redis is unreachable
    }
  }

  const entry = memoryCache.get(key)
  if (!entry) return { hit: false, source: 'memory', value: null }
  if (Date.now() > entry.expiresAt) {
    memoryCache.delete(key)
    return { hit: false, source: 'memory', value: null }
  }
  return { hit: true, source: 'memory', value: JSON.parse(entry.value) }
}

const MAX_MEMORY_ENTRIES = 500

function pruneMemoryCache() {
  if (memoryCache.size <= MAX_MEMORY_ENTRIES) return
  const now = Date.now()
  for (const [k, entry] of memoryCache.entries()) {
    if (now > entry.expiresAt) memoryCache.delete(k)
  }
  // If still oversized (e.g., burst traffic), drop oldest entries first
  if (memoryCache.size > MAX_MEMORY_ENTRIES) {
    const excess = memoryCache.size - MAX_MEMORY_ENTRIES
    let removed = 0
    for (const k of memoryCache.keys()) {
      memoryCache.delete(k)
      removed += 1
      if (removed >= excess) break
    }
  }
}

/**
 * Write a JSON value to Redis (or memory fallback) with TTL in seconds.
 */
export async function setCache(key, value, ttlSeconds = 3600) {
  const serialized = JSON.stringify(value)
  const ttl = Math.max(1, Math.floor(ttlSeconds))

  // Always keep memory warm as a fast L1 fallback
  pruneMemoryCache()
  memoryCache.set(key, {
    value: serialized,
    expiresAt: Date.now() + ttl * 1000,
  })

  if (hasRedis) {
    try {
      await redisCommand(['SET', key, serialized, 'EX', String(ttl)])
      return true
    } catch {
      return false
    }
  }
  return true
}

/**
 * Delete a cache key from both Redis and memory.
 */
export async function deleteCache(key) {
  memoryCache.delete(key)
  if (hasRedis) {
    try {
      await redisCommand(['DEL', key])
    } catch {
      // Ignore cleanup errors
    }
  }
}

/**
 * Increment a counter key with TTL (useful for simple API rate limiting).
 * Uses `EXPIRE key ttl NX` so a transient failure never leaves a key without TTL.
 */
export async function incrementCounter(key, ttlSeconds = 60) {
  const ttl = String(Math.max(1, Math.floor(ttlSeconds)))
  if (hasRedis) {
    try {
      const count = await redisCommand(['INCR', key])
      await redisCommand(['EXPIRE', key, ttl, 'NX'])
      return Number(count) || 1
    } catch {
      // Fall through to memory counter
    }
  }

  pruneMemoryCache()
  const now = Date.now()
  const entry = memoryCache.get(key)
  if (!entry || now > entry.expiresAt) {
    memoryCache.set(key, { value: '1', expiresAt: now + ttlSeconds * 1000 })
    return 1
  }
  const next = (Number(entry.value) || 0) + 1
  entry.value = String(next)
  return next
}

/**
 * Cache-aside helper: returns cached value or runs fetcher() and caches the result.
 */
export async function withCache(key, ttlSeconds, fetcher) {
  const cached = await getCache(key)
  if (cached.hit) {
    return { data: cached.value, cache: 'HIT', source: cached.source }
  }
  const data = await fetcher()
  await setCache(key, data, ttlSeconds)
  return { data, cache: 'MISS', source: hasRedis ? 'redis' : 'memory' }
}
