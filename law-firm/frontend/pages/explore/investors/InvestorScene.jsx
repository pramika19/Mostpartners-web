// Investors hero: a plain CSS background colour with Pramika's concrete roof photo on top, turned into a whitish-blue see-through layer
// (original in design-assets/investors-roof-original.png). To try another colour, change --inv-hero-bg in styles/global.css
// (search "INVESTORS HERO COLOUR").
const OVERLAY = `${import.meta.env.BASE_URL}images/investors-roof-overlay`

export default function InvestorScene() {
  return (
    <div className="page-scene investors-scene" aria-hidden="true">
      <picture>
        <source type="image/webp" srcSet={`${OVERLAY}.webp`} />
        <img className="page-photo" src={`${OVERLAY}.png`} width="1295" height="1215" loading="eager" fetchPriority="high" decoding="async" alt="" />
      </picture>
    </div>
  )
}
