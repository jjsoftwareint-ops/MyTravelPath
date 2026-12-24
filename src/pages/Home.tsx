import { useEffect, useState, type MouseEvent } from "react";
import { useParams } from "react-router-dom";
import Link from "../components/Link";
import BrandMark from "../components/BrandMark";
import Layout from "../components/Layout";
import RichText from "../components/RichText";
import Tags from "../components/Tags";
import PathName from "../components/PathName";
import NewPosts from "../components/NewPosts";
import LatestPosts from "../components/LatestPosts";
import SocialLinks from "../components/SocialLinks";
import VisitorCount from "../components/VisitorCount";
import WeekCard from "../components/WeekCard";
import PathSearch from "../components/PathSearch";
import MoneyCalc from "../components/MoneyCalc";
import InstallButton from "../components/InstallButton";
import WeatherStrip, { useWeather, weatherDays } from "../components/WeatherStrip";
import { cities, hasMap } from "../data/travel";
import { eventCount, todayInSeoul } from "../data/thisWeek";
import { FaCalendarDays } from "react-icons/fa6";
import { useHydrated } from "../hooks";
import { usePageMeta } from "../seo";

// Every region card starts open, so the paths and each region's intro are on the page for readers, search and ad
// reviewers alike (user, 2026-12-16; before, only the city in the URL was open). A card the visitor folds stays
// folded in this tab (sessionStorage). A region's own address (/seoul/, from search or the menu) opens that card
// and scrolls to it.
const CLOSED_KEY = "closedCities";

