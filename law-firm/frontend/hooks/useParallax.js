import { useEffect } from 'react'
import observeScrollMotion from './observeScrollMotion.js'

// Moves an element at `speed` relative to its section as the page scrolls.
export default function useParallax(ref, speed = 0.15, scaleBy = 0) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    return observeScrollMotion(() => {
      const host = el.parentElement.getBoundingClientRect()
      const offset = host.top + host.height / 2 - window.innerHeight / 2
      const scale = 1 + Math.min(Math.abs(offset) / window.innerHeight, 1) * scaleBy
      el.style.transform = `translate3d(0, ${offset * -speed}px, 0) scale(${scale})`
    }, () => el.style.removeProperty('transform'))
  }, [ref, speed, scaleBy])
}
