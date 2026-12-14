import { useState } from 'react'

// Remembered design switch; unknown saved values fall back
export default function useStoredChoice(key, options, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return options.includes(saved) ? saved : fallback
    } catch {
      return fallback
    }
  })
  const pick = (next) => {
    setValue(next)
    try { localStorage.setItem(key, next) } catch { /* private mode: keep it for this visit */ }
  }
  return [value, pick]
}
