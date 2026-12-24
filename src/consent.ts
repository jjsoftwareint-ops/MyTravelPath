import { useSyncExternalStore } from 'react'

// Our own consent choice for Google Analytics (user, 2026-12-24). Google's consent message comes with AdSense and is
// not shown before the site is approved, so visitors in Europe could never say yes. Analytics only: advertising
// consent stays with Google's message. When AdSense is approved and that message appears, remove this banner, or
// visitors in Europe get two.
// index.html denies analytics_storage by default for the EEA, the UK and Switzerland, and re-applies a saved choice
// before Tag Manager loads. Keep KEY the same in both places.
const KEY = 'analyticsConsent'
export type Choice = 'granted' | 'denied'

// There is no server to tell the country, so the browser's time zone decides who is asked.
const ZONES = new Set(
  ('Vienna Brussels Sofia Zagreb Prague Copenhagen Tallinn Helsinki Mariehamn Paris Berlin Busingen Athens Budapest ' +
    'Dublin Rome Riga Vilnius Luxembourg Malta Amsterdam Warsaw Lisbon Bucharest Bratislava Ljubljana Madrid ' +
    'Stockholm Oslo Vaduz Zurich London Nicosia')
    .split(' ')
    .map((city) => `Europe/${city}`)
    .concat('Asia/Nicosia', 'Asia/Famagusta', 'Atlantic/Reykjavik', 'Atlantic/Canary', 'Atlantic/Madeira',
      'Atlantic/Azores', 'Africa/Ceuta', 'Arctic/Longyearbyen'),
)

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

type State = 'hidden' | 'ask' | 'chosen' // hidden: not in Europe, or not hydrated yet
let state: State | undefined
const listeners = new Set<() => void>()

function read(): State {
  if (state) return state
  try {
    const saved = localStorage.getItem(KEY)
    const asked = ZONES.has(Intl.DateTimeFormat().resolvedOptions().timeZone)
    state = saved === 'granted' || saved === 'denied' ? 'chosen' : asked ? 'ask' : 'hidden'
  } catch {
    state = 'hidden' // storage blocked: a choice could not be kept, so analytics stays off and nobody is asked
  }
  return state
}
function set(next: State) {
  state = next
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const useConsent = () => useSyncExternalStore(subscribe, read, () => 'hidden' as State)
/** The footer link: show the banner again so the visitor can change their mind. */
export const askAgain = () => set('ask')

export function choose(choice: Choice) {
  try {
    localStorage.setItem(KEY, choice)
  } catch {
    /* storage blocked: the choice lasts until the page is left */
  }
  window.gtag?.('consent', 'update', { analytics_storage: choice })
  if (choice === 'denied') {
    // A visitor who accepted earlier and changed their mind: remove Google Analytics' cookies too.
    const domain = location.hostname.replace(/^www\./, '')
    for (const name of document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => /^_ga/.test(n))) {
      for (const d of ['', `; domain=${domain}`, `; domain=.${domain}`])
        document.cookie = `${name}=; path=/; max-age=0${d}`
    }
  }
  set('chosen')
}
