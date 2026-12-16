import Link from './Link'

// Who writes the page, at the end of every blog post and route page (user, 2026-12-16, for the AdSense review).
// It ties the "By JJ SOFTWARE" byline to the person behind it. Keep it true to the About page.
export default function AuthorBox() {
  return (
    <aside className="author-box" aria-labelledby="author-box-title">
      <h2 id="author-box-title">About the author</h2>
      <p>
        I'm Jin, a Korean software developer. I have lived in Korea for 33 years and first saw most of these places as a
        student. I publish this site through my small business, JJ SOFTWARE, draw every map myself and check the facts
        on each page.
      </p>
      <Link to="/about" className="author-box-link">
        More about me ›
      </Link>
    </aside>
  )
}
