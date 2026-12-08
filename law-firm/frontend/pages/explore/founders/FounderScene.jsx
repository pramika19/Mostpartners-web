// Founders hero: a plain CSS background colour with Pramika's concrete steps photo on top, recoloured as a smooth
// coral-to-peach gradient that fades out towards the text on the left (original in design-assets/founders-steps-original.webp).
// To try another colour, change --fo-hero-bg in styles/global.css (search "FOUNDERS HERO COLOUR").
export default function FounderScene() {
  return (
    <div className="page-scene founder-scene" aria-hidden="true">
      <img className="page-photo" src={`${import.meta.env.BASE_URL}images/founders-steps-overlay.webp`}
        width="2048" height="1144" loading="eager" fetchPriority="high" decoding="async" alt="" />
    </div>
  )
}
