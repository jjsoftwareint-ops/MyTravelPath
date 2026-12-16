import { useCallback, useEffect, useState, type MouseEvent } from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import AuthorBox from '../components/AuthorBox'
import Link from '../components/Link'
import AdSlot from '../components/AdSlot'
import { PostBookmarkToggle } from '../components/BookmarkButton'
import ImagePopup, { type PopupPage } from '../components/ImagePopup'
import InstallButton from '../components/InstallButton'
import Layout from '../components/Layout'
import RelatedPosts from '../components/RelatedPosts'
import RichText from '../components/RichText'
import SajuToday from '../components/SajuToday'
import ShareLink from '../components/ShareLink'
import { findPost, neighbours, type Block } from '../data/blog'
import { formatDate } from '../dates'
import { framedSrc, siteName } from '../framing'
import { setLastRead } from '../lastRead'
import { usePageMeta } from '../seo'

// A photo's source and licence links open in the site's popup, like text links (RichText);
// a modified click, or a site that refuses frames (framing.ts), still opens a new tab.
function popupClick(href: string, onLink: (page: PopupPage) => void) {
  return (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    const src = framedSrc(href)
    if (!src) return
    e.preventDefault()
    onLink({ query: siteName(href), src, href })
  }
}

function renderBlock(
  b: Block,
  i: number,
  from: string,
  onPlace: (query: string) => void,
  onLink: (page: PopupPage) => void,
) {
  switch (b.type) {
    case 'p':
      return (
        <p key={i}>
          <RichText text={b.text} onPlace={onPlace} onLink={onLink} />
        </p>
      )
    case 'h':
      return (
        <h2 key={i}>
          {b.icon && <img className="h-emoji" src={`${import.meta.env.BASE_URL}emoji/${b.icon}.png`} alt="" width="28" height="28" />}
          {b.text}
        </h2>
      )
    case 'emoji':
      return (
        <p key={i} className="post-emoji" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}emoji/${b.name}.png`} alt="" width="72" height="72" />
        </p>
      )
    case 'space':
      return <div key={i} className="post-space" aria-hidden="true" />
    case 'list':
      return (
        <ul key={i} className="post-bullets">
          {b.items.map((t) => (
            <li key={t}>
              <RichText text={t} onPlace={onPlace} onLink={onLink} />
            </li>
          ))}
        </ul>
      )
    case 'dishes':
      return (
        <ul key={i} className="post-dishes">
          {b.items.map((d) => {
            return (
              <li key={d.text}>
                <span className="dish-icon" aria-hidden="true">
                  <img src={`${import.meta.env.BASE_URL}emoji/${d.icon}.png`} alt="" width="40" height="40" />
                </span>
                <span>
                  <RichText text={d.text} onPlace={onPlace} onLink={onLink} />
                </span>
              </li>
            )
          })}
        </ul>
      )
    case 'table':
      return (
        <table key={i} className="post-table">
          <thead>
            <tr>
              {b.head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r) => (
              <tr key={r[0]}>
                {r.map((c, j) => (
                  <td key={j}>
                    <RichText text={c} onPlace={onPlace} onLink={onLink} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )
    case 'quote':
      return (
        <blockquote key={i}>
          <RichText text={b.text} onPlace={onPlace} onLink={onLink} />
        </blockquote>
      )
    case 'verdict':
      return (
        <p key={i} className="post-verdict">
          <RichText text={b.text} onPlace={onPlace} onLink={onLink} />
        </p>
      )
    case 'img':
      return (
        <figure key={i} className="post-figure">
          <a href={b.href} target="_blank" rel="noopener noreferrer" onClick={popupClick(b.href, onLink)}>
            <img src={`${import.meta.env.BASE_URL}blog/${b.src}`} alt={b.alt} loading="lazy" decoding="async" />
          </a>
          <figcaption>
            {b.caption} Photo:{' '}
            <a href={b.href} target="_blank" rel="noopener noreferrer" onClick={popupClick(b.href, onLink)}>
              {b.credit.author}
            </a>
            {', '}
            <a
              href={b.credit.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={popupClick(b.credit.licenseUrl, onLink)}
            >
              {b.credit.license}
            </a>
            {`, via ${b.credit.via ?? 'Wikimedia Commons'}.`}
          </figcaption>
        </figure>
      )
    case 'photo':
      return (
        <figure key={i} className="post-figure">
          <img src={`${import.meta.env.BASE_URL}blog/${b.src}`} alt={b.alt} loading="lazy" decoding="async" />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      )
    case 'video':
      // youtube-nocookie: YouTube sets no cookies until the reader presses play.
      return (
        <figure key={i} className="post-figure post-video">
          <div className="post-video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${b.id}`}
              title={b.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <figcaption>{b.caption}</figcaption>
        </figure>
      )
    case 'route':
      return (
        <p key={i} className="post-route">
          <Link to={`/${b.cityId}/${b.pathId}/`} state={{ from }}>
            {b.text} ›
          </Link>
        </p>
      )
    case 'ad':
      return <AdSlot key={i} slot={b.slot} />
    case 'saju':
      return <SajuToday key={i} />
  }
}

