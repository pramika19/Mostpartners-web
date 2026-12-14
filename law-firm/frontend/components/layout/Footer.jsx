import { Link, useLocation } from 'react-router-dom'
import Logo, { LogoMark } from './Logo.jsx'

export default function Footer() {
  const path = useLocation().pathname
  if (['/', '/founders', '/companies', '/investors'].includes(path)) return <HomeFooter />

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand" data-reveal>
          <Logo />
          <p>Long-term partners in law and business.</p>
        </div>
        <div className="footer-col" data-reveal style={{ '--d': '0.2s' }}>
          <h4>Explore as</h4>
          <Link to="/founders">Founders</Link>
          <Link to="/companies">Companies</Link>
          <Link to="/investors">Investors</Link>
        </div>
        <div className="footer-col" data-reveal style={{ '--d': '0.3s' }}>
          <h4>Contact</h4>
          <a href="mailto:bemost@mostpartners.com">bemost@mostpartners.com</a>
          <span>Bracka 20, 00-028 Warsaw, Poland</span>
          <a href="https://www.linkedin.com" className="social" aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Most Partners. All rights reserved.</span>
      </div>
    </footer>
  )
}

// Footer of Home and the audience pages
function HomeFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top site-footer__top--routes">
          <div className="site-footer__brand">
            <Link className="wordmark" to="/" aria-label="MOST Partners home">
              <LogoMark className="wordmark__logo" />
            </Link>
            <p>Long-term partners in law and business.</p>
          </div>
          <nav className="site-footer__col" aria-label="Audience">
            <p className="site-footer__col-title">Explore as</p>
            <ul>
              <li><Link to="/founders">Founders</Link></li>
              <li><Link to="/companies">Companies</Link></li>
              <li><Link to="/investors">Investors</Link></li>
            </ul>
          </nav>
          <div className="site-footer__col">
            <p className="site-footer__col-title">Contact</p>
            <ul>
              <li><a href="mailto:bemost@mostpartners.com">bemost@mostpartners.com</a></li>
            </ul>
          </div>
        </div>
        <div className="site-footer__divider" aria-hidden="true" />
        <div className="site-footer__bottom">
          <ul className="site-footer__legal">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms &amp; Conditions</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
