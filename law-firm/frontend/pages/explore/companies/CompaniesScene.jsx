// Companies hero: a plain CSS background colour with Pramika's natural-beam overlay on top, used exactly as supplied
// (lossless WebP + the original PNG). To try another colour, change --co-hero-bg in styles/global.css
// (search "COMPANIES HERO COLOUR").
const OVERLAY = `${import.meta.env.BASE_URL}images/companies-beam-overlay`

export default function CompaniesScene() {
  return (
    <div className="page-scene companies-scene" aria-hidden="true">
      <picture>
        <source type="image/webp" srcSet={`${OVERLAY}.webp`} />
        <img className="page-photo" src={`${OVERLAY}.png`} width="1600" height="812" loading="eager" fetchPriority="high" decoding="async" alt="" />
      </picture>
    </div>
  )
}
