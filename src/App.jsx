import { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { links } from './data/content.js'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Project from './pages/Project.jsx'
import Writing from './pages/Writing.jsx'
import Post from './pages/Post.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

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

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="nav" aria-label="Main">
        {pages.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
        ))}
      </nav>
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/writing/:slug" element={<Post />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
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
