import { useLayoutEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Ambient from './components/layout/Ambient.jsx'
import ScrollManager from './components/layout/ScrollManager.jsx'
import ScrollRail from './components/layout/ScrollRail.jsx'
import useReveal from './hooks/useReveal.js'
import Home from './pages/Home.jsx'
import Founders from './pages/Founders.jsx'
import Companies from './pages/Companies.jsx'
import Investors from './pages/Investors.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  useReveal()
  // Page classes on html and body; styles are scoped to them
  const path = useLocation().pathname
  const onHome = path === '/'
  const audience = ['founders', 'companies', 'investors'].find((key) => path === `/${key}`)
  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.toggle('is-home', onHome)
    root.classList.toggle('is-audience', !!audience)
    ;['founders', 'companies', 'investors'].forEach((key) => {
      root.classList.toggle(`is-${key}`, audience === key)
      document.body.classList.toggle(`page--${key}`, audience === key)
    })
    document.body.classList.toggle('page', !!audience)
    document.body.classList.toggle('page--audience', !!audience)
  }, [onHome, audience])
  const reference = onHome || !!audience

  return (
    <>
      <ScrollManager />
      {!reference && <Ambient />}
      {!reference && <ScrollRail />}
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
