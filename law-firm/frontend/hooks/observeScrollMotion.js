export default function observeScrollMotion(update, reset) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0

  const run = () => {
    frame = 0
    update()
  }

  const schedule = () => {
    if (!frame && !preference.matches) frame = requestAnimationFrame(run)
  }

  const onPreferenceChange = () => {
    if (preference.matches) {
      cancelAnimationFrame(frame)
      frame = 0
      reset()
    } else {
      schedule()
    }
  }

  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  preference.addEventListener('change', onPreferenceChange)
  schedule()

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    preference.removeEventListener('change', onPreferenceChange)
    reset()
  }
}
