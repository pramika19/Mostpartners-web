import { useEffect, useId, useRef, useState } from 'react'
import PageHero from '../components/shared/PageHero.jsx'
import IntroBand from '../components/shared/IntroBand.jsx'
import CompaniesRidge from '../components/shared/CompaniesRidge.jsx'
import CompaniesHow from '../components/shared/CompaniesHow.jsx'
import ChoicePill from '../components/shared/ChoicePill.jsx'
import GrowTogether from '../components/shared/GrowTogether.jsx'
import useParallax from '../hooks/useParallax.js'
import useStoredChoice from '../hooks/useStoredChoice.js'

// Page copy
const PAGE = {
  eyebrow: 'For companies',
  title: ['Legal foundations that', 'support your growth.'],
  sub: 'Structure, contracts and compliance built for organisations scaling across teams, products and markets.',
  intro: {
    title: 'As a company, your focus is on building, scaling, and staying ahead in your market.',
    text: 'From commercial contracts and employment to group structuring, financing, and international expansion, we help you build strong legal foundations, reduce risk, and keep your business moving forward.',
  },
  achieveIntro: 'Strong legal foundations that keep your organisation moving forward.',
  achieve: [
    { title: 'Structure for scale', text: 'Group structures and governance designed for the company you are becoming.' },
    { title: 'Contracts that work', text: 'Commercial terms that protect you without slowing down sales.' },
    { title: 'Compliant operations', text: 'GDPR, employment and regulatory compliance handled with care.' },
    { title: 'Protected IP', text: 'Your brand, software and know-how secured in every market.' },
    { title: 'Motivated teams', text: 'Incentive and equity programmes that attract and retain talent.' },
    { title: 'New markets', text: 'Cross-border expansion across Europe, the US and the UK.' },
  ],
  how: [
    { title: 'Clear, scalable legal frameworks', text: 'That support operations, investment readiness, and organisational growth.' },
    { title: 'Commercial and product-minded guidance', text: 'Aligned with your business model.' },
    { title: 'Cross-border capability', text: 'Across Poland, the UK, the US, and other key markets.' },
    { title: 'Collaboration with internal teams', text: 'Leadership, finance, HR, and in-house legal.' },
    { title: 'Consistent, ongoing support', text: 'As your organisation grows.' },
  ],
}

// Hero overlays per look, on the CSS colours in companies.css
const IMG = `${import.meta.env.BASE_URL}images/`
const OVERLAYS = {
  tan: ['companies-beam-latte', 1600, 812],
  grey: ['companies-grey-overlay-clean', 1835, 857],
  waves: ['companies-waves-overlay', 2048, 1144],
  'tan-waves': ['companies-waves-latte', 2048, 1144],
}
// Rich Gradient only: grayscale copies, not loaded in Original
const RICH = {
  tan: ['companies-beam-rich', 1600, 812],
  grey: ['companies-grey-rich', 1835, 857],
}

function CompaniesScene({ look }) {
  const [src, w, h] = OVERLAYS[look]
  const rich = RICH[look]
  return (
    <div className="page-scene companies-scene" aria-hidden="true">
      <img key={look} className="page-photo" src={`${IMG}${src}.webp`} width={w} height={h} loading="eager" fetchPriority="high" decoding="async" alt="" />
      {rich && (
        <img key={`rich-${look}`} className="page-photo page-photo--rich" src={`${IMG}${rich[0]}.webp`} width={rich[1]} height={rich[2]} loading="lazy" decoding="async" alt="" />
      )}
    </div>
  )
}

// Hero design switches (bottom-left)
const LOOKS = [
  { id: 'tan', label: 'Tan', swatch: 'var(--co-hero-tan)' },
  { id: 'grey', label: 'Grey', swatch: 'var(--co-hero-grey)' },
  { id: 'waves', label: 'Grey waves', swatch: 'var(--co-hero-waves)' },
  { id: 'tan-waves', label: 'Tan waves', swatch: 'var(--co-hero-tan)' },
]
const MOUNTAINS = [
  { id: 'grey', label: 'Dark grey', swatch: 'var(--co-mtn-grey)' },
  { id: 'espresso', label: 'Espresso', swatch: 'var(--co-espresso)' },
]

