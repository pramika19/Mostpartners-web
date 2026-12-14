import { useRef } from 'react'
import useInView from '../../hooks/useInView.js'

// What We Help You Achieve: Matrix layout
export default function OutcomeMatrix({ items }) {
  const ref = useRef(null)
  useInView(ref)
  return (
    <ul className="aom" ref={ref}>
      {items.map((it, i) => (
        <li key={it.label} className="aom__item" style={{ '--aom-i': i }}>
          <p>{it.text}</p>
        </li>
      ))}
    </ul>
  )
}
