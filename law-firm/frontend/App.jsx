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
  // Home has its own stylesheet (home.css, scoped to html.is-home), progress bar and backdrop
  const onHome = useLocation().pathname === '/'
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('is-home', onHome)
  }, [onHome])

  return (
    <>
      <ScrollManager />
      {!onHome && <Ambient />}
      {!onHome && <ScrollRail />}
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
