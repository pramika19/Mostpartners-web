import { useEffect, useRef, useState } from 'react'
import PageHero from '../components/shared/PageHero.jsx'
import IntroBand from '../components/shared/IntroBand.jsx'
import CompaniesRidge from '../components/shared/CompaniesRidge.jsx'
import CompaniesHow from '../components/shared/CompaniesHow.jsx'
import ChoicePill from '../components/shared/ChoicePill.jsx'
import GrowTogether from '../components/shared/GrowTogether.jsx'
import useStoredChoice from '../hooks/useStoredChoice.js'

// Page copy
const PAGE = {
  eyebrow: 'For investors',
  title: ['Legal support that protects', 'value and keeps deals moving.'],
  sub: 'Diligence, deal terms and portfolio support for funds, family offices and angels investing across borders.',
  intro: {
    title: 'As an investor, your focus is on finding opportunities, assessing risk, and generating returns.',
    text: 'From early-stage investments to multi-party rounds, follow-ons, secondaries, and exits, we help you move efficiently, protect your position, and maximise long-term value.',
  },
  achieveIntro: 'Structure, negotiate, and close investments with clarity and speed.',
  achieve: [
    { text: 'Structure deals clearly, efficiently, and with future scalability in mind' },
    { text: 'Negotiate balanced, investor-aligned terms that protect your position' },
    { text: 'Conduct and respond to due diligence with precision and speed' },
    { text: 'Protect downside risk and secure governance and economic rights' },
    { text: 'Close investments smoothly across borders and time zones' },
    { text: 'Manage follow-ons, SAFEs, convertibles, and equity rounds' },
    { text: 'Support secondaries and exit transactions' },
  ],
  how: [
    { title: 'Deal-savvy legal support', text: 'Grounded in years of VC, M&A, and cross-border transaction experience.' },
    { title: 'Clear, decisive guidance', text: 'Designed to keep deals moving and protect your position.' },
    { title: 'Cross-border capability', text: 'Across Poland, the UK, the US, and other key markets.' },
    { title: 'Reliable long-term partnership', text: 'Across your portfolio and investment cycle.' },
    { title: 'Alignment', text: 'With your investment strategy and risk profile.' },
  ],
}

const IMG = `${import.meta.env.BASE_URL}images/`

// Hero overlays per look and colour, on the CSS colours in investors.css (Full and Arc share the roof)
const ROOF = [{ blue: 'investors-roof-overlay', slate: 'investors-roof-slate' }, 1295, 1215]
const OVERLAYS = {
  full: ROOF,
  arc: ROOF,
  steps: [{ blue: 'investors-steps-blue', slate: 'investors-steps-slate' }, 2048, 1144],
  pillars: [{ blue: 'investors-pillars-blue', slate: 'investors-pillars-slate' }, 2048, 1024],
}
// Rich Gradient only: grayscale copy, not loaded in Original
const RICH = { pillars: ['investors-pillars-rich', 1774, 887] }

function InvestorScene({ look, palette }) {
  const [files, w, h] = OVERLAYS[look]
  const photo = (className) => (
    <img key={`${look}-${palette}`} className={className} src={`${IMG}${files[palette]}.webp`} width={w} height={h} loading="eager" fetchPriority="high" decoding="async" alt="" />
  )
  const rich = RICH[look]
  return (
    <div className={`page-scene investors-scene investors-scene--${look}`} aria-hidden="true">
      {look === 'arc' ? <div className="inv-arc">{photo('inv-arc-photo')}</div> : photo('page-photo')}
      {rich && (
        <img key={`rich-${look}`} className="page-photo page-photo--rich" src={`${IMG}${rich[0]}.webp`} width={rich[1]} height={rich[2]} loading="lazy" decoding="async" alt="" />
      )}
    </div>
  )
}

// Hero design switches (bottom-left)
const LOOKS = ['full', 'arc', 'steps', 'pillars'].map((id) => ({ id, label: id[0].toUpperCase() + id.slice(1), swatchClass: `inv-look-swatch inv-look-swatch--${id}` }))
const PALETTES = [
  { id: 'blue', label: 'Blue', swatch: 'var(--inv-hero-blue, #1C4587)' },
  { id: 'slate', label: 'Slate', swatch: 'var(--inv-slate-bg, #98AABD)' },
]

// Outcomes: two rows of text and picture
const IMAGES = ['investors-achieve-stairs', 'investors-achieve-roof']
const SPLIT = 4 // outcomes in the first row

function Picture({ name, index }) {
  return (
    <div className={`iach-img iach-img--${index}`}>
      <img src={`${IMG}${name}.webp`} alt="" loading="lazy" decoding="async" />
    </div>
  )
}

