import { useEffect, useRef, useState } from 'react'

// Investors: "Our Expertise" as a straight staircase of blocks, one area of work on each step.
// The blocks are the same blue as the top of the footer picture and stand on the bottom edge
// of the section, so they run straight into the footer. They rise up out of it one after
// another as you scroll down towards the footer.
const AREAS = [
  'Deal structuring, term sheets, and negotiation',
  'Convertible instruments, SAFEs, venture debt, and equity rounds (from pre-Seed to Seed and Series A/B/C and beyond)',
  "Shareholders' agreements, governance frameworks, and investor rights",
  'Due diligence, risk assessment, and investment readiness reviews',
  'Follow-ons, secondaries, and recapitalisations',
  'Cross-border transactions and multi-jurisdictional coordination',
  'Exits, SPAs, and post-closing matters',
]

export default function ExpertiseSteps() {
  const stageRef = useRef(null)
  const [active, setActive] = useState(-1)

  // --rise goes from 0 to 1 as the staircase scrolls up into view; each step follows a little later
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
        {/* on phones the areas are listed here, numbered to match the steps */}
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
