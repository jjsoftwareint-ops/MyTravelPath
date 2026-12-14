import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import InstallButton from '../components/InstallButton'
import Layout from '../components/Layout'
import PostList from '../components/PostList'
import ShareLink from '../components/ShareLink'
import TagSearch, { findTag } from '../components/TagSearch'
import { useHydrated } from '../hooks'
import { markBlogSeen } from '../newPosts'
import { usePageMeta } from '../seo'

// The blog list's back button steps past every blog page (the posts read from here, the list itself) to the
// page the reader came from, such as a path page or home.
const isBlogPage = (path: string) => path === '/blog' || path.startsWith('/blog/')

// Title list of the diary. The post a visitor read last carries a "Continue reading" pill,
// posts since their last look here a "New" pill (opening the list marks them seen).
export default function Blog() {
  usePageMeta()
  useEffect(() => markBlogSeen(), [])
  // The picked hashtag lives in the URL (/blog/?tag=kdrama), so a filtered list can be shared and survives
  // a reload or a back step from a post. Read only after hydration: the pre-rendered page is the full list.
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const active = hydrated ? findTag(params.get('tag')) : undefined
  const pick = (t?: { key: string }) => setParams(t ? { tag: t.key } : {}, { replace: true })
  return (
    <Layout
      title="Blog"
      subtitle="Stories about Korea"
      blogTheme
      backTo="/"
      backSkip={isBlogPage}
      actions={<ShareLink compact title="My Travel Path Blog" text="Stories about Korea, on My Travel Path" />}
    >
      <div className="blog-wrap">
        <TagSearch active={active} onPick={pick} />
        <PostList tag={active?.key} />
        <p className="emoji-credit">Emoji: OpenMoji (CC BY-SA 4.0)</p>
      </div>
      <InstallButton />
    </Layout>
  )
}
