import { useSyncExternalStore } from 'react'

// Ticked locations of the path pages, only in this browser (localStorage), as "cityId/pathId::place" keys.
// The place is the location's name, not its number, so a tick stays on its place when a list is reordered.
// Same store pattern as bookmarks.ts: the server and the first client render see an empty list.
const KEY = 'place-checks'
const listeners = new Set<() => void>()
const NONE: string[] = []
let cache: string[] = NONE
let cacheRaw: string | null = null

function read(): string[] {
  let raw: string | null = null
  try {
    raw = localStorage.getItem(KEY)
  } catch {
    return cache
  }
  if (raw === cacheRaw) return cache
  cacheRaw = raw
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : []
    cache = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : NONE
  } catch {
    cache = NONE
  }
  return cache
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  const onStorage = (e: StorageEvent) => e.key === KEY && fn()
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(fn)
    window.removeEventListener('storage', onStorage)
  }
}

export const usePlaceChecks = () => useSyncExternalStore(subscribe, read, () => NONE)

/** The name a location line is known by: its first [[Place]], else the line's first words without markup. */
export function placeName(line: string): string {
  const place = line.match(/\[\[([^\]|]+)/)?.[1]
  return (place ?? line.replace(/\*\*|\{(?:red|blue):|\}/g, '').split(/[:,.(]/)[0].slice(0, 60)).trim()
}

export const placeCheckKey = (cityId: string, pathId: string, line: string) =>
  `${cityId}/${pathId}::${placeName(line)}`

export function togglePlaceCheck(key: string) {
  const list = read()
  const next = list.includes(key) ? list.filter((k) => k !== key) : [...list, key]
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* storage blocked: read() falls back to this list for the page view */
    cache = next
  }
  listeners.forEach((fn) => fn())
}
