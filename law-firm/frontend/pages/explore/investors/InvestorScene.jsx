// Investors hero: a plain CSS background colour with the concrete roof photo on top, turned into a white see-through layer
// (original in design-assets/investors-roof-original.png). To try another colour, change --inv-hero-bg in styles/global.css
// (search "INVESTORS HERO COLOUR").
// Two looks, picked with the Full / Arc switch bottom-left (InvestorLook.jsx):
//   full: the roof covers the whole hero (the original look)
//   arc:  the same roof only in the top-right corner, cut as a quarter circle that fades softly into the blue
//         (search "INVESTORS ARC HERO" in global.css to change its size or fade)
// palette "slate" swaps in the same roof toned in the smoky slate blues (investors-roof-slate.*), see InvestorPalette.jsx
// look "steps" (2026-12-10): her stair-step concrete facade instead of the roof, fading to the left like the Companies
//   waves; whitish see-through on Blue (investors-steps-blue.*), toned slate blues on Slate (investors-steps-slate.*)
const BASE = import.meta.env.BASE_URL
const ROOF = { blue: `${BASE}images/investors-roof-overlay`, slate: `${BASE}images/investors-roof-slate` }
const STEPS = { blue: `${BASE}images/investors-steps-blue`, slate: `${BASE}images/investors-steps-slate` }
// look "pillars" (2026-12-10): her grayscale pillar overlay (already faded to the left); same treatment as steps
const PILLARS = { blue: `${BASE}images/investors-pillars-blue`, slate: `${BASE}images/investors-pillars-slate` }
const SETS = { steps: [STEPS, 2048, 1144], pillars: [PILLARS, 2048, 1024] }

export default function InvestorScene({ look = 'full', palette = 'blue' }) {
  const [set, w, h] = SETS[look] || [ROOF, 1295, 1215]
  const OVERLAY = set[palette] || set.blue
  const photo = (className) => (
    <picture key={`${look}-${palette}`}>
      <source type="image/webp" srcSet={`${OVERLAY}.webp`} />
      <img className={className} src={`${OVERLAY}.png`} width={w} height={h} loading="eager" fetchPriority="high" decoding="async" alt="" />
    </picture>
  )
  return (
    <div className={`page-scene investors-scene investors-scene--${look}`} aria-hidden="true">
      {look === 'arc' ? <div className="inv-arc">{photo('inv-arc-photo')}</div> : photo('page-photo')}
    </div>
  )
}
