import { useLocation } from 'react-router-dom'
import Link from './Link'
import { cities } from '../data/travel'

// The site menu under the header on every page: each region, then the blog and the events page.
// One row that scrolls sideways on a phone. Before 2026-12-13 a path or blog page had only a back arrow, so
// neither a visitor nor a reviewer could reach the rest of the site from it (AdSense asks for a menu by topic).
export default function SiteNav() {
  const { pathname } = useLocation()
  const top = pathname.split('/')[1] ?? ''
  const items = [
    ...cities.map((c) => ({ to: `/${c.id}/`, key: c.id, label: c.theme ? 'Themes' : c.name })),
    { to: '/blog/', key: 'blog', label: 'Blog' },
    { to: '/this-week/', key: 'this-week', label: 'Events' },
  ]
  return (
    <nav className="site-nav" aria-label="Site">
      <ul>
        {items.map((i) => (
          <li key={i.key}>
            <Link to={i.to} state={{ menu: true }} aria-current={top === i.key ? 'page' : undefined}>
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
