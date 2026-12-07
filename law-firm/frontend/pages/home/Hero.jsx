import { useLayoutEffect, useRef, useState } from 'react'
import SceneImage from '../../components/shared/SceneImage.jsx'
import CountUp from './CountUp.jsx'

// Where the four orange dots sit in the photo, as fractions of its width/height,
// and where each dot's dashed line ends (the number sits right under that end)
const PHOTO_DOTS = [
  [0.1699, 0.765, 0.862],
  [0.4144, 0.697, 0.806],
  [0.6432, 0.5601, 0.806],
  [0.8747, 0.4741, 0.806],
]

const STATS = [
  { value: 200, suffix: '+', label: 'Funding rounds closed' },
  { value: 300, suffix: '+', label: 'Businesses scaled internationally' },
  { value: 20, suffix: '+', label: 'Years of experience' },
  { text: 'EU · US · UK', label: 'Cross-border practice' },
]

// The desktop image is rendered at its native aspect ratio; each number sits under its dot's line.
// The photo already has its own dashed lines running down from the dots, so none are drawn here.
function useDotPositions(imgRef) {
  const [dots, setDots] = useState([])
  useLayoutEffect(() => {
    const measure = () => {
      const img = imgRef.current
      if (!img) return
      setDots(PHOTO_DOTS.map(([x, y, end]) => ({
        x: img.offsetLeft + x * img.clientWidth,
        y: img.offsetTop + y * img.clientHeight,
        end: img.offsetTop + end * img.clientHeight,
      })))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(imgRef.current)
    return () => ro.disconnect()
  }, [imgRef])
  return dots
}

export default function Hero() {
  const photoRef = useRef(null)
  const dots = useDotPositions(photoRef)

  return (
    <section className="hero">
      <div className="hero-scene">
        <SceneImage className="hero-photo" ref={photoRef} name="hero-home-climb" hero />
        <div className="hero-sun" aria-hidden="true" />
        {dots.map((d, i) => (
          <span key={i} className="photo-dot" style={{ left: d.x, top: d.y, '--i': i }} aria-hidden="true" />
        ))}
      </div>

      {/* The text stays pinned while the tall hero scrolls past, then leaves with it */}
      <div className="hero-pin">
        <div className="container hero-content">
          <p className="eyebrow hero-in" style={{ '--d': '0.2s' }}>— Let’s make the most at every stage —</p>
          <h1 className="hero-title">
            <span className="hero-line"><span style={{ '--d': '0.35s' }}>Your Legal Partner</span></span>
            <span className="hero-line"><span style={{ '--d': '0.5s' }}>for Growth, Funding,</span></span>
            <span className="hero-line"><span style={{ '--d': '0.65s' }}>and Global Expansion.</span></span>
          </h1>
          <p className="hero-sub hero-in" style={{ '--d': '0.9s' }}>Partners in shaping the way ahead.</p>
          <a href="#routes" className="btn btn-outline btn-lg hero-in" style={{ '--d': '1.05s' }}>
            Choose your path <span className="bob" aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className="hero-stats">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className="stat hero-in"
            style={{
              '--d': `${1.4 + i * 0.15}s`,
              '--x': dots[i] ? `clamp(150px, ${dots[i].x}px, calc(100% - 150px))` : `${(i + 0.5) * 25}%`,
              ...(dots[i] && { '--y': `${dots[i].end + 14}px` }),
            }}
          >
            <span className="stat-value">
              {s.text ?? <CountUp to={s.value} suffix={s.suffix} delay={1400 + i * 150} />}
            </span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
