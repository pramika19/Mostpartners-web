import { useEffect, useRef, useState } from 'react'

// Investors: "What We Help You Achieve" as two rows of text and picture side by side (2026-12-10):
//   row 1: title, intro and the first four outcomes on the left, a picture on the right
//   row 2: a picture on the left, the remaining outcomes on the right
// The pictures come from IMAGES below (file names in public/images, each as .webp + .jpg).
// Items fade in one after another.
const BASE = import.meta.env.BASE_URL
const IMAGES = ['investors-achieve-stairs', 'investors-achieve-roof'] // her concrete stairs and lit roof (2026-12-10)
const SPLIT = 4 // how many outcomes go in the first row

function Picture({ name, index }) {
  return (
    <div className={`iach-img iach-img--${index}`}>
      <picture>
        <source type="image/webp" srcSet={`${BASE}images/${name}.webp`} />
        <img src={`${BASE}images/${name}.jpg`} alt="" loading="lazy" decoding="async" />
      </picture>
    </div>
  )
}

export default function InvestorsAchieve({ intro, items }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.2 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const first = items.slice(0, SPLIT)
  const rest = items.slice(SPLIT)
  const list = (part, offset) => (
    <ul className="iach-list">
      {part.map((it, i) => (
        <li key={it.text} style={{ '--i': i + offset }}>{it.text}</li>
      ))}
    </ul>
  )

  return (
    <section className="section iach" ref={ref} data-seen={seen}>
      <div className="container">
        <div className="iach-row">
          <div className="iach-text">
            <h2 className="iach-title" data-reveal>What We Help You Achieve</h2>
            <p className="iach-lead" data-reveal style={{ '--d': '0.1s' }}>{intro}</p>
            {list(first, 0)}
          </div>
          <Picture name={IMAGES[0]} index={1} />
        </div>
        {rest.length > 0 && (
          <div className="iach-row iach-row--flip">
            <Picture name={IMAGES[1]} index={2} />
            <div className="iach-text">{list(rest, first.length)}</div>
          </div>
        )}
      </div>
    </section>
  )
}
