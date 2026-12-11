import { useEffect, useRef, useState } from 'react'
import PageHero from '../components/shared/PageHero.jsx'
import IntroBand from '../components/shared/IntroBand.jsx'
import CompaniesRidge from '../components/shared/CompaniesRidge.jsx'
import Timeline from '../components/shared/Timeline.jsx'
import GrowTogether from '../components/shared/GrowTogether.jsx'

// Page copy
const PAGE = {
  eyebrow: 'For founders',
  title: ['Legal support that', 'grows with your business.'],
  sub: 'From the first line of your shareholder agreement to your Series A and beyond, we stay beside you at every stage of the climb.',
  intro: {
    title: 'As a founder, your focus is on building your product, raising capital, and growing your team.',
    text: 'From incorporation and founder agreements to funding rounds, hiring, and your first steps abroad, we help you lay the right legal foundations so you can move fast without costly mistakes.',
  },
  achieveIntro: 'The legal groundwork that lets you focus on building, raising and hiring.',
  achieve: [
    { title: 'Launch on solid ground', text: 'The right structure, cap table and founder agreements from day one.' },
    { title: 'Raise with confidence', text: 'Term sheets, SAFEs and priced rounds negotiated on fair terms.' },
    { title: 'Protect what you build', text: 'IP ownership, trademarks and confidentiality locked in early.' },
    { title: 'Hire and keep talent', text: 'Employment contracts and option plans that motivate your team.' },
    { title: 'Avoid costly mistakes', text: 'Clear advice before small issues become expensive ones.' },
    { title: 'Scale across borders', text: 'Entity setup and compliance as you expand to new markets.' },
  ],
  how: [
    { title: 'Discovery call', text: 'We learn your business, your goals and what keeps you up at night.' },
    { title: 'Legal roadmap', text: 'A clear plan of what you need now, next, and at your next round.' },
    { title: 'Fixed-scope packages', text: 'Predictable pricing for the milestones that matter most.' },
    { title: 'On-call partner', text: 'Direct access to a partner when decisions can’t wait.' },
    { title: 'Growing together', text: 'As you scale, our support scales with you, from seed to exit.' },
  ],
}

// Hero: steps overlay on --fo-hero-bg (founders.css)
function FounderScene() {
  return (
    <div className="page-scene founder-scene" aria-hidden="true">
      <img className="page-photo" src={`${import.meta.env.BASE_URL}images/founders-steps-overlay.webp`}
        width="2048" height="1144" loading="eager" fetchPriority="high" decoding="async" alt="" />
    </div>
  )
}

