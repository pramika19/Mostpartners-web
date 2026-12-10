import { forwardRef } from 'react'

const dimensions = {
  'hero-home-climb': [1620, 971],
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
  const sizes = hero ? HERO_SIZES : '100vw'

  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`${src}-1100.avif 1100w, ${src}.avif ${width}w`}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={`${src}-1100.webp 1100w, ${src}.webp ${width}w`}
        sizes={sizes}
      />
      <img
        ref={ref}
        className={className}
        src={`${src}.jpg`}
        width={width}
        height={height}
        loading={hero ? 'eager' : 'lazy'}
        fetchPriority={hero ? 'high' : undefined}
        decoding="async"
        alt=""
      />
    </picture>
  )
})

export default SceneImage
