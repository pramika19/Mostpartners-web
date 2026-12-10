// Small switches for the Companies hero, stacked bottom-left. Choices are remembered in this browser.
//   Hero:      tan + beam, grey + grey panel, grey + waves, or tan + latte waves (localStorage "companies-look")
//   Mountains: dark grey or espresso (hero mountain and the band under it)               (localStorage "companies-mtn")
export const COMPANIES_LOOKS = [
  { id: 'tan', label: 'Tan', swatch: 'var(--co-hero-tan)' },
  { id: 'grey', label: 'Grey', swatch: 'var(--co-hero-grey)' },
  { id: 'waves', label: 'Grey waves', swatch: 'var(--co-hero-waves)' },
  { id: 'tan-waves', label: 'Tan waves', swatch: 'var(--co-hero-tan)' },
]
export const COMPANIES_MOUNTAINS = [
  { id: 'grey', label: 'Dark grey', swatch: 'var(--co-mtn-grey)' },
  { id: 'espresso', label: 'Espresso', swatch: 'var(--co-espresso)' },
]

function Pill({ label, aria, options, value, onChange }) {
  return (
    <div className="inv-tone co-look" role="radiogroup" aria-label={aria}>
      <span className="inv-tone-label">{label}</span>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={value === o.id} className="inv-tone-option" onClick={() => onChange(o.id)}>
          <span className="inv-tone-swatch" style={{ background: o.swatch }} aria-hidden="true" />
          {o.label}
        </button>
      ))}
    </div>
  )
}

export default function CompaniesLook({ look, onChange, mountain, onMountainChange }) {
  return (
    <div className="co-looks">
      <Pill label="Mountains" aria="Mountain colour" options={COMPANIES_MOUNTAINS} value={mountain} onChange={onMountainChange} />
      <Pill label="Hero" aria="Hero background" options={COMPANIES_LOOKS} value={look} onChange={onChange} />
    </div>
  )
}