// Outcomes: horizontal timeline that fills as you scroll
function AchieveTimeline({ intro, items }) {
  const ref = useRef(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      setP(Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (vh * 0.75))))
    }
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="section achieve achieve--timeline">
      <div className="container">
        <div className="section-head achieve-head">
          <p className="eyebrow" data-reveal>— Outcomes —</p>
          <h2 className="h-display" data-reveal style={{ '--d': '0.1s' }}>
            What we help you <span className="grad-text">achieve</span>
          </h2>
          <p className="lead" data-reveal style={{ '--d': '0.2s' }}>{intro}</p>
        </div>
        <div className="htl" ref={ref} style={{ '--p': p }}>
          <div className="htl-track" aria-hidden="true"><span className="htl-fill" /><span className="htl-head" /></div>
          <ol className="htl-items">
            {items.map((it, i) => (
              <li key={it.title} className={`htl-item ${i % 2 ? 'is-below' : 'is-above'} ${p >= (i + 0.5) / items.length ? 'is-on' : ''}`}>
                <span className="htl-dot" aria-hidden="true" />
                <div className="htl-card">
                  <span className="htl-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

// How we work
function HowWeWork({ steps }) {
  return (
    <section className="section how">
      <div className="container who-grid">
        <div className="who-intro">
          <p className="eyebrow" data-reveal>— Our process —</p>
          <h2 className="h-display" data-reveal style={{ '--d': '0.1s' }}>
            How we work with <span className="grad-text">founders</span>
          </h2>
          <p className="lead" data-reveal style={{ '--d': '0.2s' }}>
            A clear, partner-led process, so you always know what happens next and why.
          </p>
        </div>
        <Timeline items={steps} />
      </div>
    </section>
  )
}

// Expertise: Venn diagram of Build, Protect and Grow
const CIRCLES = [
  { id: 'build', name: 'Build', cx: 215, cy: 230, lx: 215, ly: 38, anchor: 'middle' },
  { id: 'protect', name: 'Protect', cx: 385, cy: 230, lx: 385, ly: 38, anchor: 'middle' },
  { id: 'grow', name: 'Grow', cx: 300, cy: 375, lx: 300, ly: 582, anchor: 'middle' },
]
const R = 170

const AREAS = [
  { name: 'Idea', in: ['build'], x: 140, y: 200, text: 'Testing the concept, early structuring and the first legal steps' },
  { name: 'Company', in: ['build', 'protect'], x: 300, y: 158, text: "Company formation, founders' agreements, cap table planning" },
  { name: 'Contracts', in: ['protect'], x: 460, y: 200, text: 'Commercial agreements, terms and conditions, partnerships' },
  { name: 'Team', in: ['build', 'grow'], x: 200, y: 336, text: 'Hiring, employment contracts, ESOP and incentive plans' },
  { name: 'Exit', in: ['build', 'protect', 'grow'], x: 300, y: 276, text: 'M&A, secondary sales and getting ready for an exit' },
  { name: 'IP', in: ['protect', 'grow'], x: 400, y: 336, text: 'Trademarks, IP assignment and protecting your technology' },
  { name: 'Funding', in: ['grow'], x: 240, y: 460, text: 'Funding rounds, VC term sheets and investor documents' },
  { name: 'Expansion', in: ['grow'], x: 360, y: 460, text: 'Entering new markets and cross-border structuring' },
]

const where = (a) => a.in.map((id) => CIRCLES.find((c) => c.id === id).name).join(' + ')

function ExpertiseVenn() {
  const [active, setActive] = useState(1)
  const [list, setList] = useState(false)
  const area = AREAS[active]
  const step = (d) => setActive((i) => (i + d + AREAS.length) % AREAS.length)

  return (
    <section className="section expertise expertise--venn" id="expertise">
      <div className="container venn-wrap">
        <div className="venn-intro" data-reveal>
          <p className="eyebrow">— What we do —</p>
          <h2 className="h-display">Our <span className="grad-text">Expertise</span></h2>
          <p className="lead">
            Whether you are forming your first company, hiring talent, protecting IP, raising capital,
            acquiring a business, or building partnerships, we help build the legal foundations that
            support your strategy.
          </p>
        </div>

        <div className="venn-side">
          <div className="venn-detail" data-hidden={list} aria-live="polite">
            <p className="venn-count">{String(active + 1).padStart(2, '0')} / {String(AREAS.length).padStart(2, '0')}</p>
            <h3 key={area.name}>{area.name}</h3>
            <p className="venn-where">{where(area)}</p>
            <p className="venn-text">{area.text}</p>
          </div>
          <div className="venn-controls">
            {!list && (
              <>
                <button type="button" className="venn-arrow" onClick={() => step(-1)} aria-label="Previous area">←</button>
                <button type="button" className="venn-arrow" onClick={() => step(1)} aria-label="Next area">→</button>
              </>
            )}
            <button type="button" className="venn-toggle" onClick={() => setList((v) => !v)}>
              {list ? 'Show as diagram' : 'Show as a list'}
            </button>
          </div>
        </div>

        <div className="venn-stage" data-reveal>
          {list ? (
            <ul className="venn-list">
              {AREAS.map((a) => (
                <li key={a.name}>
                  <span className="venn-list-name">{a.name}</span>
                  <span className="venn-where">{where(a)}</span>
                  <span className="venn-list-text">{a.text}</span>
                </li>
              ))}
            </ul>
          ) : (
            <svg className="venn" viewBox="0 0 600 590" role="group" aria-label="Areas of expertise">
              {CIRCLES.map((c) => (
                <circle key={c.id} className={`venn-circle venn-circle--${c.id}`} data-on={area.in.includes(c.id)}
                  cx={c.cx} cy={c.cy} r={R} pathLength="1" />
              ))}
              {CIRCLES.map((c) => (
                <text key={c.id} className="venn-name" data-on={area.in.includes(c.id)} x={c.lx} y={c.ly} textAnchor={c.anchor}>{c.name}</text>
              ))}
              {AREAS.map((a, i) => (
                <g key={a.name} className="venn-dot" data-on={i === active} tabIndex={0} role="button"
                  aria-label={a.name} onClick={() => setActive(i)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(i) } }}>
                  <circle className="venn-hit" cx={a.x} cy={a.y} r="26" />
                  <circle className="venn-ring" cx={a.x} cy={a.y} r="11" />
                  <circle className="venn-core" cx={a.x} cy={a.y} r="5" />
                  <text x={a.x} y={a.y + 30} textAnchor="middle">{a.name}</text>
                </g>
              ))}
            </svg>
          )}
          <p className="venn-caption">Areas of expertise</p>
        </div>
      </div>
    </section>
  )
}

export default function Founders() {
  return (
    <main className="page--founders">
      <PageHero eyebrow={PAGE.eyebrow} title={PAGE.title} sub={PAGE.sub} edge={<CompaniesRidge hiker />} scene={<FounderScene />} parallax={false} />
      <IntroBand page="founders" title={PAGE.intro.title} text={PAGE.intro.text} />
      <AchieveTimeline intro={PAGE.achieveIntro} items={PAGE.achieve} />
      <HowWeWork steps={PAGE.how} />
      <ExpertiseVenn />
      <GrowTogether image="footer-founders" variant="sunset" />
    </main>
  )
}
