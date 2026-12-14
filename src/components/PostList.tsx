import { IoBookOutline } from 'react-icons/io5'
import Link from './Link'
import { postsByMonth } from '../data/blog'
import { formatMonth } from '../dates'
import { useLastRead } from '../lastRead'
import { useNewPostsAtLoad } from '../newPosts'

// Title list of every post, grouped by month; used on /blog/ (a post shows RelatedPosts instead).
// `tag` (lower case) keeps only the posts carrying that hashtag; months left empty drop out.
export default function PostList({ currentId, tag }: { currentId?: string; tag?: string }) {
  const lastRead = useLastRead()
  const fresh = useNewPostsAtLoad()
  const groups = postsByMonth()
    .map((g) => ({ ...g, posts: tag ? g.posts.filter((p) => p.keywords.some((k) => k.toLowerCase() === tag)) : g.posts }))
    .filter((g) => g.posts.length > 0)
  return (
    <div className="post-list">
      {groups.map((g) => (
        // Every month starts open (user, 2026-11-01); a visitor can still fold one.
        <details key={g.month} open>
          <summary>{formatMonth(g.month + '-01')}</summary>
          <ul>
            {g.posts.map((p) => (
              <li key={p.id}>
                <Link to={`/blog/${p.id}/`} aria-current={p.id === currentId ? 'page' : undefined}>
                  <strong>{p.title}</strong>
                  <span>{p.teaser}</span>
                  <span className="post-list-tags">{p.keywords.map((k) => `#${k}`).join(' ')}</span>
                  {p.id === lastRead && p.id !== currentId && <em className="pill">
                      <IoBookOutline aria-hidden="true" /> Continue reading
                    </em>}
                  {fresh.includes(p) && p.id !== currentId && <em className="pill new">New</em>}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  )
}
