import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaMagnifyingGlass } from 'react-icons/fa6'
import { cities, hasMap } from '../data/travel'
import PathName from './PathName'
import { searchWords, track } from '../events'

// Spaces, hyphens, apostrophes and # do not count, so "cable car" finds #SeaCableCar and "ikseon dong" Ikseon-dong.
const norm = (s: string) => s.toLowerCase().replace(/[\s\-'’#]/g, '')

// `via`: a place on the route, named in the result row. A Korean search word often names a neighbouring landmark
// (경복궁 흥례문), so a Korean hit shows the city instead.
type Field = { text: string; key: string; weight: number; via?: boolean }
type Entry = { href: string; name: string; city: string; soon: boolean; fields: Field[] }

// One entry per path: its name, city, tags and hashtags, and every place linked in its route ([[Name|한국어]]).
const index: Entry[] = cities.flatMap((city) =>
  city.paths.map((path) => {
    const fields: Field[] = []
    const add = (text: string, weight: number, via = false) => {
      const key = norm(text)
      if (key) fields.push({ text, key, weight, via })
    }
    add(path.name, 3)
    add(city.name, 2)
    for (const t of path.tags ?? []) add((typeof t === 'string' ? t : t.label).replace(/^[^\p{L}\p{N}]+/u, ''), 2)
    for (const k of path.keywords ?? []) add(k, 2)
    for (const g of path.guide?.groups ?? []) add(g.title, 1, true)
    const lines = [...(path.guide?.route ?? []), ...(path.guide?.groups ?? []).flatMap((g) => g.places)]
    for (const line of lines) {
      for (const [, place, korean] of line.matchAll(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g)) {
        add(place, 1, true)
        if (korean) fields.push({ text: place, key: norm(korean), weight: 1 })
      }
    }
    return { href: `/${city.id}/${path.id}`, name: path.name, city: city.name, soon: !hasMap(path), fields }
  }),
)

type Hit = { entry: Entry; weight: number; via?: string }

// Paths matching what was typed: a hit in the name first, then city, tag or hashtag, then a place on the route.
function search(query: string): Hit[] {
  const q = norm(query)
  if (!q) return []
  const hits: Hit[] = []
  for (const entry of index) {
    // The closest field wins: higher weight, then the shortest text (an exact name beats a longer one containing it).
    const best = entry.fields
      .filter((f) => f.key.includes(q))
      .sort((a, b) => b.weight - a.weight || Number(b.via) - Number(a.via) || a.key.length - b.key.length)[0]
    if (best) hits.push({ entry, weight: best.weight, via: best.via ? best.text : undefined })
  }
  // Stable sort: equal hits keep the order of the home page.
  return hits.sort((a, b) => b.weight - a.weight).slice(0, 8)
}

// Search box on the home page: typing lists matching paths, picking one opens it. Looks and works like the blog's
// hashtag search (TagSearch.tsx) and shares its CSS.
export default function PathSearch() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const listId = useId()
  const navigate = useNavigate()
  const options = useMemo(() => search(query), [query])
  const showList = open && query.trim() !== ''

  // Two seconds without typing on a search that finds nothing: count it once, an idea for a new path.
  const missed = useRef(new Set<string>())
  useEffect(() => {
    if (!query.trim() || options.length > 0) return
    const timer = setTimeout(() => {
      const words = searchWords(query)
      if (!words || missed.current.has(words)) return
      missed.current.add(words)
      track('search-none', words)
    }, 2000)
    return () => clearTimeout(timer)
  }, [query, options])

  const pick = (h: Hit) => {
    track('search-pick', h.entry.href)
    setQuery('')
    setOpen(false)
    input.current?.blur()
    navigate(h.entry.href)
  }
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setHi((h) => Math.min(h + 1, options.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHi((h) => Math.max(h - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (showList && options[hi]) pick(options[hi])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <div className="tag-search path-search">
      <div className="tag-search-box">
        <FaMagnifyingGlass aria-hidden="true" />
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-label="Search walking paths"
          aria-expanded={showList && options.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && options[hi] ? `${listId}-${hi}` : undefined}
          placeholder="Search paths, e.g. palace, cable car"
          autoComplete="off"
          enterKeyHint="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setHi(0)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKey}
        />
      </div>
      {showList && (
        <ul className="tag-search-list" id={listId} role="listbox">
          {options.length === 0 ? (
            <li className="tag-search-none">No path matches “{query.trim()}”</li>
          ) : (
            options.map((h, i) => (
              <li
                key={h.entry.href}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === hi}
                className={i === hi ? 'hi' : undefined}
                // mousedown, not click: the input's blur would close the list before a click lands.
                onMouseDown={(e) => {
                  e.preventDefault()
                  pick(h)
                }}
                onMouseEnter={() => setHi(i)}
              >
                <span className="path-search-name">
                  <PathName name={h.entry.name} />
                  {h.entry.soon && <span className="path-search-soon"> · soon</span>}
                </span>
                <span className="tag-search-count">{h.via ? `via ${h.via}` : h.entry.city}</span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}
