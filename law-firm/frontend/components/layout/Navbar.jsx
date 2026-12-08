import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const path = useLocation().pathname
  const onFounders = path === '/founders'
  // Companies hero is light grey, so the menu is dark there until it turns into the solid grey bar
  const onCompaniesTop = path === '/companies' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''} ${open ? 'nav--open' : ''} ${onFounders && !scrolled ? 'nav--ink' : ''} ${onCompaniesTop ? 'nav--co-light' : ''}`}>
      <div className="nav-inner">
        <Logo />
        <nav className="nav-links" aria-label="Main">
          <div className="nav-group">
            <span className="nav-label">Explore as <span className="dash" /></span>
            <NavLink to="/founders" onClick={close}>Founders</NavLink>
            <NavLink to="/companies" onClick={close}>Companies</NavLink>
            <NavLink to="/investors" onClick={close}>Investors</NavLink>
          </div>
          <NavLink to="/contact" className="btn btn-outline" onClick={close}>Contact us</NavLink>
        </nav>
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  )
}
