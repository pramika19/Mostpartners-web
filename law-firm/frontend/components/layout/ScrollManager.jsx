import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// Starts each page at the top, or at the section named in the link (e.g. /#expertise)
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  const previousPath = useRef(null)

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const anchor = hash && document.getElementById(hash.slice(1))
      if (anchor) {
        anchor.scrollIntoView({ behavior: pathname === previousPath.current ? 'auto' : 'instant' })
      } else if (!hash) {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      previousPath.current = pathname
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
