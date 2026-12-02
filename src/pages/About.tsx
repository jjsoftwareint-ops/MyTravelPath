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
        <h2>What this site is</h2>
        <p>
          My Travel Path is a collection of walking routes for travellers in
          Korea. Each path is a real course drawn street by street on Google My
          Maps, with the stops in walking order and a Naver Map link on every
          pin, so navigation works once you are there. The page beside each map
          tells you why the walk is worth it, the story of the place and what to
          know before you go.
        </p>
        <p>
          The routes cover Seoul, Busan, Jeju, Incheon, Gyeonggi-do,
          Gangwon-do, Gyeongju, Jeonju and Asan, plus a few themed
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

        <h2>Who runs it</h2>
        <p>
          The site is published by JJ SOFTWARE, a small registered business in
          Guro-gu, Seoul, represented by Uijin Lee. I am a Korean software
          developer, and the paths started as the routes I sent to friends visiting Korea for
          the first time. Company details are in the{" "}
          <Link className="link" to="/imprint">
            imprint
          </Link>
          .
        </p>

        <h2>How the paths are made</h2>
        <p>
          A path starts from a walk I know, a course a local YouTuber filmed, or
          a list of places Koreans actually go. I look up every stop on Naver
          Map, leave out places that have closed, and trace the route along
          real footpaths and stairs. Every map also marks the public toilets
          along the way. Opening hours and closing days on a path page carry the
          date they were last checked.
        </p>

        <h2>How the texts are written</h2>
        <p>
          I choose the places and draw the routes myself. The texts on the path
          pages, the blog and the events page are drafted with an AI writing
          assistant, from my maps and notes and from official pages and Korean
          news, and published under my name. Facts that change, such as hours,
          prices and event dates, come from the official page or two
          independent sources, and the date of the check is on the page. If
          something is wrong, I want to hear about it.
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

        <h2>Corrections and suggestions</h2>
        <p>
          A closed place, a wrong turn, a walk you think belongs here: please{" "}
          <Link className="link" to="/contact">
            get in touch
          </Link>
          . I read every message, and most corrections are live within a few
          days.
        </p>

        <p className="muted">This page was last updated on 2 December 2026.</p>
      </section>
    </Layout>
  );
}
