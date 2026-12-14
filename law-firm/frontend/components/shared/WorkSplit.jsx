import { useRef } from 'react'
import useInView from '../../hooks/useInView.js'

// How We Work: Split layout (heading left, principles right)
export default function WorkSplit({ steps }) {
  const ref = useRef(null)
  useInView(ref)
  return (
    <ol className="aws" ref={ref}>
      {steps.map((s, i) => (
        <li key={s.name} className="aws__principle" style={{ '--aws-i': i }}>
          <h3 className="aws__name">{s.name}</h3>
          <p className="aws__copy">{s.copy}</p>
        </li>
      ))}
    </ol>
  )
}
