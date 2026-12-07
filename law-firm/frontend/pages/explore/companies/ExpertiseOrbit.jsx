import { useEffect, useRef, useState } from 'react'

// Companies: "Our Expertise" as a grey planet rising out of the footer. The planet is the same grey as
// the top of the footer photo and sits on the section's bottom edge, so it reads as the footer itself
// rising into the page as you scroll. The nine areas revolve slowly on orbits around it; hovering (or
// tapping) an area draws an orange line to the planet and shows that area's words inside it.
const AREAS = [
  { label: 'Equity and debt financing', text: 'Including pre-Seed, Seed, Series A/B/C and beyond, convertible instruments, SAFEs, and venture debt.' },
  { label: 'Commercial contracts', text: 'MSAs, licensing agreements, and strategic partnership arrangements.' },
  { label: 'Employment documentation', text: 'Contractor agreements, executive contracts, and ESOP design and implementation.' },
  { label: 'Product, platform, data, and privacy documentation' },
  { label: 'Group structuring', text: 'Reorganisations and adjusted set-ups for evolving business needs.' },
  { label: 'Corporate housekeeping and governance' },
  { label: 'International expansion and subsidiary setup' },
  { label: 'IP protection, licensing, and technology agreements' },
  { label: 'M&A, corporate transactions, and due diligence' },
]

const toPolar = (c, pts) => pts.map(([x, y]) => ({ rad: Math.hypot(x - c[0], c[1] - y), ang: Math.atan2(c[1] - y, x - c[0]) }))

// wide screens: the planet's centre sits on the bottom edge; two orbits carry four and five areas
const WIDE = (() => {
  const w = 1200, h = 640, c = [600, 640], R = 232, r = 64
  const nodes = [
    ...[168, 138, 90, 42, 12].map((deg) => ({ rad: 528, ang: (deg * Math.PI) / 180 })),
    ...[154, 115, 65, 26].map((deg) => ({ rad: 352, ang: (deg * Math.PI) / 180 })),
  ]
  // read order: outer orbit left to right, then inner orbit left to right
  return { w, h, c, R, r, nodes, orbits: [352, 528, 700] }
})()
// phones: a smaller planet with the areas stacked above it in rows of two and three
const TALL = (() => {
  const w = 390, h = 740, c = [195, 740], R = 150, r = 44
  const pts = [[52, 518], [338, 518], [122, 388], [268, 388], [52, 252], [195, 236], [338, 252], [122, 100], [268, 100]]
  return { w, h, c, R, r, nodes: toPolar(c, pts), orbits: [232, 380, 520, 660] }
})()

// "Lines" design: the areas form a calm crown above the planet, each tied to it by a dotted line
const WIDE_LINES = (() => {
  const w = 1200, h = 600, c = [600, 600], R = 232, r = 58
  const nodes = [162, 144, 126, 108, 90, 72, 54, 36, 18].map((deg) => ({ rad: 478, ang: (deg * Math.PI) / 180 }))
  return { w, h, c, R, r, nodes, orbits: [] }
})()
const TALL_LINES = { ...TALL, orbits: [] }

const MODES = ['lines', 'orbit']
const MODE_NAMES = { lines: 'Lines', orbit: 'Orbit' }

// a straight line from an area's edge to the planet's edge
function spoke(L, n) {
  const x = L.c[0] + n.rad * Math.cos(n.ang), y = L.c[1] - n.rad * Math.sin(n.ang)
  const ux = Math.cos(n.ang), uy = -Math.sin(n.ang)
  const s = [x - ux * (L.r + 5), y - uy * (L.r + 5)], e = [L.c[0] + ux * (L.R + 6), L.c[1] + uy * (L.R + 6)]
  return { d: `M${s[0].toFixed(1)} ${s[1].toFixed(1)} L${e[0].toFixed(1)} ${e[1].toFixed(1)}`, end: e }
}

const arcPath = (c, rad, w) => {
  // the visible upper half of an orbit, clipped by the drawing's sides
  const a0 = rad > c[0] ? Math.acos(Math.min(1, c[0] / rad)) : 0
  const p = (a) => `${(c[0] + rad * Math.cos(a)).toFixed(1)} ${(c[1] - rad * Math.sin(a)).toFixed(1)}`
  return `M${p(Math.PI - a0)} A${rad} ${rad} 0 0 1 ${p(a0)}`
}

