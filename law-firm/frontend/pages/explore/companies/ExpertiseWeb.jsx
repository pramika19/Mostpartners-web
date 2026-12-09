import { useEffect, useRef, useState } from 'react'

// Companies "Our Expertise", Network design (2026-12-09): the nine areas are points in one fine lattice.
// As the section comes into view the threads between them draw in one by one, so the structure assembles
// itself; then the points breathe very slightly, pulling their threads with them. Hovering (or tapping) a
// point lights the threads to the areas it works with and dims the rest; its words show in the panel.
// Only small dots, hairlines and plain text move (transforms and SVG attributes, no live filters).

// positions in drawing units: wide screens 640 x 520, phones 360 x 520
// side: which way each label reads from its point (r = right, l = left)
const WIDE = { w: 640, h: 520, side: 'rrlrrlrrl', pts: [[86, 92], [318, 46], [552, 104], [150, 262], [364, 214], [574, 300], [70, 438], [290, 392], [556, 492]] }
const TALL = { w: 360, h: 520, side: 'rrlrrlrrl', pts: [[56, 52], [196, 34], [310, 98], [90, 214], [232, 196], [318, 284], [48, 380], [186, 352], [292, 470]] }

// which areas are tied together: a triangulated lattice, every area held by three to five others
const EDGES = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [2, 4], [2, 5], [3, 4], [4, 5], [3, 6], [3, 7], [4, 7], [5, 7], [5, 8], [6, 7], [7, 8]]
const NEIGHBOURS = EDGES.reduce((m, [a, b]) => { m[a].push(b); m[b].push(a); return m }, Array.from({ length: 9 }, () => []))

const num = (i) => String(i + 1).padStart(2, '0')

export default function ExpertiseWeb({ areas }) {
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

  // the points breathe a few units around their place; runs only while the drawing is on screen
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
