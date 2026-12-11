// Design switch pill (Companies and Investors heroes)
export default function ChoicePill({ className, label, aria, options, value, onChange }) {
  return (
    <div className={`inv-tone ${className}`} role="radiogroup" aria-label={aria}>
      <span className="inv-tone-label">{label}</span>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={value === o.id} className="inv-tone-option" onClick={() => onChange(o.id)}>
          <span className={o.swatchClass ? `inv-tone-swatch ${o.swatchClass}` : 'inv-tone-swatch'} style={o.swatch && { background: o.swatch }} aria-hidden="true" />
          {o.label}
        </button>
      ))}
    </div>
  )
}