function InvestorsAchieve({ intro, items }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.2 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const first = items.slice(0, SPLIT)
  const rest = items.slice(SPLIT)
  const list = (part, offset) => (
    <ul className="iach-list">
      {part.map((it, i) => (
        <li key={it.text} style={{ '--i': i + offset }}>{it.text}</li>
      ))}
    </ul>
  )

  return (
    <section className="section iach" ref={ref} data-seen={seen}>
      <div className="container">
        <div className="iach-row">
          <div className="iach-text">
            <h2 className="iach-title" data-reveal>What We Help You Achieve</h2>
            <p className="iach-lead" data-reveal style={{ '--d': '0.1s' }}>{intro}</p>
            {list(first, 0)}
          </div>
          <Picture name={IMAGES[0]} index={1} />
        </div>
        {rest.length > 0 && (
          <div className="iach-row iach-row--flip">
            <Picture name={IMAGES[1]} index={2} />
            <div className="iach-text">{list(rest, first.length)}</div>
          </div>
        )}
      </div>
    </section>
  )
}

// Expertise: a staircase of blocks rising into the footer as you scroll
const AREAS = [
  'Deal structuring, term sheets, and negotiation',
  'Convertible instruments, SAFEs, venture debt, and equity rounds (from pre-Seed to Seed and Series A/B/C and beyond)',
  "Shareholders' agreements, governance frameworks, and investor rights",
  'Due diligence, risk assessment, and investment readiness reviews',
  'Follow-ons, secondaries, and recapitalisations',
  'Cross-border transactions and multi-jurisdictional coordination',
  'Exits, SPAs, and post-closing matters',
]

function ExpertiseSteps() {
  const stageRef = useRef(null)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const el = stageRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (r.height + window.innerHeight * 0.3)))
      el.style.setProperty('--rise', p.toFixed(3))
    }
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [])

  return (
    <section className="section ixs" id="expertise" data-has-active={active >= 0}>
      <div className="container">
        <div className="ixs-head" data-reveal>
          <h2 className="ixs-title">Our Expertise</h2>
          <p className="ixs-lead">We are here to guide, structure, and enable what comes next, with advice grounded in experience across jurisdictions, markets, and stages of growth.</p>
        </div>
        {/* phone list */}
        <ol className="ixs-list">
          {AREAS.map((a, i) => (
            <li key={i} data-on={i === active}>
              <button type="button" onClick={() => setActive(i === active ? -1 : i)}><span>{String(i + 1).padStart(2, '0')}</span>{a}</button>
            </li>
          ))}
        </ol>
      </div>

      <div className="ixs-stage" ref={stageRef} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setActive(-1) }}>
        {AREAS.map((a, i) => (
          <div key={i} className="ixs-step" data-on={i === active} style={{ '--i': i }}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i) }}>
            <p className="ixs-label"><span>{String(i + 1).padStart(2, '0')}</span>{a}</p>
            <span className="ixs-num" aria-hidden="true">{i + 1}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Investors() {
  const [look, setLook] = useStoredChoice('investors-look', ['full', 'arc', 'steps', 'pillars'], 'full')
  const [palette, setPalette] = useStoredChoice('investors-palette', ['blue', 'slate'], 'blue')
  return (
    <main className="page--investors" data-inv-look={look} data-inv-palette={palette}>
      <PageHero eyebrow={PAGE.eyebrow} title={PAGE.title} sub={PAGE.sub} edge={<CompaniesRidge />} scene={<InvestorScene look={look} palette={palette} />} parallax />
      <IntroBand page="investors" title={PAGE.intro.title} text={PAGE.intro.text}>
        <svg className="inv-intro-curve" viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 70 C 160 40, 300 38, 440 62 S 700 104, 860 84 S 1120 30, 1270 46 S 1500 92, 1600 64 L1600 120 L0 120 Z" />
        </svg>
      </IntroBand>
      <InvestorsAchieve intro={PAGE.achieveIntro} items={PAGE.achieve} />
      <CompaniesHow steps={PAGE.how} eyebrow={null} title="How We Work with Investors" image="how-investors-slope" className="chow--investors" />
      <ExpertiseSteps />
      <GrowTogether image={`footer-investors-${palette}`} variant="twilight" />
      <ChoicePill className="inv-look" label="Hero" aria="Hero architecture" options={LOOKS} value={look} onChange={setLook} />
      <ChoicePill className="inv-palette" label="Colour" aria="Hero colours" options={PALETTES} value={palette} onChange={setPalette} />
    </main>
  )
}
