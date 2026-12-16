import Link from "../components/Link";
import Layout from "../components/Layout";
import { usePageMeta } from "../seo";

// Who runs the site, how the routes and texts are made, how facts are checked (also read by ad reviewers).
// Keep it true to the site as it is today; update the date at the bottom on every edit.
export default function About() {
  usePageMeta();
  return (
    <Layout title="About" subtitle="Who makes My Travel Path" backTo="/">
      <section className="prose">
        <h2>Who makes it</h2>
        <p>
          I'm Jin, a Korean software developer, and this site is my own project. I
          have lived in Korea for 33 years, and I first saw most of the places
          on these pages as a student. The paths started as the routes I sent to friends visiting Korea for the
          first time: where to walk, in which order, and what not to miss. I
          draw the maps, check the facts and edit everything you read here.
        </p>

        <h2>What this site is</h2>
        <p>
          My Travel Path is a collection of walking routes for travellers in
          Korea. Each path is a real course I drew myself, street by street, on
          Google My Maps, with the stops in walking order and a Naver Map link on every
          pin, so navigation works once you are there. The page beside each map
          tells you why the walk is worth it, the story of the place and what to
          know before you go.
        </p>
        <p>
          The routes cover Seoul, Busan, Jeju, Incheon, Gyeonggi-do,
          Gangwon-do, Gyeongju, Gongju and Jeonju, smaller towns and islands
          such as Gunsan, Mokpo, Suncheon and Yeosu, plus a few themed
          collections such as K-drama filming spots. There is also a{" "}
          <Link className="link" to="/blog">
            blog
          </Link>{" "}
          about Korean customs, food and trends, and an{" "}
          <Link className="link" to="/this-week">
            events page
          </Link>{" "}
          for the coming two weeks.
        </p>

        <h2>The maps are my own work</h2>
        <p>
          Every map on this site, more than 50 of them, is one I made myself. Google
          My Maps only gives me the blank base map. Everything on top of it is
          mine: the route line traced along real footpaths and stairs, the
          numbered stops in walking order, the note and Naver Map link on each
          pin, and a layer of public toilets along the way. Food pins are places
          I checked on Kakao Map and kept only when Korean diners rate them
          well.
        </p>
        <p>
          The maps are not copied from tour companies or other travel sites, so
          you will not find them anywhere else. When a place closes or a path
          changes, I edit the map itself, and the link on each page always opens
          the current version.
        </p>

        <h2>How the paths are made</h2>
        <p>
          Most paths are walks I have done myself, on my own trips around
          Korea, and their pages say what I saw there. A few start from a
          course a local YouTuber filmed or a list of places Koreans actually
          go. I look up every stop on Naver
          Map and leave out places that have closed. Opening hours and closing days on a path page carry the
          date they were last checked.
        </p>

        <h2>How the texts are written</h2>
        <p>
          I choose the places, draw every route and check the facts. English
          is not my first language, so an AI writing assistant helps me turn my
          notes, maps and sources into clear sentences. I read and edit every
          text before it goes up, and I stand behind every word. Facts that
          change, such as hours, prices and event dates, come from the official
          page or two independent sources, and the date of the check is on the
          page. If something is wrong, I want to hear about it.
        </p>

        <h2>Photos and credits</h2>
        <p>
          Photos come from Wikimedia Commons, Korean public archives (KOGL) and
          Flickr under free licences, and some are my own. The photographer and
          licence are shown with every photo that is not mine.
        </p>

        <h2>How to use a path</h2>
        <p>
          Open a region, pick a path and tap “Open in Google Maps”. You get the
          route and the numbered stops; each pin has a Naver Map link, which is
          far better for walking directions and opening hours in Korea. If you
          can, install the Naver Map app before you travel.
        </p>

        <h2>How the site is funded</h2>
        <p>
          The site costs nothing to use and is paid for out of pocket. Google
          AdSense ads may be shown on some pages; the{" "}
          <Link className="link" to="/privacy">
            privacy policy
          </Link>{" "}
          explains what that means for your data.
        </p>

        <h2>The business behind it</h2>
        <p>
          The site is published by JJ SOFTWARE, my small registered business in
          Guro-gu, Seoul, represented by Uijin Lee. Company details are in the{" "}
          <Link className="link" to="/imprint">
            imprint
          </Link>
          .
        </p>

        <h2>Corrections and suggestions</h2>
        <p>
          A closed place, a wrong turn, a walk you think belongs here: please{" "}
          <Link className="link" to="/contact">
            get in touch
          </Link>
          . I read every message, and most corrections are live within a few
          days.
        </p>

        <p className="muted">This page was last updated on 16 December 2026.</p>
      </section>
    </Layout>
  );
}
