// Founders, Companies and Investors: a mountain rises over the bottom of the hero photo and becomes the
// page below it. Its shape follows Pramika's reference: low rolling hills on the left, a dip in the
// middle, then a modest summit on the right that comes back down into the next section. The edge is
// rough and rocky; an orange line, in the Founders hero colour, runs a little below it and lights four dots.
const W = 1600
const H = 560

// control points of the mountain's broad shape (x, y in the 1600 x 560 box)
const EDGE = [[0, 402], [60, 390], [130, 374], [200, 382], [260, 364], [330, 352], [390, 368], [450, 386],
  [520, 374], [580, 354], [640, 364], [700, 394], [760, 430], [820, 456], [880, 466], [940, 458],
  [1000, 432], [1050, 392], [1100, 342], [1140, 312], [1175, 302], [1215, 306], [1260, 330], [1320, 352],
  [1380, 346], [1440, 362], [1520, 392], [1600, 410]]
const DOT_X = [250, 600, 1010, 1430]

// smooth curve through the control points (Catmull-Rom)
function curve(pts) {
  return (x) => {
    let i = pts.findIndex(([px]) => px >= x)
    if (i <= 0) return pts[Math.max(0, i)][1]
    const p0 = pts[Math.max(0, i - 2)], p1 = pts[i - 1], p2 = pts[i], p3 = pts[Math.min(pts.length - 1, i + 1)]
    const t = (x - p1[0]) / (p2[0] - p1[0]), t2 = t * t, t3 = t2 * t
    return 0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
  }
}
const edgeY = curve(EDGE)

// fixed pseudo-random noise, so the rocky edge is the same on every load
const hash = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v) }
const noise = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i) * (1 - u) + hash(i + 1) * u - 0.5 }
// rocks: a few octaves, from broad bumps down to small jagged steps
const rough = (x) => 12 * noise(x / 70) + 7 * noise(x / 28 + 9) + 4.5 * noise(x / 11 + 21) + 3 * noise(x / 5 + 37) + 1.8 * noise(x / 2.4 + 53)
const ridgeY = (x) => edgeY(x) + rough(x)
// the line keeps a calmer path of its own, a little below the edge
const lineY = (x) => edgeY(x) + 30 + 3 * noise(x / 22 + 50) + 1.2 * noise(x / 6 + 70)

const XS = Array.from({ length: W / 2 + 1 }, (_, k) => k * 2)  // every 2 units, fine enough for the rocks
const RIDGE = 'M' + XS.map((x) => `${x} ${ridgeY(x).toFixed(1)}`).join(' L')
const PATH = 'M' + XS.map((x) => `${x} ${lineY(x).toFixed(1)}`).join(' L')
const DOTS = DOT_X.map((x) => [x, lineY(x)])

// Founders: a hiker (cut from the earlier Founders photo, mirrored) stands on the summit, facing the ladder.
// The cut-out has a thin strip of rock under his boots; that strip is sunk into the edge right under
// his feet, so he stands firmly on the mountain with no gap.
const HIKER = { x: 1165, w: 92, h: 111 }
const HIKER_FOOT = Math.max(...[-18, -9, 0, 9, 18].map((d) => ridgeY(HIKER.x + d))) + 5

export default function CompaniesRidge({ hiker = false }) {
  return (
    <div className="c-ridge" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice">
        <defs>
          <pattern id="c-ridge-grain" width="180" height="180" patternUnits="userSpaceOnUse">
            <image href={`${import.meta.env.BASE_URL}images/grain.png`} width="180" height="180" />
          </pattern>
        </defs>
        <path className="c-ridge-fill" d={`${RIDGE} L${W} ${H} L0 ${H} Z`} />
        {/* fine photographic grain over the mountain (shown on Companies only) */}
        <path className="c-ridge-grain" d={`${RIDGE} L${W} ${H} L0 ${H} Z`} fill="url(#c-ridge-grain)" />
        {hiker && (
          <image className="c-ridge-hiker" href={`${import.meta.env.BASE_URL}images/founders-hiker.png`}
            x={HIKER.x - HIKER.w / 2} y={HIKER_FOOT - HIKER.h} width={HIKER.w} height={HIKER.h}
            transform={`translate(${2 * HIKER.x} 0) scale(-1 1)`} />
        )}
        <path className="c-ridge-line" d={PATH} pathLength="1" />
        {DOTS.map(([x, y], i) => (
          <g key={x} className="c-ridge-dot" style={{ '--i': i }}>
            <circle cx={x} cy={y} r="15" className="c-ridge-ring" />
            <circle cx={x} cy={y} r="5.5" className="c-ridge-core" />
          </g>
        ))}
      </svg>
    </div>
  )
}
