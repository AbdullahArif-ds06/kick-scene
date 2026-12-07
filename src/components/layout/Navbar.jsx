import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from '../ui/Logo.jsx'
import Button from '../ui/Button.jsx'
import { NAV_LINKS } from '../../config/site.js'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const current = location.pathname + location.hash

  // add a solid background once the user scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close the mobile menu after navigating; lock page scroll while it's open
  useEffect(() => setOpen(false), [current])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" aria-label="KICK SCENE home"><Logo /></Link>

        <nav className="nav__menu" aria-label="Main">
          <ul className="nav__links">
            {NAV_LINKS.map((link, i) => (
              <li key={link.to} style={{ '--i': i }}>
                <Link to={link.to} className={`nav__link ${current === link.to || (link.to === '/' && current === '/') ? 'is-active' : ''}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button to="/#collection" size="sm" className="nav__cta">Explore Kicks</Button>
        </nav>

        <button
          className="nav__burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
