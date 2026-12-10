// Companies hero: a plain CSS background colour with one of the overlays on top, used exactly as supplied
// (lossless WebP + the original PNG).
//   look "tan"  -> natural-beam overlay, shading re-tinted espresso (companies-beam-latte), on soft latte --co-hero-tan (companies.css)
//   look "grey" -> grey panel overlay (dark seams and rivets removed) on --co-hero-grey      (styles/global.css, "COMPANIES GREY HERO")
//   look "waves" -> her wavy concrete photo toned grey, fading to the left like Founders, on --co-hero-waves (companies.css)
// The switch between them is CompaniesLook.jsx.
const BASE = import.meta.env.BASE_URL
const OVERLAYS = {
  tan: { src: `${BASE}images/companies-beam-latte`, w: 1600, h: 812 },
  grey: { src: `${BASE}images/companies-grey-overlay-clean`, w: 1835, h: 857 },
  waves: { src: `${BASE}images/companies-waves-overlay`, w: 2048, h: 1144 },
  'tan-waves': { src: `${BASE}images/companies-waves-latte`, w: 2048, h: 1144 },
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
