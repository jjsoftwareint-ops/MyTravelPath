import { useEffect, useState } from "react";
import { FaArrowRightArrowLeft } from "react-icons/fa6";

// A basic money calculator below the home page search (user, 2026-12-24): your currency on one side, Korean won on
// the other, and both are inputs: typing in either one fills in the other. Won is always one side; the visitor picks
// only the other currency (US dollar by default), and the choice is kept in localStorage. The swap button changes
// which side each currency sits on.
// Rates come from /rates.json, written by scripts/fetch-rates.mjs in the deploy workflow (ExchangeRate-API, updated
// once a day), so the visitor's browser calls no outside service. Its credit link sits in the small print under the
// regions on the home page (Home.tsx). The box is pre-rendered so the page below never
// jumps; a missing, broken or stale file hides it.

// Same list and order as scripts/fetch-rates.mjs.
const CODES = ["USD", "EUR", "GBP", "AUD", "CAD", "NZD", "CHF", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "JPY",
  "CNY", "HKD", "TWD", "SGD", "MYR", "THB", "PHP", "IDR", "VND", "INR", "MNT", "KZT", "AED", "SAR", "TRY", "ILS",
  "MXN", "BRL", "ZAR"];
const KEY = "currency";
const MAX_AGE = 4 * 24 * 3600e3; // the source updates daily; four days without a new rate means the fetch broke

type Rates = { rated: string; krw: Record<string, number> };

let request: Promise<unknown> | undefined;
const loadRates = () =>
  (request ??= fetch(`${import.meta.env.BASE_URL}rates.json`, { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null));

function check(d: unknown): Rates | null {
  if (!d || typeof d !== "object") return null;
  const { rated, krw } = d as Partial<Rates>;
  const age = Date.now() - Date.parse(String(rated));
  if (!Number.isFinite(age) || age > MAX_AGE) return null;
  if (!krw || typeof krw.USD !== "number" || !(krw.USD > 0)) return null;
  return d as Rates;
}

const parse = (s: string) => {
  const n = Number(s.replace(/[,\s]/g, ""));
  return s.trim() !== "" && Number.isFinite(n) && n >= 0 ? n : null;
};
// A computed amount in the other box: grouped digits, as many decimals as the currency uses (none for won or yen).
const digits = (code: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: code }).resolvedOptions().maximumFractionDigits ?? 2;
// The first amount shown: 100 of a strong currency, 10,000 yen, 100,000 dong (so the won side is never tiny).
const startAmount = (rate: number) => 100 * (rate < 1 ? 1000 : rate < 10 ? 100 : 1);
const amountText = (code: string, n: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: digits(code) }).format(n);

export default function MoneyCalc() {
  const [rates, setRates] = useState<Rates | null | undefined>(undefined); // undefined: still loading
  const [code, setCode] = useState("USD");
  const [wonRight, setWonRight] = useState(true); // default: USD on the left, won on the right
  // What the visitor typed last, and in which box; the other box is worked out from it.
  const [typed, setTyped] = useState<{ side: "code" | "won"; text: string }>({ side: "code", text: "100" });

  useEffect(() => {
    let live = true;
    loadRates().then((d) => {
      if (!live) return;
      const r = check(d);
      setRates(r);
      try {
        const saved = localStorage.getItem(KEY);
        if (r && saved && r.krw[saved] > 0) {
          setCode(saved);
          setTyped({ side: "code", text: amountText(saved, startAmount(r.krw[saved])) });
        }
      } catch {
        /* storage blocked: US dollar */
      }
    });
    return () => {
      live = false;
    };
  }, []);

  if (rates === null) return null;
  const rate = rates?.krw[code];
  const n = parse(typed.text);
  const other = (side: "code" | "won") =>
    !rate || n === null ? "" : side === "won" ? amountText("KRW", n * rate) : amountText(code, n / rate);
  const value = (side: "code" | "won") => (typed.side === side ? typed.text : other(side));

  const pick = (c: string) => {
    setCode(c);
    // Only the untouched starting amount follows the new currency (100 USD becomes 100,000 VND); a typed one stays.
    const untouched = typed.side === "code" && rate && typed.text === amountText(code, startAmount(rate));
    if (untouched && rates?.krw[c]) setTyped({ side: "code", text: amountText(c, startAmount(rates.krw[c])) });
    try {
      localStorage.setItem(KEY, c);
    } catch {
      /* storage blocked: the choice lasts until the page is left */
    }
  };

  const picker = (
    <select className="money-code" value={code} onChange={(e) => pick(e.target.value)} aria-label="Your currency">
      {CODES.filter((c) => !rates || rates.krw[c] > 0).map((c) => (
        <option key={c} value={c}>{c}</option>
      ))}
    </select>
  );
  const box = (side: "code" | "won") => (
    <label className="money-box">
      {side === "code" ? picker : <span className="money-code">KRW</span>}
      <input
        type="text"
        inputMode="decimal"
        value={value(side)}
        placeholder="0"
        onChange={(e) => setTyped({ side, text: e.target.value })}
        aria-label={`Amount in ${side === "code" ? code : "Korean won"}`}
        autoComplete="off"
      />
    </label>
  );
  return (
    <section className="money" aria-label="Money calculator">
      <div className="money-row">
        {box(wonRight ? "code" : "won")}
        <button
          type="button"
          className="money-swap"
          onClick={() => setWonRight(!wonRight)}
          aria-label="Swap sides"
          title="Swap"
        >
          <FaArrowRightArrowLeft aria-hidden="true" />
        </button>
        {box(wonRight ? "won" : "code")}
      </div>
    </section>
  );
}
