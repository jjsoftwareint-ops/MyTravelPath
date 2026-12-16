import Link from './Link'

// Who writes the page, at the end of every blog post and route page (user, 2026-12-16, for the AdSense review).
// A plain <section> with neutral class names: reader-mode tools drop <aside> and anything named author/byline,
// and some page checkers read pages that way (16 Dec 2026). It ties the "By JJ SOFTWARE" byline to the person behind it. Keep it true to the About page.
export default function AuthorBox() {
  return (
    <section className="writer-note" aria-labelledby="writer-note-title">
      <h2 id="writer-note-title">About the author</h2>
      <p>
        I'm Jin, a Korean software developer. I have lived in Korea for 33 years and first saw most of these places as a
        student. I publish this site through my small business, JJ SOFTWARE, draw every map myself and check the facts
        on each page.
      </p>
      <Link to="/about" className="writer-note-link">
        More about me ›
      </Link>
    </section>
  )
}
