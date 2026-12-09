// A small switch for the Companies hero: the tan background with the beam overlay, or the grey background
// with the grey panel overlay. The choice is remembered in this browser (localStorage "companies-look").
export const COMPANIES_LOOKS = [
  { id: 'tan', label: 'Tan', swatch: 'var(--co-hero-tan)' },
  { id: 'grey', label: 'Grey', swatch: 'var(--co-hero-grey)' },
]

export default function CompaniesLook({ look, onChange }) {
  return (
    <div className="inv-tone co-look" role="radiogroup" aria-label="Hero background">
      <span className="inv-tone-label">Hero</span>
      {COMPANIES_LOOKS.map((l) => (
        <button
          key={l.id}
          type="button"
          role="radio"
          aria-checked={look === l.id}
          className="inv-tone-option"
          onClick={() => onChange(l.id)}
        >
          <span className="inv-tone-swatch" style={{ background: l.swatch }} aria-hidden="true" />
          {l.label}
        </button>
      ))}
    </div>
  )
}
