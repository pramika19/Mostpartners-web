// A small switch for the Investors hero colours (2026-12-10). Remembered in this browser (localStorage "investors-palette").
//   blue:  the current hero, --inv-hero-bg with the white see-through roof
//   slate: the "Blue · smoky slate" palette: mist blue #C3CED8 highlights, dusty slate #98AABD background,
//          weathered steel #687E96 shadows, deep navy #313E59 for the hero mountain and the band under it
//          (search "INVESTORS SLATE HERO" in styles/investors.css)
export const INVESTOR_PALETTES = [
  { id: 'blue', label: 'Blue', swatch: 'var(--inv-hero-blue, #1C4587)' },
  { id: 'slate', label: 'Slate', swatch: 'var(--inv-slate-bg, #98AABD)' },
]

export default function InvestorPalette({ palette, onChange }) {
  return (
    <div className="inv-tone inv-palette" role="radiogroup" aria-label="Hero colours">
      <span className="inv-tone-label">Colour</span>
      {INVESTOR_PALETTES.map((p) => (
        <button key={p.id} type="button" role="radio" aria-checked={palette === p.id} className="inv-tone-option" onClick={() => onChange(p.id)}>
          <span className="inv-tone-swatch" style={{ background: p.swatch }} aria-hidden="true" />
          {p.label}
        </button>
      ))}
    </div>
  )
}
