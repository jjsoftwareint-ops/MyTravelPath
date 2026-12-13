import { IoBookOutline } from 'react-icons/io5'
import Link from './Link'
import { relatedPosts, type Post } from '../data/blog'
import { useLastRead } from '../lastRead'
import { useNewPostsAtLoad } from '../newPosts'

// A few posts under each post, in the same look as the blog list: posts new since the visitor's last visit first
// (browser only), then the ones closest in topic. The whole archive stays on /blog/, one link away.
export default function RelatedPosts({ currentId }: { currentId: string }) {
  const lastRead = useLastRead()
  const fresh = useNewPostsAtLoad()
  const related = relatedPosts(currentId)
  const shown: Post[] = []
  for (const p of [...fresh, ...related]) {
    if (p.id !== currentId && !shown.includes(p) && shown.length < 5) shown.push(p)
  }
  return (
    <div className="post-list">
      <ul>
        {shown.map((p) => (
          <li key={p.id}>
            <Link to={`/blog/${p.id}/`}>
              <strong>{p.title}</strong>
              <span>{p.teaser}</span>
              {p.id === lastRead && (
                <em className="pill">
                  <IoBookOutline aria-hidden="true" /> Continue reading
                </em>
              )}
              {fresh.includes(p) && <em className="pill new">New</em>}
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/blog/" className="all-posts-link">
        All posts ›
      </Link>
    </div>
  )
}
