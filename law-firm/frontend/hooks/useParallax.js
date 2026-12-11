import { useEffect } from 'react'
import observeScrollMotion from './observeScrollMotion.js'

// Scroll parallax relative to the parent section
export default function useParallax(ref, speed) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    return observeScrollMotion(() => {
      const host = el.parentElement.getBoundingClientRect()
      const offset = host.top + host.height / 2 - window.innerHeight / 2
      el.style.transform = `translate3d(0, ${offset * -speed}px, 0)`
    }, () => el.style.removeProperty('transform'))
  }, [ref, speed])
}