export default function BlogPost() {
  const { postId } = useParams()
  const { pathname } = useLocation()
  const post = findPost(postId)
  // Google Images of a word, or an outside link (src/framing.ts), in one popup.
  const [popup, setPopup] = useState<PopupPage | null>(null)
  const closePopup = useCallback(() => setPopup(null), [])
  const showImages = useCallback((query: string) => setPopup({ query }), [])
  usePageMeta()
  useEffect(() => {
    if (post) setLastRead(post.id)
  }, [post])
  if (!post) return <Navigate to="/blog/" replace />
  const { newer, older } = neighbours(post.id)
  return (
    <Layout
      title="Blog"
      subtitle="Stories about Korea"
      blogTheme
      backTo="/blog/"
      actions={<ShareLink compact title={post.title} text={`${post.title} – on the My Travel Path blog`} />}
    >
      <article className="card post">
        <header className="post-head">
          <div className="post-head-row">
            <p className="page-credit post-credit">
              By <Link to="/about">Jin</Link> ·{' '}
              <time dateTime={post.updated}>Updated {formatDate(post.updated)}</time>
            </p>
            <PostBookmarkToggle postId={post.id} />
          </div>
          <h1>
            {post.title}{' '}
            <img className="title-emoji" src={`${import.meta.env.BASE_URL}emoji/${post.icon}.png`} alt="" width="32" height="32" />
          </h1>
        </header>
        <div className="post-body">
          {post.body.map((b, i) => renderBlock(b, i, pathname, showImages, setPopup))}
          {/* Inside the text block, so reader-mode tools that keep only the post body keep it too. */}
          <AuthorBox />
        </div>
        <AdSlot slot="below" />
        <ul className="hashtags" aria-label="Tags">
          {post.keywords.map((k) => (
            <li key={k}>#{k}</li>
          ))}
        </ul>
        <nav className="post-nav" aria-label="More posts">
          {older ? (
            <Link to={`/blog/${older.id}/`} rel="prev">
              <small>‹ Previous</small>
              <strong>{older.title}</strong>
            </Link>
          ) : (
            <span className="disabled" aria-disabled="true">
              <small>‹ Previous</small>
              <strong>This is the first post</strong>
            </span>
          )}
          {newer ? (
            <Link to={`/blog/${newer.id}/`} rel="next" className="next">
              <small>Next ›</small>
              <strong>{newer.title}</strong>
            </Link>
          ) : (
            <span className="disabled next" aria-disabled="true">
              <small>Next ›</small>
              <strong>You are up to date</strong>
            </span>
          )}
        </nav>
      </article>
      <section className="blog-wrap all-posts">
        <h2>More stories</h2>
        <RelatedPosts currentId={post.id} />
        <p className="emoji-credit">Emoji: OpenMoji (CC BY-SA 4.0)</p>
      </section>
      {popup && <ImagePopup {...popup} onClose={closePopup} />}
      <InstallButton />
    </Layout>
  )
}