// Outcomes backdrop: topographic contours over faint ridges
const rand = (n) => {
  const s = Math.sin(n * 12.9898) * 43758.5453
  return s - Math.floor(s)
}

function contour(cx, cy, r, seed, squash = 0.62) {
  const pts = []
  const steps = 90
  for (let k = 0; k <= steps; k++) {
    const t = (k / steps) * Math.PI * 2
    const wobble = 1 + 0.16 * Math.sin(3 * t + seed) + 0.09 * Math.sin(5 * t + seed * 1.7) + 0.05 * Math.sin(9 * t + seed * 2.3)
    pts.push([cx + Math.cos(t) * r * wobble, cy + Math.sin(t) * r * wobble * squash])
  }
  return 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L') + ' Z'
}

function ridge(seed, base, amp, w = 1440, h = 900) {
  let d = `M0 ${h}`
  for (let x = 0; x <= w; x += 8) {
    const y = base - amp * (0.55 * Math.sin(x * 0.0035 + seed) + 0.3 * Math.sin(x * 0.009 + seed * 2.1) + 0.15 * Math.sin(x * 0.023 + seed * 3.7)) + 4 * (rand(x + seed * 100) - 0.5)
    d += ` L${x} ${y.toFixed(1)}`
  }
  return d + ` L${w} ${h} Z`
}

const RIDGES = [ridge(6 * 1.3, 700, 120), ridge(6 * 2.7, 790, 80)]
const TOPO = Array.from({ length: 12 }, (_, n) => contour(760, 360, 26 + n * 34 + n * n * 1.6, 0.7 + n * 0.18))

function ArchBackdrop() {
  const ref = useRef(null)
  useParallax(ref, 0.08)
  return (
    <div className="backdrop backdrop--towers" aria-hidden="true">
      <div className="backdrop-inner" ref={ref}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="ridgeFade-towers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a3448" stopOpacity="0.45" />
              <stop offset="1" stopColor="#121826" stopOpacity="0" />
            </linearGradient>
          </defs>
          {RIDGES.map((d) => <path key={d} d={d} fill="url(#ridgeFade-towers)" />)}
          <g className="topo">
            {TOPO.map((d, n) => <path key={n} d={d} className={n % 5 === 4 ? 'topo-index' : undefined} />)}
          </g>
        </svg>
      </div>
    </div>
  )
}

// Outcomes: a line draws through two rows of cards as you scroll
function Achieve({ intro, items }) {
  const ref = useRef(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      setP(Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.8))))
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

  const half = Math.ceil(items.length / 2)
  const rows = [items.slice(0, half), items.slice(half)]
  const a = Math.min(1, p * 2)
  const b = Math.max(0, p * 2 - 1)

  return (
    <section className="section achieve">
      <ArchBackdrop />
      <div className="container">
        <div className="section-head achieve-head">
          <p className="eyebrow" data-reveal>— Outcomes —</p>
          <h2 className="h-display" data-reveal style={{ '--d': '0.1s' }}>
            What we help you <span className="grad-text">achieve</span>
          </h2>
          <p className="lead" data-reveal style={{ '--d': '0.2s' }}>{intro}</p>
        </div>
        <div className="atl" ref={ref} style={{ '--a': a, '--b': b }}>
          {rows.map((row, r) => (
            <ul key={r} className={`atl-row atl-row--${r ? 'below' : 'above'}`}>
              {row.map((it, i) => (
                <li key={it.title} className={`achieve-card ${(r ? b : a) >= (i + 0.5) / row.length ? 'is-on' : ''}`}>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </li>
              ))}
            </ul>
          ))}
          <div className="atl-track" aria-hidden="true"><span className="atl-pass atl-pass--a" /><span className="atl-pass atl-pass--b" /></div>
        </div>
      </div>
    </section>
  )
}

const num = (i) => String(i + 1).padStart(2, '0')

