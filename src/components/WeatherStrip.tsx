import { useEffect, useState } from "react";
import { todayInSeoul } from "../data/thisWeek";

// Seven days of weather (today first) over the city's name on the home page: an icon and the daytime high. Only the
// cities in scripts/fetch-weather.mjs have it (Seoul, Busan, Jeju, Incheon); the other cards show nothing.
// The forecast is the Korea Meteorological Administration's (weather.go.kr, no key), fetched every 3 hours by
// scripts/fetch-weather.mjs in the deploy workflow and served as /weather.json. It is loaded in the browser after
// hydration, never pre-rendered, so the page HTML does not change with the weather. No file, a failed fetch or an
// old file with no days left: nothing is shown.
// Any error hides the strip rather than showing a broken one (user, 2026-12-21): a file that fails to load, has the
// wrong shape or is more than a day old shows nothing anywhere; a city without seven complete days from today
// (icon and temperature each) or with an icon that fails to load shows nothing for that city.
//
// Icons: OpenMoji, the site's emoji set, as they come (assets/weather/, CC BY-SA 4.0; user, 2026-12-21: no colour
// changes). Mostly cloudy is the 50/50 sun and cloud ⛅, so a 구름많음 day does not look like rain.

export type WeatherIcon = "sun" | "mostly" | "cloud" | "rain" | "shower" | "sleet" | "snow" | "wind" | "hot";
type Day = { date: string; icon: WeatherIcon; max: number | null };
type Place = { place: string; days: Day[] };
export type WeatherFile = { updated: string; places: Record<string, Place> };

// KMA has three sky levels: 맑음 clear, 구름많음 mostly cloudy (6–8 tenths), 흐림 overcast. No "partly cloudy".
const ICONS: Record<WeatherIcon, { file: string; label: string }> = {
  sun: { file: "sun", label: "Sunny" },
  mostly: { file: "mostly-cloudy", label: "Mostly cloudy" },
  cloud: { file: "overcast", label: "Overcast" },
  rain: { file: "rain", label: "Rain" },
  shower: { file: "showers", label: "Showers" },
  sleet: { file: "snow", label: "Rain and snow" }, // OpenMoji has no mixed icon
  snow: { file: "snow", label: "Snow" },
  wind: { file: "wind", label: "Windy" },
  hot: { file: "hot", label: "Hot" },
};

const DAYS = 7;
let request: Promise<WeatherFile | null> | undefined;
const loadWeather = () =>
  (request ??= fetch(`${import.meta.env.BASE_URL}weather.json`, { cache: "no-cache" })
    .then((r) => (r.ok ? (r.json() as Promise<WeatherFile>) : null))
    .catch(() => null));

const MAX_AGE = 24 * 3600e3; // the deploy refreshes it every 3 hours; a day without an update means it broke

/** The file if it is usable: the right shape and fresh. */
function check(d: unknown): WeatherFile | null {
  if (!d || typeof d !== "object") return null;
  const { updated, places } = d as Partial<WeatherFile>;
  const age = Date.now() - Date.parse(String(updated));
  if (!Number.isFinite(age) || age > MAX_AGE || age < -3600e3) return null;
  if (!places || typeof places !== "object") return null;
  return d as WeatherFile;
}

/** The whole forecast file, or null until it has loaded (or when there is none, or it is unusable). */
export function useWeather() {
  const [data, setData] = useState<WeatherFile | null>(null);
  useEffect(() => {
    let live = true;
    loadWeather().then((d) => live && setData(check(d)));
    return () => {
      live = false;
    };
  }, []);
  return data;
}

const plusDays = (date: string, n: number) => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/** Exactly seven days for the city, today first, each with a known icon and a temperature; otherwise null. */
export function weatherDays(data: WeatherFile | null, cityId: string): Day[] | null {
  const list = data?.places?.[cityId]?.days;
  if (!Array.isArray(list)) return null;
  const today = todayInSeoul();
  const days: Day[] = [];
  for (let i = 0; i < DAYS; i++) {
    const want = plusDays(today, i);
    const d = list.find((x) => x?.date === want);
    if (!d || !Object.hasOwn(ICONS, d.icon) || typeof d.max !== "number" || !Number.isFinite(d.max)) return null;
    days.push(d);
  }
  return days;
}

const dayName = (date: string, today: string) =>
  date === today
    ? "Today"
    : new Date(`${date}T12:00:00+09:00`).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        timeZone: "Asia/Seoul",
      });

export default function WeatherStrip({ data, cityId }: { data: WeatherFile | null; cityId: string }) {
  const [broken, setBroken] = useState(false); // an icon failed to load
  const place = data?.places?.[cityId];
  const days = weatherDays(data, cityId);
  if (!place || !days || broken) return null;
  const today = todayInSeoul();
  return (
    <span className="weather" aria-label={`${DAYS}-day weather in ${place.place}`} role="group">
      {days.map((d) => {
        const { file, label } = ICONS[d.icon];
        const temp = `${d.max}°C`;
        const text = `${dayName(d.date, today)}: ${label}, ${temp}`;
        return (
          <span key={d.date} className={`weather-day ${d.icon}`} title={text} aria-label={text} role="img">
            {/* "Today" over the first day (user, 2026-12-21); the other days keep an empty line so the icons align. */}
            <span className="weather-label" aria-hidden="true">{d.date === today ? "Today" : "\u00a0"}</span>
            <img
              className="weather-icon"
              src={`${import.meta.env.BASE_URL}weather/${file}.svg`}
              alt=""
              width={34}
              height={34}
              decoding="async"
              onError={() => setBroken(true)}
            />
            <span className="weather-temp" aria-hidden="true">{temp}</span>
          </span>
        );
      })}
    </span>
  );
}
