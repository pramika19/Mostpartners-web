import { useLayoutEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import ScrollManager from './components/layout/ScrollManager.jsx'
import Home from './pages/Home.jsx'
import Founders from './pages/Founders.jsx'
import Companies from './pages/Companies.jsx'
import Investors from './pages/Investors.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  // Page classes on html and body; styles are scoped to them
  const path = useLocation().pathname
  const onHome = path === '/'
  const audience = ['founders', 'companies', 'investors'].find((key) => path === `/${key}`)
  const onContact = path === '/contact'
  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.toggle('is-home', onHome)
    root.classList.toggle('is-audience', !!audience)
    root.classList.toggle('is-contact', onContact)
    ;['founders', 'companies', 'investors'].forEach((key) => {
      root.classList.toggle(`is-${key}`, audience === key)
      document.body.classList.toggle(`page--${key}`, audience === key)
    })
    document.body.classList.toggle('page', !!audience || onContact)
    document.body.classList.toggle('page--audience', !!audience)
    document.body.classList.toggle('page--contact', onContact)
  }, [onHome, audience, onContact])

  return (
    <>
      <ScrollManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* old About links */}
        <Route path="/about" element={<Navigate to="/" replace />} />
        <Route path="/founders" element={<Founders />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/investors" element={<Investors />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}
