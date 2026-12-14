import { useEffect } from 'react'

// Adds a class (default "is-in") once the element scrolls into view
export default function useInView(ref, className = 'is-in', enabled = true) {
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return undefined
    if (!('IntersectionObserver' in window)) {
      el.classList.add(className)
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add(className)
          io.disconnect()
        }),
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, className, enabled])
}