export default function ExpertiseOrbit() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const nodeRefs = useRef([])
  const linkRef = useRef(null)
  const [tall, setTall] = useState(false)
  const [seen, setSeen] = useState(false)
  const [active, setActive] = useState(-1)
  const [mode, setMode] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('xo')
    return MODES.includes(q) ? q : 'lines'
  })
  const activeRef = useRef(-1)
  activeRef.current = active
  const orbit = mode === 'orbit'
  const L = orbit ? (tall ? TALL : WIDE) : (tall ? TALL_LINES : WIDE_LINES)
  const choose = (m) => { if (m !== mode) { setSeen(false); setActive(-1); setMode(m) } }

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 720px)')
    const on = () => setTall(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.25 })
    if (stageRef.current) io.observe(stageRef.current)
    return () => io.disconnect()
  }, [mode])

  // the planet rises with the scroll: below the edge when the drawing enters, fully up once it is in view
  useEffect(() => {
    let frame = 0
    const update = () => {
      const el = stageRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (r.height * 0.95)))
      el.style.setProperty('--rise', String(1 - (1 - p) ** 2))
    }
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [mode])

  // the areas drift back and forth along their orbits, never quite still
  useEffect(() => {
    const reduce = !orbit || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const t0 = performance.now()
    const tick = (now) => {
      const t = (now - t0) / 1000
      L.nodes.forEach((n, i) => {
        const el = nodeRefs.current[i]
        if (!el) return
        const sway = reduce || activeRef.current === i ? 0 : (tall ? 0.035 : 0.05) * Math.sin(t * 0.32 + i * 1.7) * (i % 2 ? 1 : -1)
        const a = n.ang + sway
        const x = L.c[0] + n.rad * Math.cos(a), y = L.c[1] - n.rad * Math.sin(a)
        el.style.left = `${(x / L.w) * 100}%`
        el.style.top = `${(y / L.h) * 100}%`
        if (i === activeRef.current && linkRef.current) {
          const d = Math.hypot(x - L.c[0], L.c[1] - y), ux = (L.c[0] - x) / d, uy = (L.c[1] - y) / d
          const s = [x + ux * (L.r + 6), y + uy * (L.r + 6)], e = [L.c[0] - ux * (L.R + 8), L.c[1] - uy * (L.R + 8)]
          linkRef.current.setAttribute('d', `M${s[0].toFixed(1)} ${s[1].toFixed(1)} L${e[0].toFixed(1)} ${e[1].toFixed(1)}`)
        }
      })
      if (!reduce) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    if (reduce) tick(performance.now())
    return () => cancelAnimationFrame(raf)
  }, [L, tall, orbit])

  const area = AREAS[active]
  const pct = (v, of) => `${(v / of) * 100}%`

  return (
    <section className="section expertise expertise--circles expertise--orbit" id="expertise" ref={sectionRef}>
      <div className="container">
        <div className="expertise-intro" data-reveal>
          <p className="eyebrow">— What we do —</p>
          <h2 className="h-display">Our <span className="grad-text">Expertise</span></h2>
          <p className="lead">Our work is designed to support opportunity, strengthen decisions, and enable sustainable success.</p>
          <div className="ipk-switch" role="group" aria-label="Expertise design">
            {MODES.map((m) => (
              <button key={m} type="button" aria-pressed={m === mode} onClick={() => choose(m)}>{MODE_NAMES[m]}</button>
            ))}
          </div>
        </div>
      </div>

      <div className={`xo xo--${mode}`} key={mode} ref={stageRef} data-seen={seen} data-has-active={active >= 0}
        style={{ aspectRatio: `${L.w} / ${L.h}`, '--rise': 0, '--rh': L.R / L.h, '--rw': L.R / L.w }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') setActive(-1) }}>
        <svg className="xo-art" viewBox={`0 0 ${L.w} ${L.h}`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <defs>
            <radialGradient id="xo-halo" cx="50%" cy="100%" r="50%">
              <stop offset="0.55" stopColor="#4a4a4c" stopOpacity="0.16" />
              <stop offset="1" stopColor="#4a4a4c" stopOpacity="0" />
            </radialGradient>
          </defs>
          {!orbit && L.nodes.map((n, i) => {
            const { d, end } = spoke(L, n)
            return (
              <g key={`l${i}`} className="xo-spoke" data-on={i === active} style={{ '--i': i }}>
                <mask id={`xo-m${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width={L.w} height={L.h}>
                  <path className="xo-spoke-draw" d={d} pathLength="1" />
                </mask>
                <path className="xo-spoke-line" d={d} mask={`url(#xo-m${i})`} />
                <circle className="xo-spoke-end" cx={end[0]} cy={end[1]} r={tall ? 2.5 : 3} />
              </g>
            )
          })}
          {L.orbits.map((rad, k) => (
            <path key={rad} className={`xo-orbit ${k === L.orbits.length - 1 ? 'xo-orbit--faint' : ''}`} d={arcPath(L.c, rad, L.w)} pathLength="1" style={{ '--k': k }} />
          ))}
          {/* small orange satellites travelling along the orbits */}
          {orbit && L.orbits.slice(0, 2).map((rad, k) => (
            <circle key={`s${rad}`} className="xo-sat" r={tall ? 3 : 4} style={{ offsetPath: `path('${arcPath(L.c, rad, L.w)}')`, '--k': k }} />
          ))}
          {orbit && <path className="xo-link" ref={linkRef} d="" />}
          <g className="xo-planet">
            <circle cx={L.c[0]} cy={L.c[1]} r={L.R * 1.9} fill="url(#xo-halo)" />
            {orbit && <circle className="xo-ripple" cx={L.c[0]} cy={L.c[1]} r={L.R} />}
            {orbit && <circle className="xo-ripple xo-ripple--b" cx={L.c[0]} cy={L.c[1]} r={L.R} />}
            <circle className="xo-dome" cx={L.c[0]} cy={L.c[1]} r={L.R} />
          </g>
        </svg>

        <div className="xo-core" style={{ width: pct(L.R * 1.5, L.w), height: pct(L.R * 0.86, L.h), left: pct(L.c[0], L.w) }} aria-live="polite">
          <div className="xo-core-inner" key={active}>
            {area ? (
              <>
                <span className="xo-core-title">{area.label}</span>
                {area.text && <span className="xo-core-text">{area.text}</span>}
              </>
            ) : (
              <>
                <span className="xo-core-eyebrow">Most Partners</span>
                <span className="xo-core-title">Legal support for every part of your business</span>
                <span className="xo-core-hint">{tall ? 'Tap an area' : 'Hover an area'}</span>
              </>
            )}
          </div>
        </div>

        {AREAS.map((a, i) => (
          <button key={a.label} type="button" ref={(el) => { nodeRefs.current[i] = el }} className="xo-node" data-on={i === active}
            style={{ '--i': i, width: pct(L.r * 2, L.w) }}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i) }} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <span className="xo-node-label">{a.label}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
