import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Reveal [data-reveal] elements on scroll
export default function useReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const timers = new Map()

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.classList.add('is-visible')
        observer.unobserve(target)

        // cards switch to hover transitions after the entrance
        if (target.matches('.route-card, .expertise-box')) {
          timers.set(target, setTimeout(() => {
            target.classList.add('reveal-done')
            timers.delete(target)
          }, 1300))
        }
      })
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' })

    elements.forEach((element) => {
      if (!element.classList.contains('reveal-done')) observer.observe(element)
    })

    return () => {
      observer.disconnect()
      timers.forEach((timer) => clearTimeout(timer))
    }
  }, [pathname])
}
