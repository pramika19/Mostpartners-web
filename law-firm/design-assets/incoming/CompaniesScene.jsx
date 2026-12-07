// Companies hero: a plain CSS background colour with Pramika's transparent network pattern on top.
// To try another colour, change --co-hero-bg in styles/global.css (search "COMPANIES HERO COLOUR").
const OVERLAY = `${import.meta.env.BASE_URL}images/companies-network-overlay`

export default function CompaniesScene() {
  return (
    <div className="page-scene companies-scene" aria-hidden="true">
      <picture>
        <source type="image/avif" srcSet={`${OVERLAY}.avif`} />
        <source type="image/webp" srcSet={`${OVERLAY}.webp`} />
        <img className="companies-network" src={`${OVERLAY}.png`} loading="eager" fetchPriority="high" decoding="async" alt="" />
      </picture>
    </div>
  )
}
