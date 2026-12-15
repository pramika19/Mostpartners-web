// How We Work: orange signature line growing out of the heading dash (Original only, see CSS)
export default function WorkSignature() {
  return (
    <div className="aws-sig" aria-hidden="true">
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="aws-sig-ink" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#ffa86e" />
            <stop offset="0.7" stopColor="#ffb077" />
            <stop offset="1" stopColor="#ffb077" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path d="M0 0H200C380 0 420 100 600 100C760 100 840 45 1000 40" pathLength="1" />
      </svg>
      <span className="aws-sig__point" style={{ '--x': '60%', '--y': '100%', '--at': 0.58 }} />
      <span className="aws-sig__point" style={{ '--x': '100%', '--y': '40%', '--at': 1 }} />
    </div>
  )
}
