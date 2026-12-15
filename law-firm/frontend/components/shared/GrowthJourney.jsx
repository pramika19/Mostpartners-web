import { useEffect, useRef } from 'react'
import TERRAIN from './terrain.js'

// Our Expertise: the reference ridge, scaled to the 1000 x 100 box (top = highest point)
const RIDGE = (() => {
  const n = TERRAIN.trim().split(/\s+/).map(Number)
  const pts = []
  for (let i = 0; i < n.length; i += 2) pts.push([Math.min(n[i] / 2000, 1), (n[i + 1] - 250) / 410])
  return pts
})()
const ridgeAt = (t) => {
  let k = 0
  while (k < RIDGE.length - 2 && t > RIDGE[k + 1][0]) k += 1
  const [[t0, y0], [t1, y1]] = [RIDGE[k], RIDGE[k + 1]]
  return y0 + ((y1 - y0) * (Math.min(Math.max(t, t0), t1) - t0)) / (t1 - t0)
}

// Terrain line with checkpoints at x (0-1); y is read off the ridge so the dots sit on it
export function terrainLine(x) {
  const wide = 'M' + RIDGE.map(([px, py]) => `${(px * 1000).toFixed(1)} ${(py * 100).toFixed(2)}`).join('L')
  return { x, y: x.map(ridgeAt), at: ridgeAt, wide, tall: 'M500 0L500 100', ground: wide + 'L1000 100L0 100Z' }
}

// Desktop: lengthen a step's connector when the ridge rises (or drops) under its text
function useClearance(ref, line) {
  useEffect(() => {
    const root = ref.current
    if (!root) return undefined
    const svg = root.querySelector('.jn__line')
    const wide = window.matchMedia('(min-width: 1024px)')
    const AIR = 18
    let width = 0
    let raf = 0
    const fit = () => {
      const steps = root.querySelectorAll('.jn__step')
      steps.forEach((li) => li.style.removeProperty('--jn-gap'))
      if (!wide.matches) return
      const box = svg.getBoundingClientRect()
      if (!box.width) return
      steps.forEach((li, i) => {
        const r = li.getBoundingClientRect()
        const above = li.classList.contains('jn__step--above')
        const node = box.top + line.y[i] * box.height
        const base = above ? node - r.bottom : r.top - node
        let lo = Infinity
        let hi = -Infinity
        for (let px = r.left - 8; px <= r.right + 8; px += 4) {
          const y = box.top + line.at((px - box.left) / box.width) * box.height
          lo = Math.min(lo, y)
          hi = Math.max(hi, y)
        }
        const need = (above ? node - lo : hi - node) + AIR
        if (need > base + 0.5) li.style.setProperty('--jn-gap', `${need.toFixed(1)}px`)
      })
    }
    const queue = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(fit)
    }
    const ro = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === width) return
      width = entry.contentRect.width
      queue()
    })
    ro.observe(root)
    document.fonts?.ready.then(queue)
    wide.addEventListener('change', queue)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      wide.removeEventListener('change', queue)
    }
  }, [ref, line])
}

// Our Expertise terrain
export default function GrowthJourney({ line, steps }) {
  const ref = useRef(null)
  useClearance(ref, line)
  return (
    <div className="jn jn--expertise" ref={ref}>
      <svg className="jn__ground" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={line.ground} />
      </svg>
      <svg className="jn__line" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="jn__path jn__path--wide" d={line.wide} />
        <path className="jn__path jn__path--tall" d={line.tall} />
      </svg>
      <ol className="jn__steps">
        {steps.map((step, i) => (
          <li
            key={step.num || step.name}
            className={`jn__step jn__step--${i % 2 ? 'above' : 'below'}`}
            style={{ '--jn-x': `${line.x[i] * 100}%`, '--jn-y': line.y[i], '--jn-t': line.x[i], '--jn-i': i, '--jn-n': steps.length }}
          >
            <span className="jn__dot" aria-hidden="true" />
            {step.num && <span className="jn__num">{step.num}</span>}
            {step.name && <h3 className="jn__name">{step.name}</h3>}
            {step.copy && <p className="jn__copy">{step.copy}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}
