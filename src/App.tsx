import { Navigate, Route, Routes } from 'react-router-dom'
import Analytics from './components/Analytics'
import ConsentBar from './components/ConsentBar'
import PullToRefresh from './components/PullToRefresh'
import ScrollToTop from './components/ScrollToTop'
import { HistoryTrail } from './historyTrail'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Imprint from './pages/Imprint'
import PathDetail from './pages/PathDetail'
import Poster from './pages/Poster'
import Privacy from './pages/Privacy'
import Saved from './pages/Saved'
import ThisWeek from './pages/ThisWeek'

// Routes only. The router comes from the entry: BrowserRouter in the browser
// (entry-client.tsx), StaticRouter when pre-rendering (entry-server.tsx).
export default function App() {
  return (
    <>
      <Analytics />
      <ScrollToTop />
      <HistoryTrail />
      <PullToRefresh />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/imprint" element={<Imprint />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/this-week" element={<ThisWeek />} />
        <Route path="/poster" element={<Poster />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:postId" element={<BlogPost />} />
        <Route path="/:cityId" element={<Home />} />
        <Route path="/:cityId/:pathId" element={<PathDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ConsentBar />
    </>
  )
}
