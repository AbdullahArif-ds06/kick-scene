import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

/** Shared page frame + scroll handling for "/#section" links. */
export default function Layout() {
  const { pathname, hash } = useLocation()
  const lastPath = useRef(pathname)

  useEffect(() => {
    if (hash) {
      // wait a frame so the page has rendered, then scroll to the section
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      })
    } else {
      // new page → jump to top instantly; same page (e.g. clicking Home) → smooth
      const samePage = lastPath.current === pathname
      window.scrollTo({ top: 0, behavior: samePage ? 'smooth' : 'instant' })
    }
    lastPath.current = pathname
  }, [pathname, hash])

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