// Expertise, Block design: scattered tiles lock into one block as you scroll
// start offset of each tile: [x, y] in tile widths, turn in degrees
const SCATTER = [
  [-0.9, -0.7, -7], [0.1, -1.1, 4], [1.0, -0.6, 8],
  [-1.2, 0.1, 5], [0, 0, 0], [1.3, -0.1, -6],
  [-0.8, 0.9, 6], [0.2, 1.2, -5], [1.1, 0.8, 7],
]

function ExpertiseBlock({ areas }) {
  const stageRef = useRef(null)
  const [active, setActive] = useState(-1)
  const [tall, setTall] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 720px)')
    const on = () => setTall(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    const update = () => {
      const el = stageRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const start = window.innerHeight * 1.0, end = window.innerHeight * 0.12
      const p = reduce ? 1 : Math.min(1, Math.max(0, (start - r.top) / (start - end)))
      el.style.setProperty('--gather', (1 - (1 - p) ** 2).toFixed(4))
      el.dataset.locked = String(p >= 0.999)
    }
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [])

  const area = areas[active]
  const ar = Math.floor(active / 3), ac = active % 3

  return (
    <div className="xb" ref={stageRef} data-has-active={active >= 0} style={{ '--gather': 0 }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setActive(-1) }}>
      <div className="xb-panel" aria-live="polite">
        <div className="xb-panel-inner" key={active}>
          {area ? (
            <>
              <span className="xb-panel-eyebrow">Area {num(active)}</span>
              <span className="xb-panel-title">{area.label}</span>
              {area.text && <span className="xb-panel-text">{area.text}</span>}
            </>
          ) : (
            <>
              <span className="xb-panel-eyebrow">Most Partners</span>
              <span className="xb-panel-title">Nine areas, one structure. Each one holds the others in place.</span>
              <span className="xb-panel-hint">{tall ? 'Tap an area' : 'Hover an area'}</span>
            </>
          )}
        </div>
      </div>

      <div className="xb-block">
        {areas.map((a, i) => {
          const r = Math.floor(i / 3), c = i % 3
          const [sx, sy, sr] = SCATTER[i]
          // edge neighbours lean in towards the active tile
          const near = active >= 0 && Math.abs(r - ar) + Math.abs(c - ac) === 1
          return (
            <button key={a.label} type="button" className="xb-tile" data-on={i === active} data-near={near}
              style={{ '--sx': sx, '--sy': sy, '--sr': `${sr}deg`, '--nx': near ? ac - c : 0, '--ny': near ? ar - r : 0, '--i': i }}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i) }} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
              <span className="xb-tile-num">{num(i)}</span>
              <span className="xb-tile-label">{a.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

// Expertise, Network design: a lattice of points that draws in and breathes
// point positions (drawing units) and label side per point (r / l)
const WIDE = { w: 640, h: 520, side: 'rrlrrlrrl', pts: [[86, 92], [318, 46], [552, 104], [150, 262], [364, 214], [574, 300], [70, 438], [290, 392], [556, 492]] }
const TALL = { w: 360, h: 520, side: 'rrlrrlrrl', pts: [[56, 52], [196, 34], [310, 98], [90, 214], [232, 196], [318, 284], [48, 380], [186, 352], [292, 470]] }

const EDGES = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [2, 4], [2, 5], [3, 4], [4, 5], [3, 6], [3, 7], [4, 7], [5, 7], [5, 8], [6, 7], [7, 8]]
const NEIGHBOURS = EDGES.reduce((m, [a, b]) => { m[a].push(b); m[b].push(a); return m }, Array.from({ length: 9 }, () => []))

function ExpertiseWeb({ areas }) {
  const stageRef = useRef(null)
  const nodeRefs = useRef([])
  const edgeRefs = useRef([])
  const [tall, setTall] = useState(false)
  const [seen, setSeen] = useState(false)
  const [active, setActive] = useState(-1)
  const L = tall ? TALL : WIDE

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 720px)')
    const on = () => setTall(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.3 })
    if (stageRef.current) io.observe(stageRef.current)
    return () => io.disconnect()
  }, [])

  // breathing motion, only while on screen
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const stage = stageRef.current
    if (!stage) return undefined
    let raf = 0, visible = false
    const t0 = performance.now()
    const place = (t) => {
      const scale = stage.clientWidth / L.w
      const pos = L.pts.map(([x, y], i) => {
        const dx = reduce ? 0 : 5 * Math.sin(t * 0.42 + i * 1.9)
        const dy = reduce ? 0 : 4 * Math.cos(t * 0.36 + i * 1.3)
        const el = nodeRefs.current[i]
        if (el) el.style.transform = `translate(${(dx * scale).toFixed(2)}px, ${(dy * scale).toFixed(2)}px)`
        return [x + dx, y + dy]
      })
      EDGES.forEach(([a, b], k) => {
        const el = edgeRefs.current[k]
        if (el) el.setAttribute('d', `M${pos[a][0].toFixed(1)} ${pos[a][1].toFixed(1)} L${pos[b][0].toFixed(1)} ${pos[b][1].toFixed(1)}`)
      })
    }
    const tick = (now) => { place((now - t0) / 1000); if (visible) raf = requestAnimationFrame(tick) }
    place(0)
    if (reduce) return undefined
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(tick)
    })
    io.observe(stage)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [L])

  const area = areas[active]
  const near = active >= 0 ? NEIGHBOURS[active] : []

  return (
    <div className="xb xw" data-has-active={active >= 0}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setActive(-1) }}>
      <div className="xb-panel" aria-live="polite">
        <div className="xb-panel-inner" key={active}>
          {area ? (
            <>
              <span className="xb-panel-eyebrow">Area {num(active)}</span>
              <span className="xb-panel-title">{area.label}</span>
              {area.text && <span className="xb-panel-text">{area.text}</span>}
              <span className="xw-ties">Works with {near.map(num).join(' · ')}</span>
            </>
          ) : (
            <>
              <span className="xb-panel-eyebrow">Most Partners</span>
              <span className="xb-panel-title">Nine areas, one network. Every point is tied to the ones around it.</span>
              <span className="xb-panel-hint">{tall ? 'Tap an area' : 'Hover an area'}</span>
            </>
          )}
        </div>
      </div>

      <div className="xw-stage" ref={stageRef} data-seen={seen} style={{ aspectRatio: `${L.w} / ${L.h}` }}>
        <svg className="xw-art" viewBox={`0 0 ${L.w} ${L.h}`} aria-hidden="true">
          {EDGES.map(([a, b], k) => {
            const lit = active >= 0 && (a === active || b === active)
            return (
              <path key={`${a}-${b}`} ref={(el) => { edgeRefs.current[k] = el }} className="xw-edge" data-lit={lit}
                pathLength="1" style={{ '--k': k }} d="" />
            )
          })}
        </svg>
        {areas.map((a, i) => {
          const [x, y] = L.pts[i]
          const side = L.side[i] === 'l' ? 'left' : 'right'
          return (
            <button key={a.label} type="button" className={`xw-node xw-node--${side}`} ref={(el) => { nodeRefs.current[i] = el }}
              data-on={i === active} data-near={near.includes(i)}
              style={{ left: `${(x / L.w) * 100}%`, top: `${(y / L.h) * 100}%`, '--i': i }}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i) }} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
              <span className="xw-dot" aria-hidden="true" />
              <span className="xw-text">
                <span className="xw-num">{num(i)}</span>
                <span className="xw-label">{a.label}</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

// Expertise, Dome design: nested layers with the areas around the rim; the highlight walks by itself
const DW = 1180, DH = 600, DBASE = 560, LIFT = 40, PEAK = 270
const COL = DW / 9
// rim height at x (inner layers pass lift DBASE - DH to taper to the bottom edge)
const rim = (x, scale = 1, c = DW / 2, r = DW * 0.62, lift = LIFT) => {
  const t = Math.min(1, Math.abs(x - c) / r)
  return DBASE - lift - PEAK * scale * (0.5 + 0.5 * Math.cos(Math.PI * t))
}
const shape = (scale, c, r, lift) => {
  let d = `M0 ${DH} L0 ${rim(0, scale, c, r, lift).toFixed(1)}`
  for (let x = 10; x <= DW; x += 10) d += ` L${x} ${rim(x, scale, c, r, lift).toFixed(1)}`
  return `${d} L${DW} ${DH} Z`
}
const edge = () => {
  let d = `M0 ${rim(0).toFixed(1)}`
  for (let x = 10; x <= DW; x += 10) d += ` L${x} ${rim(x).toFixed(1)}`
  return d
}
const OUTER = shape(1), MID = shape(0.86, DW / 2, DW * 0.5, DBASE - DH), CORE = shape(0.6, DW / 2, DW * 0.36, DBASE - DH), EDGE = edge()
const PTS = Array.from({ length: 9 }, (_, i) => { const x = (i + 0.5) * COL; return [x, rim(x)] })
const BOX_TOP = 40

function ExpertiseDome({ areas }) {
  const stageRef = useRef(null)
  const id = useId().replace(/:/g, '')
  const [tall, setTall] = useState(false)
  const [seen, setSeen] = useState(false)
  const [active, setActive] = useState(4)
  const [held, setHeld] = useState(false)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)')
    const on = () => setTall(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.25 })
    if (stageRef.current) io.observe(stageRef.current)
    return () => io.disconnect()
  }, [tall])

  // auto-advance until an area is picked, only while on screen
  useEffect(() => {
    if (!seen || held || reduce) return undefined
    let visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    if (stageRef.current) io.observe(stageRef.current)
    const loop = setInterval(() => { if (visible) setActive((a) => (a + 1) % 9) }, 3600)
    return () => { io.disconnect(); clearInterval(loop) }
  }, [seen, held, reduce])

  const pick = (i) => { setHeld(true); setActive(i) }
  const pointer = (i) => ({
    onPointerEnter: (e) => { if (e.pointerType === 'mouse') pick(i) },
    onFocus: () => pick(i),
    onClick: () => pick(i),
  })
  const area = areas[active]
  const pct = (v, of) => `${(v / of) * 100}%`

  const art = (vb) => (
    <svg className="xd-art" viewBox={vb} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`xd-mid-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1={DBASE - PEAK} x2="0" y2={DH}>
          <stop offset="0.35" style={{ stopColor: 'var(--xd-mid)' }} />
          <stop offset="1" style={{ stopColor: 'var(--xd-fill)' }} />
        </linearGradient>
        <linearGradient id={`xd-core-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1={DBASE - PEAK} x2="0" y2={DH}>
          <stop offset="0.45" style={{ stopColor: 'var(--xd-core)' }} />
          <stop offset="1" style={{ stopColor: 'var(--xd-fill)' }} />
        </linearGradient>
      </defs>
      <g className="xd-fill">
        <path className="xd-outer" d={OUTER} />
        <path className="xd-mid" d={MID} fill={`url(#xd-mid-${id})`} />
        <path className="xd-core" d={CORE} fill={`url(#xd-core-${id})`} />
      </g>
      <path className="xd-edge" d={EDGE} pathLength="1" />
    </svg>
  )

  if (tall) {
    return (
      <div className="xd xd--tall" ref={stageRef} data-seen={seen}>
        <div className="xd-stage" style={{ aspectRatio: `${DW} / ${DH * 0.62}` }}>
          {art(`0 ${DH * 0.38} ${DW} ${DH * 0.62}`)}
          {PTS.map(([x, y], i) => (
            <span key={i} className="xd-pt" data-on={i === active} style={{ left: pct(x, DW), top: pct(y - DH * 0.38, DH * 0.62), '--i': i }} aria-hidden="true" />
          ))}
        </div>
        <ol className="xd-list">
          {areas.map((a, i) => (
            <li key={a.label}>
              <button type="button" className="xd-row" data-on={i === active} {...pointer(i)}>
                <span className="xd-num">{num(i)}</span>
                <span className="xd-row-text">
                  <span className="xd-label">{a.label}</span>
                  {i === active && a.text && <span className="xd-more">{a.text}</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  return (
    <div className="xd" onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHeld(false) }}>
      <div className="xd-stage" ref={stageRef} data-seen={seen} style={{ aspectRatio: `${DW} / ${DH}` }}>
        {Array.from({ length: 8 }, (_, k) => {
          const x = (k + 1) * COL
          return <span key={k} className="xd-rule" aria-hidden="true" style={{ left: pct(x, DW), top: pct(BOX_TOP, DH), height: pct(rim(x) - BOX_TOP, DH) }} />
        })}
        {art(`0 0 ${DW} ${DH}`)}
        {areas.map((a, i) => {
          const y = PTS[i][1]
          return (
            <button key={a.label} type="button" className="xd-col" data-on={i === active}
              style={{ left: pct(i * COL, DW), width: pct(COL, DW), top: pct(BOX_TOP, DH), height: pct(y - BOX_TOP, DH), '--i': i }} {...pointer(i)}>
              <span className="xd-num">{num(i)}</span>
              <span className="xd-label">{a.label}</span>
              <span className="xd-leader" aria-hidden="true" />
              <span className="xd-pt" style={{ left: '50%', top: '100%' }} aria-hidden="true" />
            </button>
          )
        })}
        <div className="xd-inside" aria-live="polite" style={{ top: pct(PTS[4][1] + 90, DH) }}>
          <div className="xd-inside-inner" key={active}>
            <span className="xd-inside-num">{num(active)}</span>
            <span className="xd-inside-title">{area.label}</span>
            {area.text && <span className="xd-inside-text">{area.text}</span>}
          </div>
        </div>
      </div>
    </div>
  )
}

// Expertise: Block / Network / Dome switch (or ?xo=block|network|dome)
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

const MODES = ['block', 'network', 'dome']
const MODE_NAMES = { block: 'Block', network: 'Network', dome: 'Dome' }

function ExpertiseOrbit() {
  const [mode, setMode] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('xo')
    return MODES.includes(q) ? q : 'block'
  })

  return (
    <section className="section expertise expertise--circles expertise--orbit" id="expertise">
      <div className="container">
        <div className="expertise-intro" data-reveal>
          <p className="eyebrow">— What we do —</p>
          <h2 className="h-display">Our <span className="grad-text">Expertise</span></h2>
          <p className="lead">Our work is designed to support opportunity, strengthen decisions, and enable sustainable success.</p>
          <div className="ipk-switch" role="group" aria-label="Expertise design">
            {MODES.map((m) => (
              <button key={m} type="button" aria-pressed={m === mode} onClick={() => setMode(m)}>{MODE_NAMES[m]}</button>
            ))}
          </div>
        </div>
      </div>

      {mode === 'block' && <ExpertiseBlock areas={AREAS} />}
      {mode === 'network' && <ExpertiseWeb areas={AREAS} />}
      {mode === 'dome' && <ExpertiseDome areas={AREAS} />}
    </section>
  )
}

export default function Companies() {
  const [look, setLook] = useStoredChoice('companies-look', ['tan', 'grey', 'waves', 'tan-waves'], 'tan')
  const [mtn, setMtn] = useStoredChoice('companies-mtn', ['grey', 'espresso'], 'grey')
  return (
    <main className="page--companies" data-look={look} data-mtn={mtn}>
      <PageHero eyebrow={PAGE.eyebrow} title={PAGE.title} sub={PAGE.sub} edge={<CompaniesRidge />} scene={<CompaniesScene look={look} />} parallax />
      <IntroBand page="companies" title={PAGE.intro.title} text={PAGE.intro.text} />
      <Achieve intro={PAGE.achieveIntro} items={PAGE.achieve} />
      <CompaniesHow steps={PAGE.how} />
      <ExpertiseOrbit />
      <GrowTogether image="footer-companies-espresso" variant="mist" />
      <div className="co-looks">
        <ChoicePill className="co-look" label="Mountains" aria="Mountain colour" options={MOUNTAINS} value={mtn} onChange={setMtn} />
        <ChoicePill className="co-look" label="Hero" aria="Hero background" options={LOOKS} value={look} onChange={setLook} />
      </div>
    </main>
  )
}
