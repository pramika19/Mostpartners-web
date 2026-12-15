import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LogoMark } from './Logo.jsx'
import useStoredChoice from '../../hooks/useStoredChoice.js'

// Hero background switch (Original / Rich Gradient)
const AUDIENCE = ['/founders', '/companies', '/investors']

export default function Navbar() {
  const path = useLocation().pathname
  const onAudience = AUDIENCE.includes(path)
  const [heroBg, pickHeroBg] = useStoredChoice('hero-bg', ['original', 'rich'], 'original')
  const rich = onAudience && heroBg === 'rich'

  useEffect(() => {
    const root = document.documentElement
    if (rich) root.dataset.heroBg = 'rich'
    else delete root.dataset.heroBg
  }, [rich])

  if (path === '/') return <HomeNav />
  const heroSwitch = (
    <div className="hero-bg-switch" role="radiogroup" aria-label="Hero background">
      <button type="button" role="radio" aria-checked={heroBg === 'original'} onClick={() => pickHeroBg('original')}>Original</button>
      <button type="button" role="radio" aria-checked={heroBg === 'rich'} onClick={() => pickHeroBg('rich')}>Rich<span className="hero-bg-long"> Gradient</span></button>
    </div>
  )

  if (path === '/founders') return <HomeNav page="founders" btn="pg-btn" heroSwitch={heroSwitch} />
  if (path === '/companies') return <HomeNav key="companies" page="companies" btn="pg-btn" heroSwitch={heroSwitch} />
  if (path === '/investors') return <HomeNav key="investors" page="investors" btn="pg-btn" heroSwitch={heroSwitch} />
  if (path === '/contact') return <HomeNav key="contact" page="contact" btn="ct-btn" />
  return <HomeNav />
}

const ArrowRight = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 10h10M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// Site menu (reference build; the page motion scripts run it)
function HomeNav({ page, btn = 'h-btn', heroSwitch = null }) {
  const here = (key) => (key === page ? 'page' : undefined)
  const wordmark = (label) => (
    <Link className="wordmark" to="/" aria-label="MOST Partners home" aria-current={page ? undefined : 'page'}>
      <LogoMark className="wordmark__logo" title={label} />
    </Link>
  )

  return (
    <>
      <header className="top-nav">
        {wordmark('MOST Partners')}
        <nav className="top-nav__menu top-nav__menu--right" aria-labelledby="nav-explore-as">
          <span className="top-nav__lead" id="nav-explore-as">explore as</span>
          <Link to="/founders" aria-current={here('founders')}>Founders</Link>
          <Link to="/companies" aria-current={here('companies')}>Companies</Link>
          <Link to="/investors" aria-current={here('investors')}>Investors</Link>
        </nav>
        {heroSwitch}
        <Link className={`nav-cta ${btn}`} to="/contact" aria-current={here('contact')}>Contact us</Link>
        <button className="icon-button" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
          <span /><span />
        </button>
      </header>
      <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
        <div className="mobile-menu__panel">
          <div className="mobile-menu__top">
            {wordmark('MOST')}
            <button className="close-button" type="button" aria-label="Close menu">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <nav className="mobile-menu__links" aria-label="Site pages">
            <div className="mobile-menu__group">
              <p className="mobile-menu__lead" id="mobile-menu-explore">explore as</p>
              <ul className="mobile-menu__audience" aria-labelledby="mobile-menu-explore">
                {['founders', 'companies', 'investors'].map((key) => (
                  <li key={key}>
                    <Link className={`mobile-menu__route mobile-menu__route--${key}`} to={`/${key}`} aria-current={here(key)}>
                      {key[0].toUpperCase() + key.slice(1)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="mobile-menu__foot">
            {heroSwitch}
            <Link className={`mobile-menu__cta ${btn} btn--solid`} to="/contact" aria-current={here('contact')}>
              <span>Contact us</span>
              <ArrowRight />
            </Link>
            <div className="mobile-menu__contact">
              <a className="mobile-menu__mail" href="mailto:bemost@mostpartners.com">bemost@mostpartners.com</a>
            </div>
          </div>
          <div className="mobile-menu__ridge" aria-hidden="true">
            <img src={`${import.meta.env.BASE_URL}images/gora-bez-tla-2000px.svg`} width="2000" height="850" alt="" decoding="async" />
          </div>
        </div>
      </div>
    </>
  )
}
