import { useEffect, useId, useRef, useState } from 'react'

// Companies "Our Expertise", Dome design (2026-12-09), replacing Ripple. Same family as the filled-curve
// charts planned for Founders (a rising slope) and Investors (a row of peaks), but for Companies it is not a
// climb: one latte dome in the hero colour, with darker layers nested inside it like the rings of a core.
// The nine areas sit around its rim, rising to the area at the summit and falling away again, so every
// point is held by the ones on either side. Numbered labels sit above on dotted leaders; the highlighted
// column moves around the dome by itself, and its words show inside the dome. Hover or tap to pick one.
// Motion is transform, opacity and stroke offset only.

const W = 1180, H = 600, BASE = 560, LIFT = 40, PEAK = 270
const COL = W / 9
// height of the dome's rim at x: a smooth bell wider than the drawing, so the ends never quite reach the ground
// (inner layers pass lift BASE - H so they taper right down to the bottom edge instead of leaving flat bands)
const rim = (x, scale = 1, c = W / 2, r = W * 0.62, lift = LIFT) => {
  const t = Math.min(1, Math.abs(x - c) / r)
  return BASE - lift - PEAK * scale * (0.5 + 0.5 * Math.cos(Math.PI * t))
}
const shape = (scale, c, r, lift) => {
  let d = `M0 ${H} L0 ${rim(0, scale, c, r, lift).toFixed(1)}`
  for (let x = 10; x <= W; x += 10) d += ` L${x} ${rim(x, scale, c, r, lift).toFixed(1)}`
  return `${d} L${W} ${H} Z`
}
const edge = () => {
  let d = `M0 ${rim(0).toFixed(1)}`
  for (let x = 10; x <= W; x += 10) d += ` L${x} ${rim(x).toFixed(1)}`
  return d
}
const OUTER = shape(1), MID = shape(0.86, W / 2, W * 0.5, BASE - H), CORE = shape(0.6, W / 2, W * 0.36, BASE - H), EDGE = edge()
const PTS = Array.from({ length: 9 }, (_, i) => { const x = (i + 0.5) * COL; return [x, rim(x)] })
const BOX_TOP = 40
const num = (i) => String(i + 1).padStart(2, '0')

export default function ExpertiseDome({ areas }) {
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

  // the highlight walks around the dome by itself until someone picks an area; only while on screen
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
      {/* the inner layers melt into the dome colour towards the bottom, so the dome runs into the footer with no seam */}
      <defs>
        <linearGradient id={`xd-mid-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1={BASE - PEAK} x2="0" y2={H}>
          <stop offset="0.35" style={{ stopColor: 'var(--xd-mid)' }} />
          <stop offset="1" style={{ stopColor: 'var(--xd-fill)' }} />
        </linearGradient>
        <linearGradient id={`xd-core-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1={BASE - PEAK} x2="0" y2={H}>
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
        <div className="xd-stage" style={{ aspectRatio: `${W} / ${H * 0.62}` }}>
          {art(`0 ${H * 0.38} ${W} ${H * 0.62}`)}
          {PTS.map(([x, y], i) => (
            <span key={i} className="xd-pt" data-on={i === active} style={{ left: pct(x, W), top: pct(y - H * 0.38, H * 0.62), '--i': i }} aria-hidden="true" />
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
      <div className="xd-stage" ref={stageRef} data-seen={seen} style={{ aspectRatio: `${W} / ${H}` }}>
        {/* dotted dividers between the columns, from the top of the labels down to the rim */}
        {Array.from({ length: 8 }, (_, k) => {
          const x = (k + 1) * COL
          return <span key={k} className="xd-rule" aria-hidden="true" style={{ left: pct(x, W), top: pct(BOX_TOP, H), height: pct(rim(x) - BOX_TOP, H) }} />
        })}
        {art(`0 0 ${W} ${H}`)}
        {areas.map((a, i) => {
          const [x, y] = PTS[i]
          return (
            <button key={a.label} type="button" className="xd-col" data-on={i === active}
              style={{ left: pct(i * COL, W), width: pct(COL, W), top: pct(BOX_TOP, H), height: pct(y - BOX_TOP, H), '--i': i }} {...pointer(i)}>
              <span className="xd-num">{num(i)}</span>
              <span className="xd-label">{a.label}</span>
              <span className="xd-leader" aria-hidden="true" />
              <span className="xd-pt" style={{ left: '50%', top: '100%' }} aria-hidden="true" />
            </button>
          )
        })}
        <div className="xd-inside" aria-live="polite" style={{ top: pct(PTS[4][1] + 90, H) }}>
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
