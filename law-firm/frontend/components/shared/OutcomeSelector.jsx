import { useId, useRef, useState } from 'react'

// What We Help You Achieve: Selector layout (accordion on phones)
export default function OutcomeSelector({ items }) {
  const [active, setActive] = useState(0)
  const rows = useRef([])
  const uid = useId()
  const panelId = `${uid}-panel`
  const num = (i) => String(i + 1).padStart(2, '0')

  const onKey = (e, i) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    let next = step === undefined ? null : (i + step + items.length) % items.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = items.length - 1
    if (next === null) return
    e.preventDefault()
    rows.current[next]?.focus()
    setActive(next)
  }

  return (
    <div className="aos">
      <ol className="aos__index">
        {items.map((it, i) => (
          <li key={it.label} className={`aos__row${i === active ? ' is-active' : ''}`}>
            <button
              ref={(el) => { rows.current[i] = el }}
              type="button"
              className="aos__btn"
              aria-expanded={i === active}
              aria-controls={`${panelId} ${uid}-item-${i}`}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="aos__num">{num(i)}</span>
              <span className="aos__label">{it.label}</span>
              <span className="aos__mark" aria-hidden="true" />
            </button>
            <div className="aos__drawer" id={`${uid}-item-${i}`}>
              <div className="aos__drawer-inner">
                <p className="aos__text">{it.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      {/* all details share one grid cell so the height never jumps */}
      <div className="aos__panel" id={panelId} aria-live="polite">
        {items.map((it, i) => (
          <div key={it.label} className={`aos__detail${i === active ? ' is-active' : ''}`} aria-hidden={i !== active}>
            <span className="aos__eyebrow">Outcome {num(i)}</span>
            <h3 className="aos__title">{it.label}</h3>
            <p className="aos__text">{it.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
