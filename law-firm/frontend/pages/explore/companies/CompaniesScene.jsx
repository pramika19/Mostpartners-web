// Companies hero: a plain CSS background colour with one of Pramika's overlays on top, used exactly as supplied
// (lossless WebP + the original PNG).
//   look "tan"  -> natural-beam overlay on --co-hero-bg      (styles/global.css, "COMPANIES HERO COLOUR")
//   look "grey" -> grey panel overlay (dark seams and rivets removed) on --co-hero-grey      (styles/global.css, "COMPANIES GREY HERO")
// The switch between the two is CompaniesLook.jsx.
const BASE = import.meta.env.BASE_URL
const OVERLAYS = {
  tan: { src: `${BASE}images/companies-beam-overlay`, w: 1600, h: 812 },
  grey: { src: `${BASE}images/companies-grey-overlay-clean`, w: 1835, h: 857 },
}

export default function CompaniesScene({ look = 'tan' }) {
  const o = OVERLAYS[look] || OVERLAYS.tan
  return (
    <div className="page-scene companies-scene" aria-hidden="true">
      <picture key={look}>
        <source type="image/webp" srcSet={`${o.src}.webp`} />
        <img className="page-photo" src={`${o.src}.png`} width={o.w} height={o.h} loading="eager" fetchPriority="high" decoding="async" alt="" />
      </picture>
    </div>
  )
}
