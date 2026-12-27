import { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { links } from './data/content.js'
import Scroll from './pages/Scroll.jsx'
import Project from './pages/Project.jsx'
import Learning from './pages/Learning.jsx'
import Post from './pages/Post.jsx'

const pages = [
  ['/', 'Home'],
  ['/projects', 'Projects'],
  ['/writing', 'Writing'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]

function NotFound() {
  return (
    <div className="page">
      <h1>Nothing here</h1>
      <p>That page doesn’t exist. <Link to="/">Go to the home page</Link>.</p>
    </div>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const isMain = pages.some(([path]) => path === pathname)

  useEffect(() => {
    if (!isMain) window.scrollTo(0, 0)
  }, [pathname, isMain])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="nav" data-page={isMain ? pathname : undefined} aria-label="Main">
        {pages.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
        ))}
      </nav>
      <main id="main" tabIndex={-1}>
        {isMain ? <Scroll /> : (
          <Routes>
            <Route path="/projects/:slug" element={<Project />} />
            <Route path="/writing/:slug" element={<Post />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </main>
      <footer className="footer">
        <span>Palak Chadha, {new Date().getFullYear()}</span>
        <a href={links.github}>GitHub</a>
        <a href={links.linkedin}>LinkedIn</a>
        <a href={links.instagram}>Instagram</a>
        <a href={`mailto:${links.email}`}>Email</a>
      </footer>
    </>
  )
}
