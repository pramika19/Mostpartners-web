import { forwardRef } from 'react'

// [width, height] of each photo; every photo has name.avif and name-1100.avif
const dimensions = {
  'hero-contact-lookout': [1911, 947],
  'footer-bg': [2101, 748],
  'footer-founders': [1750, 899],
  'footer-companies-espresso': [1859, 846],
  'footer-investors-blue': [1852, 849],
  'footer-investors-slate': [1852, 849],
  'how-companies-arch': [2172, 724],
  'how-investors-slope': [2172, 724],
}

// Cover crops can lay out a landscape image wider than the visible slot.
const HERO_SIZES = '(max-width: 960px) max(100vw, 145vh), 100vw'

const SceneImage = forwardRef(function SceneImage({ name, className, hero = false }, ref) {
  const [width, height] = dimensions[name]
  const src = `${import.meta.env.BASE_URL}images/${name}`

  return (
    <img
      ref={ref}
      className={className}
      src={`${src}.avif`}
      srcSet={`${src}-1100.avif 1100w, ${src}.avif ${width}w`}
      sizes={hero ? HERO_SIZES : '100vw'}
      width={width}
      height={height}
      loading={hero ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : undefined}
      decoding="async"
      alt=""
    />
  )
})

export default SceneImage
