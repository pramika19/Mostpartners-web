import { useState } from 'react'
import PageHero from '../../components/shared/PageHero.jsx'
import GrowTogether from '../../components/shared/GrowTogether.jsx'
import Achieve from './Achieve.jsx'
import HowWeWork from './HowWeWork.jsx'
import CompaniesRidge from './companies/CompaniesRidge.jsx'
import CompaniesScene from './companies/CompaniesScene.jsx'
import CompaniesHow from './companies/CompaniesHow.jsx'
import ExpertiseOrbit from './companies/ExpertiseOrbit.jsx'
import FounderScene from './founders/FounderScene.jsx'
import AchieveTimeline from './founders/AchieveTimeline.jsx'
import ExpertiseVenn from './founders/ExpertiseVenn.jsx'
import InvestorScene from './investors/InvestorScene.jsx'
import InvestorsAchieve from './investors/InvestorsAchieve.jsx'
import ExpertiseSteps from './investors/ExpertiseSteps.jsx'
import InvestorTone from './investors/InvestorTone.jsx'
import CompaniesLook from './companies/CompaniesLook.jsx'
import InvestorLook from './investors/InvestorLook.jsx'
import { ROUTE_PAGES } from './routes.js'

// What each page is built from, top to bottom.
const PARTS = {
  founders: {
    scene: <FounderScene />,
    edge: <CompaniesRidge hiker />,
    achieve: (p) => <AchieveTimeline intro={p.achieveIntro} items={p.achieve} />,
    how: (p) => <HowWeWork audience="founders" steps={p.how} />,
    expertise: <ExpertiseVenn />,
    footer: <GrowTogether image="footer-founders" variant="sunset" />,
  },
  companies: {
    scene: <CompaniesScene />,
    edge: <CompaniesRidge />,
    achieve: (p) => <Achieve intro={p.achieveIntro} items={p.achieve} />,
    how: (p) => <CompaniesHow steps={p.how} />,
    expertise: <ExpertiseOrbit />,
    footer: <GrowTogether image="footer-companies-sand" variant="mist" />,
  },
  investors: {
    scene: <InvestorScene />,
    edge: <CompaniesRidge />,
    achieve: (p) => <InvestorsAchieve intro={p.achieveIntro} items={p.achieve} />,
    how: (p) => <CompaniesHow steps={p.how} eyebrow={null} title="How We Work with Investors" image="how-investors-slope" className="chow--investors" />,
    expertise: <ExpertiseSteps />,
    footer: <GrowTogether image="footer-investors-2a436c" variant="twilight" />,
  },
}

function readLook() {
  try { return localStorage.getItem('companies-look') === 'grey' ? 'grey' : 'tan' } catch { return 'tan' }
}

function readInvLook() {
  try { return localStorage.getItem('investors-look') === 'arc' ? 'arc' : 'full' } catch { return 'full' }
}

function readTone() {
  try { return localStorage.getItem('investors-tone') === 'ink' ? 'ink' : 'blue' } catch { return 'blue' }
}

export default function RoutePage({ route }) {
  const page = ROUTE_PAGES[route]
  const parts = PARTS[route]
  const [tone, setTone] = useState(readTone)
  const pickTone = (next) => {
    setTone(next)
    try { localStorage.setItem('investors-tone', next) } catch { /* private mode: keep it for this visit */ }
  }
  const [look, setLook] = useState(readLook)
  const pickLook = (next) => {
    setLook(next)
    try { localStorage.setItem('companies-look', next) } catch { /* private mode: keep it for this visit */ }
  }
  const [invLook, setInvLook] = useState(readInvLook)
  const pickInvLook = (next) => {
    setInvLook(next)
    try { localStorage.setItem('investors-look', next) } catch { /* private mode: keep it for this visit */ }
  }
  const scene = route === 'companies' ? <CompaniesScene look={look} />
    : route === 'investors' ? <InvestorScene look={invLook} />
    : parts.scene
  return (
    <main key={route} className={`page--${route}`} data-tone={route === 'investors' ? tone : undefined} data-inv-look={route === 'investors' ? invLook : undefined} data-look={route === 'companies' ? look : undefined}>
      <PageHero eyebrow={page.eyebrow} title={page.title} sub={page.sub} edge={parts.edge || null} scene={scene} parallax={route !== 'founders'}>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-solid btn-lg">Book a consultation <span aria-hidden="true">→</span></a>
        </div>
      </PageHero>
      {page.intro && (
        <section className={`inv-intro inv-intro--${route}`}>
          <div className="container">
            <h2 data-reveal>{page.intro.title}</h2>
            <p data-reveal style={{ '--d': '0.12s' }}>{page.intro.text}</p>
          </div>
          {route === 'investors' && (
            <svg className="inv-intro-curve" viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 70 C 160 40, 300 38, 440 62 S 700 104, 860 84 S 1120 30, 1270 46 S 1500 92, 1600 64 L1600 120 L0 120 Z" />
            </svg>
          )}
        </section>
      )}
      {parts.achieve(page)}
      {parts.how(page)}
      {parts.expertise}
      {parts.footer}
      {route === 'investors' && <InvestorTone tone={tone} onChange={pickTone} />}
      {route === 'investors' && <InvestorLook look={invLook} onChange={pickInvLook} />}
      {route === 'companies' && <CompaniesLook look={look} onChange={pickLook} />}
    </main>
  )
}
