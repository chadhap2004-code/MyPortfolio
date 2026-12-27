import { useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AskTable from '../component/AskTable.jsx'
import OffDuty from '../component/OffDuty.jsx'
import Home from './Home.jsx'
import Projects from './Projects.jsx'
import Writing from './Writing.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'

const NAV = 56 // same as --nav in index.css

function Next({ to, children, dark }) {
  return (
    <Link className={dark ? 'next-page dark' : 'next-page'} to={to}>
      Next: <b>{children}</b>
      <svg viewBox="0 0 16 20" width="16" height="20" aria-hidden="true">
        <path d="M8 1v17M1.5 11.5 8 18l6.5-6.5" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </Link>
  )
}

// Kept outside the component so changing the address doesn't redraw every page.
const sheets = (
  <>
    <div className="sheet" data-path="/"><Home /><Next to="/projects">Projects</Next></div>
    <div className="sheet light" data-path="/projects">
      <Projects /><AskTable /><Next dark to="/writing">Writing</Next>
    </div>
    <div className="sheet deep" data-path="/writing"><Writing /><Next to="/about">About</Next></div>
    <div className="sheet light" data-path="/about"><About /><OffDuty /><Next to="/contact">Contact</Next></div>
    <div className="sheet ink" data-path="/contact"><Contact /></div>
  </>
)

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Sheets are sticky, so offsetTop changes while scrolling. Their place on the
// page is the total height of the sheets before them.
function startOf(sheet) {
  let y = 0
  for (let s = sheet.previousElementSibling; s; s = s.previousElementSibling) y += s.offsetHeight
  return y
}

// The main pages in one long scroll. Each one stays put while the next slides over it.
// The address and menu follow along, and opening /about goes straight to that page.
export default function Scroll() {
  const location = useLocation()
  const navigate = useNavigate()
  const box = useRef(null)
  const current = useRef(null)
  const gliding = useRef(false) // true while a menu click is scrolling the page

  // Tell the CSS how tall each sheet is, so tall ones only stop once fully read.
  useEffect(() => {
    const list = [...box.current.children]
    const measure = () => list.forEach((s) => s.style.setProperty('--height', `${s.offsetHeight}px`))
    measure()
    const observer = new ResizeObserver(measure)
    list.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const path = location.pathname
    const firstLoad = current.current === null
    // The visitor scrolled here, so the page is already in the right place.
    if (location.state?.fromScroll && !firstLoad) return
    current.current = path
    const go = (behavior) => {
      const sheet = box.current?.querySelector(`[data-path="${path}"]`)
      if (sheet) window.scrollTo({ top: startOf(sheet), behavior })
    }
    if (firstLoad || calm()) {
      go('instant')
    } else {
      gliding.current = true
      go('smooth')
    }
    // Late fonts can move things on the first load, so line up once more.
    if (firstLoad && document.fonts.status !== 'loaded') {
      document.fonts.ready.then(() => current.current === path && go('instant'))
    }
  }, [location])

  useEffect(() => {
    let timer
    const root = box.current
    const release = () => { gliding.current = false }

    function follow() {
      const view = window.innerHeight
      const list = [...root.children]
      const tops = list.map((s) => startOf(s) + NAV - window.scrollY)

      // Darken each sheet as the next one covers it.
      list.forEach((s, i) => {
        const covered = i + 1 < list.length ? 1 - (tops[i + 1] - NAV) / (view - NAV) : 0
        s.style.setProperty('--covered', Math.min(1, Math.max(0, covered)).toFixed(3))
      })

      if (gliding.current) {
        // Released once scrolling has been still for a moment.
        clearTimeout(timer)
        timer = setTimeout(release, 120)
        return
      }
      const atEnd = view + window.scrollY >= document.documentElement.scrollHeight - 2
      const shown = atEnd ? list.length - 1 : Math.max(0, tops.findLastIndex((t) => t <= view * 0.4))
      const { path } = list[shown].dataset
      if (path === current.current) return
      current.current = path
      navigate(path, { replace: true, state: { fromScroll: true }, preventScrollReset: true })
    }

    // Tabbing to something hidden behind another sheet brings it into view.
    function reveal({ target }) {
      const sheet = target.closest('.sheet')
      if (!sheet || !target.matches(':focus-visible')) return
      // Wait a frame: the browser does its own scrolling right after focus.
      requestAnimationFrame(() => bringUp(target, sheet))
    }

    function bringUp(target, sheet) {
      const { top, bottom } = target.getBoundingClientRect()
      const cover = sheet.nextElementSibling?.getBoundingClientRect().top ?? Infinity
      if (top >= NAV && bottom <= Math.min(cover, window.innerHeight)) return
      const inside = top - sheet.getBoundingClientRect().top
      // Past this point the next sheet starts to cover this one.
      const last = startOf(sheet) + Math.max(0, sheet.offsetHeight + NAV - window.innerHeight)
      const wanted = startOf(sheet) + inside - window.innerHeight / 3
      window.scrollTo({ top: Math.floor(Math.min(wanted, last)), behavior: 'instant' })
    }

    window.addEventListener('scroll', follow, { passive: true })
    window.addEventListener('wheel', release, { passive: true })
    window.addEventListener('touchstart', release, { passive: true })
    root.addEventListener('focusin', reveal)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', follow)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchstart', release)
      root.removeEventListener('focusin', reveal)
    }
  }, [navigate])

  return <div ref={box}>{sheets}</div>
}
