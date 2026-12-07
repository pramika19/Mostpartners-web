// A small switch for trying the Investors blue: the current #0f2233 or the deeper ink #0C1220.
// It recolours the hero mountain, the band, the expertise steps and the footer sky.
export const INVESTOR_TONES = [
  { id: 'blue', label: 'Blue', hex: '#0f2233' },
  { id: 'ink', label: 'Ink', hex: '#0C1220' },
]

export default function InvestorTone({ tone, onChange }) {
  return (
    <div className="inv-tone" role="radiogroup" aria-label="Mountain colour">
      <span className="inv-tone-label">Mountain</span>
      {INVESTOR_TONES.map((t) => (
        <button
          key={t.id}
          type="button"
          role="radio"
          aria-checked={tone === t.id}
          className="inv-tone-option"
          onClick={() => onChange(t.id)}
          title={t.hex}
        >
          <span className="inv-tone-swatch" style={{ background: t.hex }} aria-hidden="true" />
          {t.hex.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
