import { useEffect, useRef } from 'react'
import observeScrollMotion from '../../hooks/observeScrollMotion.js'

// Founders, Companies and Investors hero
export default function PageHero({ eyebrow, title, sub, scene, edge, parallax }) {
  const sceneRef = useRef(null)

  useEffect(() => {
    if (!parallax) return
    const el = sceneRef.current
    let previous
    return observeScrollMotion(() => {
      const progress = Math.min(1, Math.max(0, window.scrollY / el.clientHeight))
      const offset = (1 - (1 - progress) ** 2) * 22
      if (offset === previous) return
      el.style.setProperty('--photo-offset', `${offset}px`)
      previous = offset
    }, () => {
      el.style.removeProperty('--photo-offset')
      previous = undefined
    })
  }, [parallax])

  return (
    <section className="page-hero">
      <div className="page-hero-scene" ref={sceneRef}>{scene}</div>
      <div className="container page-hero-content">
        <p className="eyebrow hero-in" style={{ '--d': '0.2s' }}>— {eyebrow} —</p>
        <h1 className="page-title">
          {title.map((line, i) => (
            <span key={line} className="hero-line">
              <span style={{ '--d': `${0.35 + i * 0.15}s` }}>
                {i === title.length - 1 ? <span className="grad-text">{line}</span> : line}
              </span>
            </span>
          ))}
        </h1>
        <p className="hero-sub hero-in" style={{ '--d': '0.9s' }}>{sub}</p>
        <div className="hero-in" style={{ '--d': '1.05s' }}>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-solid btn-lg">Book a consultation <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
      {edge}
    </section>
  )
}
