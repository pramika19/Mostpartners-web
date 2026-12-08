import { useEffect, useRef, useState } from 'react'

// Companies "Our Expertise", Block design (2026-12-08): the nine areas are equal square tiles. They start
// scattered, and as you scroll they drift towards each other and lock together into one solid block, like
// the pieces of a single building. Hovering (or tapping) a tile darkens it, and the tiles beside it lean
// in towards it, so each area is held by the ones around it. Its words show in the panel next to the block.

// where each tile starts before it is gathered in: [x, y] in tile widths, and a small turn in degrees
const SCATTER = [
  [-0.9, -0.7, -7], [0.1, -1.1, 4], [1.0, -0.6, 8],
  [-1.2, 0.1, 5], [0, 0, 0], [1.3, -0.1, -6],
  [-0.8, 0.9, 6], [0.2, 1.2, -5], [1.1, 0.8, 7],
]

export default function ExpertiseBlock({ areas }) {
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

  // the tiles gather with the scroll: scattered when the block enters, locked once it is well in view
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
              <span className="xb-panel-eyebrow">Area {String(active + 1).padStart(2, '0')}</span>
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
          // the tiles that share an edge with the hovered one lean in towards it
          const near = active >= 0 && Math.abs(r - ar) + Math.abs(c - ac) === 1
          return (
            <button key={a.label} type="button" className="xb-tile" data-on={i === active} data-near={near}
              style={{ '--sx': sx, '--sy': sy, '--sr': `${sr}deg`, '--nx': near ? ac - c : 0, '--ny': near ? ar - r : 0, '--i': i }}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i) }} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
              <span className="xb-tile-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="xb-tile-label">{a.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