export default function Home() {
  const { cityId } = useParams();
  const [closed, setClosed] = useState<string[]>([]);
  const saveClosed = (ids: string[]) => {
    setClosed(ids);
    try {
      sessionStorage.setItem(CLOSED_KEY, JSON.stringify(ids));
    } catch {
      /* storage blocked: folding lasts until the page is left */
    }
  };
  useEffect(() => {
    let saved: string[] = [];
    try {
      const raw = JSON.parse(sessionStorage.getItem(CLOSED_KEY) || "[]");
      if (Array.isArray(raw)) saved = raw.filter((id) => cities.some((c) => c.id === id));
    } catch {
      /* storage blocked: everything open */
    }
    if (cityId) saved = saved.filter((id) => id !== cityId);
    setClosed(saved);
  }, [cityId]);
  // Landing on a region's address from outside (search, a shared link): go to its card. Menu taps inside the site
  // are scrolled by ScrollToTop; back/forward keeps the browser's own position.
  useEffect(() => {
    const idx = (window.history.state as { idx?: number } | null)?.idx;
    if (!cityId || (idx ?? 0) > 0 || window.scrollY > 0) return;
    const go = () => document.getElementById(`city-${cityId}`)?.scrollIntoView({ block: "start" });
    const frame = requestAnimationFrame(go);
    const late = window.setTimeout(go, 400);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(late);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- once, on the first render only
  // Tapping a region folds or unfolds it in place; the address does not change.
  const toggle = (e: MouseEvent, id: string) => {
    e.preventDefault();
    saveClosed(closed.includes(id) ? closed.filter((x) => x !== id) : [...closed, id]);
  };
  usePageMeta();
  const [mapOpen, setMapOpen] = useState(false);
  // Event counts on the city cards: finished events drop out by date once hydrated.
  const hydrated = useHydrated();
  const today = hydrated ? todayInSeoul() : undefined;
  const events = (cityId: string) => eventCount(cityId, today);
  // Seven-day forecast over the name of Seoul, Busan, Jeju and Incheon, from /weather.json (KMA), after hydration.
  const weather = useWeather();

  useEffect(() => {
    if (!mapOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMapOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mapOpen]);

  return (
    <Layout
      title="My Travel Path"
      titleImage="wordmark.png"
      icon={<BrandMark />}
      showBlog
    >
      {/* A one-line tagline and the search first, then what is new, then every region open (they stay open for
          readers and the AdSense review alike, user 2026-12-16 and 2026-12-17). Who is behind the site is the
          "About me" section at the bottom, with the map (user, 2026-12-17: the long intro at the top made the page
          look disorganised). The visitor count sits between the blog strip and the regions (user, 2026-12-18). */}
      <p className="home-tagline">
        Walking routes for Korea, drawn stop by stop on a map by a Korean.
      </p>

      <PathSearch />

      {/* A basic money calculator (your currency to won) right below the search (user, 2026-12-24). */}
      <MoneyCalc />

      <WeekCard />

      <NewPosts />

      <LatestPosts />

      <VisitorCount />

      <ul className="list">
        {cities.map((city) => {
          const open = !closed.includes(city.id);
          return (
            <li
              key={city.id}
              id={`city-${city.id}`}
              className={`group${open ? " open" : ""}${city.image ? " has-image" : ""}`}
            >
              {city.image && (
                <Link
                  to={`/${city.id}`}
                  onClick={(e) => toggle(e, city.id)}
                  className="card group-head"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <span className={city.imageWhole ? "card-image whole" : "card-image"}>
                    <img
                      src={`${import.meta.env.BASE_URL}${city.image}`}
                      alt=""
                      decoding="async"
                    />
                  </span>
                </Link>
              )}
              {city.image && !city.theme && (
                // Over the photo's top right corner: this city's events from /this-week/.
                <Link
                  to={`/this-week/?city=${city.id}`}
                  className="city-events"
                  aria-label={
                    events(city.id) > 0
                      ? `Events in ${city.name}: ${events(city.id)}`
                      : `Events in ${city.name}`
                  }
                  title={`Events in ${city.name}`}
                >
                  <FaCalendarDays aria-hidden="true" />
                  {events(city.id) > 0 && (
                    <span className="city-events-count" aria-hidden="true">
                      {events(city.id)}
                    </span>
                  )}
                </Link>
              )}
              {/* The name row sticks under the page header while this city's paths scroll past. */}
              <Link
                to={`/${city.id}`}
                onClick={(e) => toggle(e, city.id)}
                className="group-row"
                aria-expanded={open}
              >
                <span className="card-body">
                  <span className="card-title">{city.name}</span>
                  <span className="card-meta">
                    {city.paths.length}{" "}
                    {city.paths.length === 1 ? "path" : "paths"}
                  </span>
                </span>
                {/* Next to the name, filling the row up to the chevron (user, 2026-12-21). */}
                {!city.theme && <WeatherStrip data={weather} cityId={city.id} />}
                <span className="chevron caret">›</span>
              </Link>
              {open && (
                <ul className={`sublist${city.intro ? " has-intro" : ""}`}>
                  {city.paths.map((path) => (
                    <li key={path.id}>
                      <Link to={`/${city.id}/${path.id}`} className="child">
                        <span className="card-body">
                          <span className="card-title"><PathName name={path.name} /></span>
                          <Tags tags={path.tags} duration={path.duration} soon={!hasMap(path)} />
                        </span>
                        <span className="chevron">›</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {open && city.intro && (
                <section className="city-intro" aria-label={city.theme ? "About these routes" : `About ${city.name}`}>
                  <h3>{city.theme ? "About these routes" : `About ${city.name}`}</h3>
                  {city.intro.map((para, i) => (
                    <p key={i}>
                      <RichText text={para} />
                    </p>
                  ))}
                  {city.imageCredit && (
                    <p className="photo-credit">{city.imageCredit}</p>
                  )}
                </section>
              )}
            </li>
          );
        })}
      </ul>

      {/* The credit only when at least one city shows its weather. */}
      {weather && cities.some((c) => !c.theme && weatherDays(weather, c.id)) && (
        <p className="weather-credit">
          Weather: 7-day forecast (daytime high) from the Korea Meteorological Administration (KMA, weather.go.kr),
          updated{" "}
          {new Date(weather.updated).toLocaleString("en-GB", {
            day: "numeric",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Asia/Seoul",
          })}{" "}
          KST. Weather icons: <a href="https://openmoji.org">OpenMoji</a> (CC BY-SA 4.0).
        </p>
      )}
      {/* The money calculator's rate source; its free terms ask for a link (the rate line under the calculator was
          removed at the user's wish, 2026-12-23). */}
      <p className="weather-credit">
        Exchange rates: <a href="https://www.exchangerate-api.com">Rates By Exchange Rate API</a>, updated once a day.
      </p>

      <section className="home-about" aria-labelledby="home-about-title">
        <h2 id="home-about-title" className="new-posts-label">About me</h2>
        <p>
          I have lived in Korea for 33 years and first saw most of these places as a student, and each route is the day
          I would plan for a friend visiting for the first time.
        </p>
        <p>
          Every path has its own map with numbered stops and a Naver Map link on each pin, plus why it is worth the
          trip, a little history and the opening hours to check. The <Link to="/blog/">blog</Link> is my diary about
          Korean food, customs and seasons, and the <Link to="/this-week/">events page</Link> shows what is on in the
          next two weeks. <Link to="/about/">More about me</Link>
        </p>
      </section>

      <button
        type="button"
        className="korea-map-trigger"
        onClick={() => setMapOpen(true)}
        aria-label="View full-size map of South Korea"
      >
        <img
          className="korea-map"
          src={`${import.meta.env.BASE_URL}korea-map.webp`}
          alt="Map of South Korea showing its provinces and major cities"
          width={724}
          height={960}
          decoding="async"
        />
      </button>

      <SocialLinks />

      {mapOpen && (
        <div
          className="map-overlay"
          onClick={() => setMapOpen(false)}
          role="button"
          tabIndex={0}
          aria-label="Close map"
        >
          <img
            className="map-overlay-image"
            src={`${import.meta.env.BASE_URL}korea-map.webp`}
            alt="Map of South Korea showing its provinces and major cities"
            decoding="async"
          />
        </div>
      )}
      <InstallButton />
    </Layout>
  );
}
