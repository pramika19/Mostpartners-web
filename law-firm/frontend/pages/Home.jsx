import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import startHomeMotion from '../hooks/homeMotion.js'

// Markup follows the MOST Partners reference page. homeMotion.js owns the
// moving parts (trail, cards, reveals), so nothing here re-renders.

const IMG = `${import.meta.env.BASE_URL}images/`
const NB = ' ' // keeps the last two words of a line together

const ArrowRight = ({ width = '1.7' }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 10h10M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/* ---------- Hero ---------- */

const STATS = [
  { value: '200+', label: 'Funding rounds', copy: `From early-stage to growth rounds${NB}– navigating negotiations and getting deals${NB}closed.` },
  { value: '300+', label: 'Businesses advised', copy: `From company formation to international expansion and${NB}exits.` },
  { value: '20+', label: 'Years of experience', copy: `Combining transactional experience with legal and strategic judgment to help make informed decisions about funding, growth and${NB}exit.` },
  { value: 'Europe · US · UK', word: true, label: 'Cross-border practice', copy: `Multijurisdictional experience supporting and advising on venture, commercial and M&A transactions across${NB}markets.` },
]

function Hero() {
  return (
    <>
      <section className="h-hero" aria-labelledby="hero-title">
        <div className="hero-media" aria-hidden="true">
          <picture>
            <source media="(max-width: 767px) and (orientation: portrait)" srcSet={`${IMG}hero-mobile.webp`} width="939" height="1675" />
            <img className="hero-bg" src={`${IMG}background.webp`} width="2496" height="1696" alt="" fetchPriority="high" decoding="async" />
          </picture>
          <div className="hero-wash" />
          <div className="hero-vignette" />
          <div className="hero-noise" />
        </div>
        <div className="hero-glow" aria-hidden="true">
          <span className="hero-glow__sun" />
          <span className="hero-glow__haze" />
        </div>
        <div className="hero-ridges" aria-hidden="true">
          <div className="hero-climbers-sun" aria-hidden="true" />
          <img className="hero-ridges__img" src={`${IMG}gora-bez-tla-2000px.svg`} width="2000" height="850" alt="" fetchPriority="high" decoding="async" />
          <div className="hero-climbers" aria-hidden="true">
            <img className="hero-climbers__img" src={`${IMG}climbers.svg`} width="178" height="150" alt="" decoding="async" />
          </div>
        </div>
        <div className="h-hero-content">
          <p className="h-eyebrow reveal">let’s make the most at every stage</p>
          <h1 className="h-hero-title reveal" id="hero-title">
            Your Legal Partner
            <span>for Growth, Funding,</span>
            <span>and Global Expansion.</span>
          </h1>
          <p className="hero-tagline reveal">Partners in shaping the way{NB}ahead.</p>
          <a className="primary-cta h-btn reveal" href="#for-you">
            <span>choose your path</span>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M6 12l4 4 4-4" /></svg>
          </a>
        </div>
        <div className="h-hero-stats" role="group" aria-label="Highlights">
          {STATS.map((s) => (
            <div key={s.label} className="hero-stat">
              <strong className={s.word ? 'hero-stat__word' : undefined}>{s.value}</strong>
              <span>{s.label}</span>
              <p className="hero-stat__copy">{s.copy}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="ridge-edge" aria-hidden="true">
        <svg className="ridge-edge__leaders" viewBox="0 0 2000 100" preserveAspectRatio="none" aria-hidden="true" />
      </div>
      <svg className="hero-trail" viewBox="0 0 2000 850" preserveAspectRatio="none" aria-hidden="true">
        <path className="hero-trail__path" d="" />
        <g className="hero-trail__leaders" />
      </svg>
      <div className="hero-trail-points" aria-hidden="true" />
      <div className="hero-trail-labels" aria-hidden="true" />
    </>
  )
}

/* ---------- Who we are ---------- */

const RAIL = [
  { name: 'Our approach', copy: `We use legal expertise and strategic judgment to improve business outcomes${NB}– helping you make better decisions, protect deal economics, manage downside risk and avoid unnecessary${NB}complexity.` },
  { name: 'Our experience', copy: `We accompany our clients through every stage of growth from early decisions to cross-border deals${NB}– supporting their day-to-day business operations, funding rounds, international expansion and complex commercial and M&A transactions.` },
  { name: 'Our commitment', copy: `Your business will evolve${NB}– and so will our support. We are committed to helping you make informed decisions and achieve better business outcomes${NB}– wherever your next step takes${NB}you.` },
]

function WhoWeAre() {
  return (
    <section className="whoweare" aria-labelledby="whoweare-title">
      <div className="whoweare__intro">
        <div className="whoweare__bg" aria-hidden="true">
          <img src={`${IMG}arch-band-facade.webp`} width="1800" height="900" alt="" loading="lazy" decoding="async" />
          <div className="whoweare__wash" />
        </div>
        <header className="whoweare__head" data-h-reveal="">
          <p className="whoweare__eyebrow">— who we are —</p>
          <h2 className="whoweare__title" id="whoweare-title">A Law Firm Built for Tech, Venture, and Cross-Border{NB}Growth.</h2>
          <div className="whoweare__lede">
            <p>At MOST, we work alongside founders, companies and investors as long-term partners in law and business{NB}– making deals happen, avoiding costly mistakes and unlocking opportunities across{NB}markets.</p>
          </div>
        </header>
      </div>
      <ol className="ex-rail">
        {RAIL.map((r, i) => (
          <li key={r.name} className="ex-rail__step io-reveal">
            <span className="ex-rail__node" aria-hidden="true" />
            <div className="ex-rail__body">
              <p className="ex-rail__num">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="ex-rail__name">{r.name}</h3>
              <p className="ex-rail__copy">{r.copy}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ---------- Three routes ---------- */

const chartGrid = (rgb) => (
  <>
    <line x1="20" y1="100" x2="180" y2="100" stroke={`rgba(${rgb},0.18)`} strokeWidth="1" />
    <line x1="20" y1="60" x2="180" y2="60" stroke={`rgba(${rgb},0.12)`} strokeWidth="1" strokeDasharray="2 3" />
    <line x1="20" y1="20" x2="180" y2="20" stroke={`rgba(${rgb},0.1)`} strokeWidth="1" strokeDasharray="2 3" />
  </>
)

const ROUTES = [
  {
    key: 'founders',
    name: 'Founders',
    hint: `Starting, building and${NB}growing`,
    copy: `We accompany you as your legal and strategic partner through every stage of building your business${NB}– from formation and hiring to funding, expansion and${NB}exit.`,
    points: [
      `Form your company and set up your cap${NB}table`,
      `Raise funding and negotiate terms that protect the real${NB}value`,
      `Hire and incentivise the team (employment, contractors,${NB}ESOPs)`,
      `Protect your IP, technology, and${NB}product`,
    ],
    cta: 'explore as a founder',
    chart: (
      <>
        {chartGrid('209,126,95')}
        <path d="M20 100 C 60 100, 80 60, 110 50 S 160 20, 180 10" stroke="#D17E5F" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="20" cy="100" r="4" fill="#D17E5F" />
        <circle cx="180" cy="10" r="5" fill="#D17E5F" />
      </>
    ),
  },
  {
    key: 'companies',
    name: 'Companies',
    hint: `Scaling and expanding with${NB}confidence`,
    copy: `From day-to-day operations and commercial contracts to cross-border transactions and complex deals${NB}– we support your next stage of growth, helping you scale operations, evolve your business structure and enter new${NB}markets.`,
    points: [
      `Build legal foundations for day-to-day operations and${NB}growth`,
      'Raise capital with clear, investor-aligned terms and documentation',
      'Manage employment, contractors and incentive plans (ESOPs/VSOPs)',
      `Navigate cross-border${NB}expansion`,
    ],
    cta: 'explore as a company',
    chart: (
      <>
        {chartGrid('171,142,130')}
        <path d="M20 60 L 180 60" stroke="#AB8E82" strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x="16" y="56" width="8" height="8" fill="#AB8E82" />
        <rect x="96" y="56" width="8" height="8" fill="rgba(171,142,130,0.7)" />
        <rect x="176" y="56" width="8" height="8" fill="#AB8E82" />
      </>
    ),
  },
  {
    key: 'investors',
    name: 'Investors',
    hint: `Investing across borders and turning investments into lasting${NB}values`,
    copy: `We structure, negotiate and close deals so you can focus on sourcing opportunities and building your${NB}portfolio.`,
    points: [
      `Structure deals with future growth and exit in${NB}mind`,
      `Negotiate balanced, investor-aligned${NB}terms`,
      `Identify material risks through focused due${NB}diligence`,
      `Close investments across jurisdictions and time${NB}zones`,
    ],
    cta: 'explore as an investor',
    chart: (
      <>
        {chartGrid('91,122,176')}
        <path d="M20 100 L 70 100 L 100 70 L 130 70 L 160 30 L 180 30" stroke="#5B7AB0" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M100 70 L 120 50" stroke="rgba(91,122,176,0.5)" strokeWidth="1" fill="none" strokeDasharray="2 3" />
        <circle cx="20" cy="100" r="3" fill="#5B7AB0" />
        <circle cx="180" cy="30" r="5" fill="#5B7AB0" />
      </>
    ),
  },
]

function ThreeRoutes() {
  return (
    <section className="audience-intro" id="for-you" aria-labelledby="audience-intro-title">
      <div className="audience-intro__trail-edge audience-intro__trail-edge--bottom" aria-hidden="true">
        <span className="has-trail__dot audience-intro__edge-dot" data-h-reveal="" />
      </div>
      <div className="audience-intro__grid" data-audience-triptych="">
        <header className="audience-intro__head">
          <p className="audience-intro__eyebrow">— for every stage —</p>
          <h2 className="audience-intro__title" id="audience-intro-title">
            Three Routes.<br />
            <span className="audience-intro__title-one">One</span>
            <br />Partner.
          </h2>
          <p className="audience-intro__lede">
            Different priorities, different stages{NB}– support shaped around your goals and the same long-term partnership in law and{NB}business.
          </p>
        </header>
        {ROUTES.map((r, i) => (
          <div key={r.key} className={`audience-col audience-col--${r.key}`}>
            <div className="audience-col__connector" aria-hidden="true">
              <span className="audience-col__trail-marker" />
              <span className="audience-col__card-marker" />
            </div>
            {/* Founders starts open, as in the reference */}
            <article className={`preview preview--${r.key}${i === 0 ? ' is-expanded' : ''}`} data-audience-card="">
              <div className="preview__chart" aria-hidden="true">
                <svg className="preview__route" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet">{r.chart}</svg>
              </div>
              <header className="preview__head">
                <span className="preview__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="preview__name" id={`route-${r.key}`}>{r.name}</h3>
                <p className="preview__hint">{r.hint}</p>
              </header>
              <button className="preview__toggle" type="button" aria-describedby={`route-${r.key}`} aria-expanded={i === 0 ? 'true' : 'false'} data-audience-toggle="">
                <span className="preview__toggle-label">{i === 0 ? 'show less' : 'read more'}</span>
                <span className="preview__toggle-icon" aria-hidden="true" />
              </button>
              <div className="preview__body">
                <div className="preview__copy">
                  <p>{r.copy}</p>
                </div>
                <ul className="preview__list">
                  {r.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <Link className="preview__cta" to={`/${r.key}`}>
                  <span>{r.cta}</span>
                  <ArrowRight width="1.6" />
                </Link>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Our expertise ---------- */

const AREAS = [
  {
    icon: 'company-setup', name: 'Company setup and structuring', cta: 'Let’s start',
    desc: `Starting a company? Planning a cap table? Expanding your${NB}group?`,
    points: [`Company incorporation (local and${NB}international)`, `Founders’${NB}agreements`, `Cap${NB}tables`, `Group structuring and${NB}reorganisation`, 'Legal frameworks for operational scalability and investor-readiness'],
  },
  {
    icon: 'hiring', name: 'Hiring and incentive programs', cta: 'Let’s hire',
    desc: `Hiring employees or contractors? Engaging advisors? Setting up an${NB}ESOP?`,
    points: [`Employment${NB}contracts`, `Services and consultancy${NB}agreements`, `Advisory${NB}agreements`, `ESOP and VSOP${NB}programs`],
  },
  {
    icon: 'fundraising', name: `Fundraising, VC and${NB}M&A`, cta: 'Let’s fund',
    desc: `From term sheets to closing. Raising capital? Considering an exit? Buying or selling a${NB}business?`,
    points: [`Term${NB}sheets`, `SAFEs and convertible investment${NB}agreements`, `Equity rounds (Pre-Seed, Seed, Series A to Series B+) and investment${NB}agreements`, `Debt structuring (venture debt, loans and credit${NB}facilities)`, `Shareholders’${NB}agreements`, `Share purchase agreements${NB}(SPAs)`, 'Due diligence (buy-side and sell-side)', `Asset${NB}deals`],
  },
  {
    icon: 'contracts', name: 'Commercial contracts and operations', cta: 'Let’s sign',
    desc: `Negotiating commercial agreements? Launching a product or platform? Entering a partnership? Structuring day-to-day${NB}operations?`,
    points: [`Day-to-day corporate affairs and${NB}governance`, `Supplier and services${NB}agreements`, `Commercial${NB}contracts`, `Terms of use and user-facing${NB}documentation`, `Go-to-market legal${NB}support`, `Strategic partnerships and joint${NB}ventures`],
  },
  {
    icon: 'ip', name: 'IP protection', cta: 'Let’s create',
    desc: `Who owns IP? Working with developers or contractors? Licensing technology to clients? Protecting confidential${NB}information?`,
    points: [`IP ownership and structuring (founders, employees and${NB}contractors)`, `IP assignment agreements (employees, contractors and${NB}consultants)`, `Software and technology licensing${NB}agreements`, `NDAs and confidentiality${NB}agreements`, `IP protection in commercial and investment${NB}transactions`],
  },
  {
    icon: 'global', name: 'Global expansion', cta: 'Let’s expand',
    desc: `Entering a new market? Setting up a foreign subsidiary? Considering a US or UK flip? Running a business across${NB}borders?`,
    points: [`International corporate structuring and market${NB}entry`, `Foreign subsidiaries and holding${NB}structures`, `US and UK flips and corporate${NB}reorganisations`, `Cross-border contracts and risk${NB}allocation`, `Legal frameworks for international${NB}operations`],
  },
]

function Expertise() {
  return (
    <section className="home-expertise" id="expertise" aria-labelledby="home-expertise-title">
      <div className="home-expertise__inner">
        <div className="home-expertise__copy">
          <p className="home-expertise__eyebrow">— what we do —</p>
          <h2 className="home-expertise__title" id="home-expertise-title">Our Expertise Behind Your Next{NB}Move</h2>
          <div className="home-expertise__lede">
            <p>Through our expertise we seamlessly integrate legal considerations into business strategies and operations, protect what is being built, execute transactions effectively and help navigate the many aspects of running a{NB}business.</p>
          </div>
        </div>
        {/* One shared panel opens under the row of the chosen card (homeMotion.js
            moves it); on phones each card opens its own list instead. */}
        <ul className="home-expertise__list" data-draw-group="" data-hx-catalogue="">
          {AREAS.map((a, i) => (
            <li key={a.icon} className="home-expertise__item" data-hx-card={i}>
              <span className="home-expertise__art" aria-hidden="true">
                <img className="ex-icon ex-icon--img" src={`${IMG}icons/${a.icon}.png`} width="337" height="158" alt="" loading="lazy" decoding="async" />
              </span>
              <span className="home-expertise__name" id={`hx-name-${i + 1}`}>{a.name}</span>
              <span className="home-expertise__desc">{a.desc}</span>
              <button
                type="button"
                className="home-expertise__cta link-arrow"
                aria-expanded="false"
                aria-controls={`hx-points-${i + 1}`}
                aria-describedby={`hx-name-${i + 1}`}
              >
                <span>{a.cta}</span>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 13.5 13.5 6.5M7.5 6.5h6v6" /></svg>
              </button>
              <div className="hx-points" id={`hx-points-${i + 1}`} role="region" aria-labelledby={`hx-name-${i + 1}`}>
                <div className="hx-points__inner">
                  <ul className="hx-list">
                    {a.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </div>
            </li>
          ))}
          <li className="hx-panel" id="hx-panel" aria-hidden="true">
            <span className="hx-panel__link" aria-hidden="true" />
            <div className="hx-panel__frame" role="region" aria-labelledby="hx-panel-title">
              <div className="hx-panel__body">
                <div className="hx-panel__head">
                  <p className="hx-panel__count"><span data-hx-count="">01</span> / {String(AREAS.length).padStart(2, '0')}</p>
                  <h3 className="hx-panel__title" id="hx-panel-title" data-hx-title="" />
                  <Link className="hx-panel__contact link-arrow" to="/contact">
                    <span>Talk to us</span>
                    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 13.5 13.5 6.5M7.5 6.5h6v6" /></svg>
                  </Link>
                </div>
                <div className="hx-panel__points" data-hx-points="" />
                <button type="button" className="hx-panel__close" aria-label="Close details">
                  <span aria-hidden="true" />
                </button>
                <div className="hx-panel__nav">
                  <button type="button" className="hx-panel__step hx-panel__step--prev" data-hx-step="-1">
                    <span className="hx-panel__step-dir" aria-hidden="true">←</span>
                    <span className="hx-panel__step-label"><span className="sr-only">Previous service: </span><span data-hx-step-name="" /></span>
                  </button>
                  <button type="button" className="hx-panel__step hx-panel__step--next" data-hx-step="1">
                    <span className="hx-panel__step-label"><span className="sr-only">Next service: </span><span data-hx-step-name="" /></span>
                    <span className="hx-panel__step-dir" aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </li>
        </ul>
        {/* shown only with ?excta=next or ?excta=most */}
        <Link className="home-expertise__next primary-cta h-btn" to="/contact">
          <span className="home-expertise__next-a">What’s your next move?</span>
          <span className="home-expertise__next-b">Making the most of your next move</span>
          <ArrowRight />
        </Link>
      </div>
    </section>
  )
}

/* ---------- Clients ---------- */

// Logo files go in public/images/clients/; until then each mark shows its name
const CLIENTS = [
  { name: 'Kogito Ventures' },
  { name: 'Digital Forms' },
  { name: 'Doctor.One' },
  { name: 'Fluence Technology' },
  { name: 'Juo' },
  { name: 'Jutro Medical' },
  { name: 'Prelint' },
  { name: 'readyM' },
]

// The second copy only completes the loop, so screen readers skip it
function ClientTrack({ copy = false }) {
  return (
    <ul className="clients__track" aria-label={copy ? undefined : 'Selected clients'} aria-hidden={copy ? 'true' : undefined}>
      {CLIENTS.map((c) => (
        <li key={c.name} className="clients__mark">
          {c.logo
            ? <img src={`${IMG}clients/${c.logo}`} alt={copy ? '' : c.name} width={c.width} height={c.height} loading="lazy" decoding="async" />
            : <span className="clients__name">{c.name}</span>}
        </li>
      ))}
    </ul>
  )
}

function Clients() {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <header className="clients__head" data-h-reveal="">
        <p className="clients__eyebrow">— who we work with —</p>
        <h2 className="clients__title" id="clients-title">What Matters{NB}Most</h2>
        <p className="clients__lede">Founders, growing companies, and funds across Europe, the US, and the{NB}UK.</p>
      </header>
      <div className="clients__viewport">
        <ClientTrack />
        <ClientTrack copy />
      </div>
    </section>
  )
}

/* ---------- Closing call to action ---------- */

function Grow() {
  return (
    <section className="aud-grow" aria-labelledby="aud-grow-title">
      <div className="aud-grow__inner">
        <h2 className="aud-grow__title" id="aud-grow-title">
          <span className="aud-grow__line">Want to unlock business</span>{' '}
          <span className="aud-grow__line">potential built for growth?</span>
        </h2>
        <Link className="aud-grow__btn h-btn btn--solid" to="/contact">
          <span>Partner with us</span>
          <ArrowRight />
        </Link>
      </div>
      <div className="footer-ridge" aria-hidden="true">
        <img className="footer-ridge__bg" src={`${IMG}background.webp`} width="2496" height="1696" alt="" loading="lazy" decoding="async" />
        <img className="footer-ridge__overlay" src={`${IMG}footer.svg`} width="1440" height="437" alt="" loading="lazy" decoding="async" />
      </div>
    </section>
  )
}

export default function Home() {
  useEffect(() => startHomeMotion(), [])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <main id="main" className="page--home" tabIndex={-1}>
        <Hero />
        <WhoWeAre />
        <ThreeRoutes />
        <Expertise />
        <Clients />
        <Grow />
      </main>
    </>
  )
}
