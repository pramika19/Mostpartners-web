// Who we are: a quiet colonnade drawn in near-black blue, barely lifted off the page.
// It sits at the bottom left, under the sticky intro, and is purely decorative.
const COLS = [0, 1, 2, 3, 4, 5, 6]

export default function WhoArchitecture() {
  return (
    <svg className="who-arch" viewBox="0 0 800 620" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="whoArchFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141b2e" stopOpacity="0" />
          <stop offset="0.35" stopColor="#141b2e" stopOpacity="0.9" />
          <stop offset="1" stopColor="#0d1220" />
        </linearGradient>
        <linearGradient id="whoArchFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.75" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="whoArchMask"><rect width="800" height="620" fill="url(#whoArchFade)" /></mask>
      </defs>
      <g mask="url(#whoArchMask)" fill="url(#whoArchFill)" stroke="#8087ad" strokeOpacity="0.07" strokeWidth="1">
        {/* pediment and entablature */}
        <path d="M60 170 L400 70 L740 170 Z" />
        <rect x="50" y="170" width="700" height="34" />
        <rect x="70" y="204" width="660" height="14" />
        {/* columns with capitals and bases */}
        {COLS.map((i) => {
          const x = 92 + i * 100
          return (
            <g key={i}>
              <rect x={x - 8} y="218" width="56" height="12" />
              <rect x={x} y="230" width="40" height="300" />
              <path d={`M${x + 10} 236 V524 M${x + 20} 236 V524 M${x + 30} 236 V524`} fill="none" />
              <rect x={x - 8} y="530" width="56" height="12" />
            </g>
          )
        })}
        {/* steps */}
        <rect x="40" y="542" width="720" height="18" />
        <rect x="20" y="560" width="760" height="20" />
        <rect x="0" y="580" width="800" height="40" />
      </g>
    </svg>
  )
}
