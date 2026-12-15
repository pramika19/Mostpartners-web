import { Link } from 'react-router-dom'
import { LogoMark } from './Logo.jsx'

// Site footer (reference build)
export default function Footer() {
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
