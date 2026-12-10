// A small switch for the Investors hero: the roof across the whole hero (Full) or tucked into the
// top-right corner as a soft quarter circle (Arc). Remembered in this browser (localStorage "investors-look").
export const INVESTOR_LOOKS = [
  { id: 'full', label: 'Full' },
  { id: 'arc', label: 'Arc' },
  { id: 'steps', label: 'Steps' },
  { id: 'pillars', label: 'Pillars' },
]

export default function InvestorLook({ look, onChange }) {
  return (
    <div className="inv-tone inv-look" role="radiogroup" aria-label="Hero architecture">
      <span className="inv-tone-label">Hero</span>
      {INVESTOR_LOOKS.map((l) => (
        <button
          key={l.id}
          type="button"
          role="radio"
          aria-checked={look === l.id}
          className="inv-tone-option"
          onClick={() => onChange(l.id)}
        >
          <span className={`inv-tone-swatch inv-look-swatch inv-look-swatch--${l.id}`} aria-hidden="true" />
          {l.label}
        </button>
      ))}
    </div>
  )
}
