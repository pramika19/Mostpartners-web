import { useState } from 'react'
import ExpertiseBlock from './ExpertiseBlock.jsx'
import ExpertiseWeb from './ExpertiseWeb.jsx'
import ExpertiseDome from './ExpertiseDome.jsx'

// Companies: "Our Expertise". Three designs of the same nine areas, picked with the switch under the intro
// (or ?xo=block|network|dome in the address): Block (tiles locking into one block), Network (a lattice that
// draws itself in) and Dome (a filled latte dome with the areas around its rim). Orbit and then Ripple were
// retired on 2026-12-09 in favour of Dome.
const AREAS = [
  { label: 'Equity and debt financing', text: 'Including pre-Seed, Seed, Series A/B/C and beyond, convertible instruments, SAFEs, and venture debt.' },
  { label: 'Commercial contracts', text: 'MSAs, licensing agreements, and strategic partnership arrangements.' },
  { label: 'Employment documentation', text: 'Contractor agreements, executive contracts, and ESOP design and implementation.' },
  { label: 'Product, platform, data, and privacy documentation' },
  { label: 'Group structuring', text: 'Reorganisations and adjusted set-ups for evolving business needs.' },
  { label: 'Corporate housekeeping and governance' },
  { label: 'International expansion and subsidiary setup' },
  { label: 'IP protection, licensing, and technology agreements' },
  { label: 'M&A, corporate transactions, and due diligence' },
]

const MODES = ['block', 'network', 'dome']
const MODE_NAMES = { block: 'Block', network: 'Network', dome: 'Dome' }

export default function ExpertiseOrbit() {
  const [mode, setMode] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('xo')
    return MODES.includes(q) ? q : 'block'
  })

  return (
    <section className="section expertise expertise--circles expertise--orbit" id="expertise">
      <div className="container">
        <div className="expertise-intro" data-reveal>
          <p className="eyebrow">— What we do —</p>
          <h2 className="h-display">Our <span className="grad-text">Expertise</span></h2>
          <p className="lead">Our work is designed to support opportunity, strengthen decisions, and enable sustainable success.</p>
          <div className="ipk-switch" role="group" aria-label="Expertise design">
            {MODES.map((m) => (
              <button key={m} type="button" aria-pressed={m === mode} onClick={() => setMode(m)}>{MODE_NAMES[m]}</button>
            ))}
          </div>
        </div>
      </div>

      {mode === 'block' && <ExpertiseBlock areas={AREAS} />}
      {mode === 'network' && <ExpertiseWeb areas={AREAS} />}
      {mode === 'dome' && <ExpertiseDome areas={AREAS} />}
    </section>
  )
}
