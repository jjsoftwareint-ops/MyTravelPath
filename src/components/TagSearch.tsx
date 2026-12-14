import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6'
import { posts } from '../data/blog'

// Every hashtag on the blog, counted once per post. Tags that differ only in case (KDrama, Kdrama) are one tag,
// shown in the spelling most posts use.
export type Tag = { key: string; label: string; count: number }
export const allTags: Tag[] = (() => {
  const byKey = new Map<string, { count: number; spellings: Map<string, number> }>()
  for (const p of posts) {
    for (const k of new Set(p.keywords)) {
      const key = k.toLowerCase()
      const t = byKey.get(key) ?? { count: 0, spellings: new Map() }
      t.count++
      t.spellings.set(k, (t.spellings.get(k) ?? 0) + 1)
      byKey.set(key, t)
    }
  }
  return [...byKey].map(([key, t]) => ({
    key,
    label: [...t.spellings].sort((a, b) => b[1] - a[1])[0][0],
    count: t.count,
  }))
})()
export const findTag = (key: string | null) => (key ? allTags.find((t) => t.key === key.toLowerCase()) : undefined)

// Tags matching what was typed: ones starting with it first, then the most used.
function suggest(query: string): Tag[] {
  const q = query.replace(/^#/, '').trim().toLowerCase()
  return allTags
    // Before anything is typed, the most used tags show, minus ones on most posts (#KoreaTravel filters nothing).
    .filter((t) => t.key.includes(q) && (q || t.count <= posts.length / 2))
    .sort((a, b) => Number(b.key.startsWith(q)) - Number(a.key.startsWith(q)) || b.count - a.count || a.key.localeCompare(b.key))
    .slice(0, 8)
}

// Hashtag search over the blog list. Typing only suggests; the list filters when a tag is picked from the dropdown.
export default function TagSearch({ active, onPick }: { active?: Tag; onPick: (tag: Tag | undefined) => void }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const listId = useId()
  const options = useMemo(() => suggest(query), [query])

  const pick = (t: Tag) => {
    onPick(t)
    setQuery('')
    setOpen(false)
    input.current?.blur()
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
      if (open && options[hi]) pick(options[hi])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <div className="tag-search">
      <div className="tag-search-box">
        <FaMagnifyingGlass aria-hidden="true" />
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-label="Search posts by hashtag"
          aria-expanded={open && options.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && options[hi] ? `${listId}-${hi}` : undefined}
          placeholder="Search hashtags, e.g. KDrama"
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
      {open && (
        <ul className="tag-search-list" id={listId} role="listbox">
          {options.length === 0 ? (
            <li className="tag-search-none">No hashtag matches “{query}”</li>
          ) : (
            options.map((t, i) => (
              <li
                key={t.key}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === hi}
                className={i === hi ? 'hi' : undefined}
                // mousedown, not click: the input's blur would close the list before a click lands.
                onMouseDown={(e) => {
                  e.preventDefault()
                  pick(t)
                }}
                onMouseEnter={() => setHi(i)}
              >
                <span>#{t.label}</span>
                <span className="tag-search-count">
                  {t.count} {t.count === 1 ? 'post' : 'posts'}
                </span>
              </li>
            ))
          )}
        </ul>
      )}
      {active && (
        <p className="tag-search-active">
          <button type="button" className="pill" onClick={() => onPick(undefined)} aria-label={`Clear #${active.label}`}>
            #{active.label} <FaXmark aria-hidden="true" />
          </button>
          <span>
            {active.count} {active.count === 1 ? 'post' : 'posts'}
          </span>
          {/* Plain-words reset at the row's end: the ✕ on the chip alone was easy to miss (user, 2026-12-14). */}
          <button type="button" className="tag-search-clear" onClick={() => onPick(undefined)}>
            Clear filter
          </button>
        </p>
      )}
    </div>
  )
}
