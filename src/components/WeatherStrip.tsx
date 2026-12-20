import { useEffect, useState } from "react";
import { todayInSeoul } from "../data/thisWeek";

// Seven days of weather (today first) over the city's name on the home page: an icon and the daytime high. Only the
// cities in scripts/fetch-weather.mjs have it (Seoul, Busan, Jeju, Incheon); the other cards show nothing.
// The forecast is the Korea Meteorological Administration's (weather.go.kr, no key), fetched every 3 hours by
// scripts/fetch-weather.mjs in the deploy workflow and served as /weather.json. It is loaded in the browser after
// hydration, never pre-rendered, so the page HTML does not change with the weather. No file, a failed fetch or an
// old file with no days left: nothing is shown.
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

/** The whole forecast file, or null until it has loaded (or when there is none). */
export function useWeather() {
  const [data, setData] = useState<WeatherFile | null>(null);
  useEffect(() => {
    let live = true;
    loadWeather().then((d) => live && setData(d));
    return () => {
      live = false;
    };
  }, []);
  return data;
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
  const place = data?.places?.[cityId];
  if (!place) return null;
  const today = todayInSeoul();
  const days = place.days.filter((d) => d.date >= today && ICONS[d.icon]).slice(0, DAYS);
  if (days.length === 0) return null;
  return (
    <span className="weather" aria-label={`${DAYS}-day weather in ${place.place}`} role="group">
      {days.map((d) => {
        const { file, label } = ICONS[d.icon];
        const temp = d.max == null ? "–" : `${d.max}°C`;
        const text = `${dayName(d.date, today)}: ${label}, ${d.max == null ? "no temperature" : temp}`;
        return (
          <span key={d.date} className={`weather-day ${d.icon}`} title={text} aria-label={text} role="img">
            {/* "Today" over the first day (user, 2026-12-21); the other days keep an empty line so the icons align. */}
            <span className="weather-label" aria-hidden="true">{d.date === today ? "Today" : "\u00a0"}</span>
            <img className="weather-icon" src={`${import.meta.env.BASE_URL}weather/${file}.svg`} alt="" width={34} height={34} decoding="async" />
            <span className="weather-temp" aria-hidden="true">{temp}</span>
          </span>
        );
      })}
    </span>
  );
}
