import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// Every page opens at the top, except the list (/ and /city): it keeps its
// position when a city accordion toggles (the URL moves between / and /city),
// is restored by the browser on back/forward, and is restored by us when the
// visitor comes back through an in-app link (the header's back button), which
// the browser cannot do.
const PAGES = new Set(['about', 'contact', 'privacy', 'imprint', 'saved', 'this-week', 'poster', 'blog'])
const isList = (pathname: string) => {
  const parts = pathname.split('/').filter(Boolean)
  return parts.length === 0 || (parts.length === 1 && !PAGES.has(parts[0]))
}

export default function ScrollToTop() {
  const { pathname, key, state } = useLocation()
  const type = useNavigationType()
  // A tap in the site menu (SiteNav passes state.menu): a region goes to its card on the list, anything else
  // to the top. The card scroll happens a frame later, so it wins over the list's remembered position below.
  const menu = (state as { menu?: boolean } | null)?.menu
  useEffect(() => {
    if (!menu || type === 'POP') return
    const city = isList(pathname) ? pathname.split('/').filter(Boolean)[0] : undefined
    if (!city) {
      window.scrollTo(0, 0)
      return
    }
    // Wait a frame so the card has opened, and again once late photos above it have taken their height.
    const go = () => document.getElementById(`city-${city}`)?.scrollIntoView({ block: 'start' })
    const frame = requestAnimationFrame(go)
    const late = window.setTimeout(go, 400)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(late)
    }
  }, [key])
  const previous = useRef(pathname)
  const listScroll = useRef(0)
  useEffect(() => {
    const from = previous.current
    previous.current = pathname
    if (type === 'POP') return
    if (isList(pathname)) {
      if (!isList(from)) window.scrollTo(0, listScroll.current)
    } else {
      if (isList(from)) listScroll.current = window.scrollY
      window.scrollTo(0, 0)
    }
  }, [pathname, type])
  return null
}
