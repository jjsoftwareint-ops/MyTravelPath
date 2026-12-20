// Seven-day weather for the home page's city cards, from the Korea Meteorological Administration (KMA, 기상청).
// Run by the deploy workflow every 3 hours, before the build:
//
//   node scripts/fetch-weather.mjs
//
// Writes assets/weather.json (Vite copies it to /weather.json; git-ignored). No key: KMA's data.go.kr API needs
// one, and its RSS feeds were shut down on 2025-03-31, so this reads the forecast page of KMA's own site, Weather
// Nuri (weather.go.kr, robots.txt allows it). The page carries the forecast as JSON (`const rawDailyItems = [...]`):
// ten days, each with the daytime high (tmxText), morning and afternoon weather words (weatherAmKo/PmKo) and, for
// the short-term days, hourly items with rain/snow type (pty) and wind (wsValue m/s, qwsd 1–3).
// It is a web page, not an API: if KMA changes it, this script finds no data, writes nothing, and the page shows
// no weather until the parser is fixed. The deploy itself never fails on it.
// Licence: KMA content is KOGL Type 1 (credit "Korea Meteorological Administration"); the home page credits it.

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'weather.json')
const PAGE = 'https://www.weather.go.kr/w/wnuri-fct2021/main/digital-forecast.do'

// The cities that show weather on their home-page card (city id in src/data/travel.ts; user, 2026-12-20: Seoul,
// Busan, Jeju and Incheon only). code = KMA's 10-digit area code for one central dong, from KMA's grid sheet
// (격자_위경도 2610).
const PLACES = [
  { id: 'seoul', place: 'Seoul', code: '1111061500' }, // 종로구 종로1.2.3.4가동, KMA's own default spot
  { id: 'busan', place: 'Busan', code: '2611051000' }, // 중구 중앙동, old downtown by Nampo-dong
  { id: 'jeju', place: 'Jeju', code: '5011051000' }, // 제주시 일도1동
  { id: 'incheon', place: 'Incheon', code: '2812551000' }, // 제물포구 신포동, by Chinatown
]

const HOT = 33 // °C daytime high: KMA's heat-wave threshold
const WINDY = 9 // m/s daytime wind (KMA's "strong wind", qwsd 3), shown on a dry day only

/** Icon for KMA's Korean weather words: 맑음, 구름많음, 흐림, 흐리고 비, 구름많고 비/눈, 한때 비, 가끔 비 또는 눈 … */
function wordIcon(wf) {
  if (!wf) return null
  if (/비\s*\/\s*눈|눈\s*\/\s*비|비\s*또는\s*눈|눈\s*또는\s*비|빗방울\s*눈날림/.test(wf)) return 'sleet'
  if (wf.includes('소나기')) return 'shower'
  if (wf.includes('비') || wf.includes('빗방울')) return 'rain'
  if (wf.includes('눈')) return 'snow'
  if (wf.includes('흐')) return 'cloud'
  if (wf.includes('구름')) return 'mostly' // 구름많음: mostly cloudy (KMA has no partly cloudy)
  if (wf.includes('맑')) return 'sun'
  return null
}
const WET = new Set(['rain', 'shower', 'sleet', 'snow'])

/** Rain/snow type in the hourly items (short-term PTY: 1 rain, 2 rain/snow, 3 snow, 4 shower; 5–7 drizzle/flurries). */
function ptyIcon(ptys) {
  const wet = ptys.filter((p) => p > 0)
  if (!wet.length) return null
  const snowy = wet.some((p) => p === 3 || p === 7)
  const rainy = wet.some((p) => p === 1 || p === 4 || p === 5)
  if (wet.some((p) => p === 2 || p === 6) || (snowy && rainy)) return 'sleet'
  if (snowy) return 'snow'
  if (wet.every((p) => p === 4)) return 'shower'
  return 'rain'
}

const num = (v) => {
  const n = Number.parseFloat(String(v ?? '').replace(/[^\d.+-]/g, ''))
  return Number.isFinite(n) ? n : null
}

function dayOf(item) {
  const max = num(item.tmxText)
  // Daytime hours 09–18 from the hourly items (short-term days only; mid-term days have one "종일" item).
  const hours = (item.items ?? []).filter((h) => {
    const hr = Number.parseInt(h.time, 10)
    return Number.isFinite(hr) && hr >= 9 && hr <= 18
  })
  let icon
  if (hours.length >= 3) {
    // Rain or snow only counts when it falls in the daytime hours; otherwise the afternoon's sky.
    const pm = wordIcon(item.weatherPmKo)
    const am = wordIcon(item.weatherAmKo)
    const dry = [pm, am].find((w) => w && !WET.has(w)) ?? 'mostly'
    icon = ptyIcon(hours.map((h) => Number(h.pty) || 0)) ?? dry
  } else {
    const am = wordIcon(item.weatherAmKo)
    const pm = wordIcon(item.weatherPmKo)
    const allDay = wordIcon(item.items?.find((h) => h.time === '종일')?.weatherText)
    icon = (WET.has(pm) && pm) || (WET.has(am) && am) || pm || allDay || am
  }
  if (!icon) return null
  if (!WET.has(icon)) {
    if (max != null && max >= HOT) icon = 'hot'
    else if (hours.some((h) => num(h.wsValue) >= WINDY || h.qwsd === 3)) icon = 'wind'
  }
  return { date: item.date, icon, max: max == null ? null : Math.round(max) }
}

async function fetchPlace(p) {
  const url = `${PAGE}?${new URLSearchParams({ code: p.code, unit: 'm/s', hr1: 'Y' })}`
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; weather-fetch/1.0)', Accept: 'text/html' },
        signal: AbortSignal.timeout(20_000),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const html = await res.text()
      const m = html.match(/const\s+rawDailyItems\s*=\s*(\[.*\]);?\s*$/m)
      if (!m) throw new Error('no rawDailyItems on the page (KMA changed it?)')
      const items = JSON.parse(m[1])
      const days = items
        .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d.date) && !d.duplicated)
        .map(dayOf)
        .filter(Boolean)
      if (days.length === 0) throw new Error('no usable days')
      return days
    } catch (err) {
      if (attempt >= 3) throw err
      await new Promise((r) => setTimeout(r, 3000 * attempt))
    }
  }
}

async function main() {
  const places = {}
  for (const p of PLACES) {
    try {
      const days = await fetchPlace(p)
      places[p.id] = { place: p.place, days }
      console.log(`  ${p.id}: ${days.map((d) => `${d.date.slice(5)} ${d.icon} ${d.max ?? '–'}`).join(' | ')}`)
    } catch (err) {
      console.warn(`  ${p.id}: ${err.message}`)
    }
  }
  if (Object.keys(places).length === 0) {
    console.warn('fetch-weather: no city could be read, nothing written')
    process.exitCode = 1
    return
  }
  await mkdir(dirname(OUT), { recursive: true })
  await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString(), source: 'KMA weather.go.kr', places }) + '\n')
  console.log(`fetch-weather: wrote ${OUT} (${Object.keys(places).length}/${PLACES.length} cities)`)
}

await main()
