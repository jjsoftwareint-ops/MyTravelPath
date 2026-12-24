// Exchange rates for the home page's money calculator (src/components/MoneyCalc.tsx): how many Korean won one unit
// of each currency buys. Run by the deploy workflow every 3 hours, before the build, next to fetch-weather.mjs:
//
//   node scripts/fetch-rates.mjs
//
// Writes assets/rates.json (Vite copies it to /rates.json; git-ignored), so a visitor's browser never calls an
// outside service. Source: ExchangeRate-API's open endpoint (open.er-api.com, no key, updated once a day, 166
// currencies incl. TWD and VND, which the ECB set behind Frankfurter lacks). Its terms ask for a credit link
// to https://www.exchangerate-api.com, which the calculator shows. A failed fetch writes nothing and never stops
// the deploy; the calculator then hides itself.

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'rates.json')
const URL = 'https://open.er-api.com/v6/latest/KRW'

// The currencies offered, in the menu's order (US dollar first: the default). Must match MoneyCalc.tsx.
const CODES = ['USD', 'EUR', 'GBP', 'AUD', 'CAD', 'NZD', 'CHF', 'SEK', 'NOK', 'DKK', 'PLN', 'CZK', 'HUF', 'JPY',
  'CNY', 'HKD', 'TWD', 'SGD', 'MYR', 'THB', 'PHP', 'IDR', 'VND', 'INR', 'MNT', 'KZT', 'AED', 'SAR', 'TRY', 'ILS',
  'MXN', 'BRL', 'ZAR']

async function main() {
  let data
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(URL, { headers: { 'user-agent': 'koreatravelpath.com rates' } })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      data = await res.json()
      if (data.result !== 'success' || !data.rates) throw new Error(`result ${data.result}`)
      break
    } catch (err) {
      if (attempt >= 3) {
        console.warn(`fetch-rates: ${err.message}, nothing written`)
        process.exitCode = 1
        return
      }
      await new Promise((r) => setTimeout(r, 3000 * attempt))
    }
  }
  // The API gives units of each currency per 1 won; the calculator wants won per 1 unit.
  const krw = {}
  for (const code of CODES) {
    const r = data.rates[code]
    if (typeof r === 'number' && r > 0) krw[code] = Number((1 / r).toPrecision(6))
  }
  if (!krw.USD) {
    console.warn('fetch-rates: no USD rate, nothing written')
    process.exitCode = 1
    return
  }
  const rated = new Date(data.time_last_update_unix * 1000).toISOString()
  await mkdir(dirname(OUT), { recursive: true })
  await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString(), rated, source: 'ExchangeRate-API', krw }) + '\n')
  console.log(`fetch-rates: wrote ${OUT} (${Object.keys(krw).length}/${CODES.length}, rates of ${rated}, 1 USD = ${krw.USD} KRW)`)
}

await main()
