// Investors hero: a plain CSS background colour with Pramika's concrete roof photo on top, turned into a white see-through layer
// (original in design-assets/investors-roof-original.png). To try another colour, change --inv-hero-bg in styles/global.css
// (search "INVESTORS HERO COLOUR").
// Two looks, picked with the Full / Arc switch bottom-left (InvestorLook.jsx):
//   full: the roof covers the whole hero (the original look)
//   arc:  the same roof only in the top-right corner, cut as a quarter circle that fades softly into the blue
//         (search "INVESTORS ARC HERO" in global.css to change its size or fade)
const OVERLAY = `${import.meta.env.BASE_URL}images/investors-roof-overlay`

export default function InvestorScene({ look = 'full' }) {
  const photo = (className) => (
    <picture>
      <source type="image/webp" srcSet={`${OVERLAY}.webp`} />
      <img className={className} src={`${OVERLAY}.png`} width="1295" height="1215" loading="eager" fetchPriority="high" decoding="async" alt="" />
    </picture>
  )
  return (
    <div className={`page-scene investors-scene investors-scene--${look}`} aria-hidden="true">
      {look === 'arc' ? <div className="inv-arc">{photo('inv-arc-photo')}</div> : photo('page-photo')}
    </div>
  )
}
