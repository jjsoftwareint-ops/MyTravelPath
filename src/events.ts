// What visitors do on the site (user, 2026-12-24): map-open, path-save, share, search-pick, search-none, blog-to-path.
// Each one goes to Google Analytics (cookies only with consent, see consent.ts) and to a SECOND GoatCounter site.
// Not to the main GoatCounter site: its TOTAL counts events as views, which would inflate the visitor number on the
// home page and the daily goal.
//
// The second site's code, the part before ".goatcounter.com". Empty: events go to Google Analytics only.
const EVENTS_SITE = 'jjsoftware-travel-path-events'

export type EventName = 'map-open' | 'path-save' | 'share' | 'search-pick' | 'search-none' | 'blog-to-path'

type Counter = {
  filter?: () => string | false
  url?: (vars: { path: string; title: string; event: boolean }) => string | undefined
}

/** `item` says which one: the page's address without outer slashes, or the search words. */
export function track(name: EventName, item: string) {
  if (import.meta.env.DEV) return
  const what = item.replace(/^\/+|\/+$/g, '')
  window.gtag?.('event', name.replace(/-/g, '_'), { item: what })
  const counter = window.goatcounter as Counter | undefined
  if (!EVENTS_SITE || !counter?.url || counter.filter?.()) return // filter: localhost and opted-out browsers
  const url = counter.url({ path: `${name}/${what}`, title: name, event: true })
  if (!url) return
  const to = new URL(url)
  to.host = `${EVENTS_SITE}.goatcounter.com`
  navigator.sendBeacon(to.href)
}

/** A search without a result: at most three short words, and nothing that looks like contact details. */
export function searchWords(query: string): string | null {
  if (/[@/]|\d{4}/.test(query)) return null
  const words = query.toLowerCase().trim().split(/\s+/).slice(0, 3).join(' ').slice(0, 24).trim()
  return words.length >= 3 || /[가-힣]{2}/.test(words) ? words : null
}
