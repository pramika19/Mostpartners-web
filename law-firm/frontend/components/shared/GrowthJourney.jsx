import { useRef } from 'react'
import useInView from '../../hooks/useInView.js'

// Growth line in a 1000 x 100 box: "wide" for desktop, "tall" (straight rail) for phones.
// It eases near each milestone and bends away from the text.
export function growthLine(x, ends, seed, bendSize) {
  const n = x.length
  const y = x.map((_, i) => ends[0] - 0.08 - ((ends[0] - ends[1] - 0.16) * i) / (n - 1))
  const knots = [[0, ends[0]], ...x.map((t, i) => [t, y[i]]), [1, ends[1]]]
  const hash = (k) => {
    const s = Math.sin(k * 127.1 + seed * 311.7) * 43758.5453
    return s - Math.floor(s)
  }
  const noise = (t) => {
    const i = Math.floor(t)
    const f = t - i
    const u = f * f * (3 - 2 * f)
    return (hash(i) * (1 - u) + hash(i + 1) * u) * 2 - 1
  }
  const OCTAVES = [[9, 0.026], [23, 0.013], [57, 0.0065], [140, 0.0032], [330, 0.0015]]
  const edge = (t) => OCTAVES.reduce((sum, [f, a], k) => sum + a * noise(t * f + k * 17.3), 0)
  const calm = (t) =>
    Math.min(...x.map((m) => {
      const d = Math.min(1, Math.abs(t - m) / 0.035)
      return d * d * (3 - 2 * d)
    }))
  const yAt = (t) => {
    let k = 0
    while (k < knots.length - 2 && t > knots[k + 1][0]) k += 1
    const [[t0, y0], [t1, y1]] = [knots[k], knots[k + 1]]
    const u = (t - t0) / (t1 - t0)
    const base = y0 + (y1 - y0) * (0.5 * u + 0.5 * u * u * (3 - 2 * u))
    // steps alternate below (even) and above (odd)
    let bend
    if (k === 0) bend = -0.6 * Math.sin(Math.PI * u)
    else if (k === knots.length - 2) bend = ((k - 1) % 2 ? 0.6 : -0.6) * Math.sin(Math.PI * u)
    else bend = ((k - 1) % 2 ? 1 : -1) * Math.sin(2 * Math.PI * u)
    return base + bendSize * bend + edge(t) * calm(t)
  }
  const N = 420
  const line = (pts) => 'M' + pts.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(2)}`).join('L')
  const wide = Array.from({ length: N + 1 }, (_, i) => [(i / N) * 1000, yAt(i / N) * 100])
  // phone rail: straight, centred under the dots
  const tall = [[500, 0], [500, 100]]
  // area under the wide line
  return { x, y, wide: line(wide), tall: line(tall), ground: line(wide) + 'L1000 100L0 100Z' }
}

// How We Work and Our Expertise curve
export default function GrowthJourney({ line, steps, variant }) {
  // reveal when How We Work is switched to Curve later
  const ref = useRef(null)
  useInView(ref, 'is-in', variant === 'work')
  return (
    <div className={`jn jn--${variant}`} ref={ref}>
      {variant === 'expertise' && (
        <svg className="jn__ground" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d={line.ground} />
        </svg>
      )}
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
