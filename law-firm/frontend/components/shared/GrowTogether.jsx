import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import SceneImage from './SceneImage.jsx'
import observeScrollMotion from '../../hooks/observeScrollMotion.js'

export default function GrowTogether({ image = 'footer-bg', variant, title, cta = 'Contact us', to = '/contact' }) {
  const sectionRef = useRef(null)
  const photoRef = useRef(null)

  useEffect(() => {
    if (variant) return
    const section = sectionRef.current
    const photo = photoRef.current
    return observeScrollMotion(() => {
      const { top, height } = section.getBoundingClientRect()
      const viewport = window.innerHeight
      if (top >= viewport || top + height <= 0) return
      const position = (2 * top + height - viewport) / (viewport + height)
      photo.style.setProperty('--photo-offset', `${position * 16}px`)
    }, () => photo.style.removeProperty('--photo-offset'))
  }, [variant])

  return (
    <section className={`grow${variant ? ` grow--${variant}` : ''}`} id="contact" ref={sectionRef}>
      <div className="grow-fade">
        <SceneImage className="grow-photo" ref={photoRef} name={image} />
      </div>
      <div className="container grow-inner">
        <h2 className="h-display grow-title" data-reveal>
          {title || <>Want to <span className="grad-text">Grow Together?</span></>}
        </h2>
        <Link to={to} className="btn btn-solid btn-lg" data-reveal style={{ '--d': '0.15s' }}>
          {cta} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
