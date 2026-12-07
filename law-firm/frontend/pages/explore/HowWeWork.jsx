import Timeline from '../../components/shared/Timeline.jsx'

// How we work, as used on the Founders page: the intro on the left, the steps as a timeline.
export default function HowWeWork({ audience, steps }) {
  return (
    <section className="section how">
      <div className="container who-grid">
        <div className="who-intro">
          <p className="eyebrow" data-reveal>— Our process —</p>
          <h2 className="h-display" data-reveal style={{ '--d': '0.1s' }}>
            How we work with <span className="grad-text">{audience}</span>
          </h2>
          <p className="lead" data-reveal style={{ '--d': '0.2s' }}>
            A clear, partner-led process, so you always know what happens next and why.
          </p>
        </div>
        <Timeline items={steps} />
      </div>
    </section>
  )
}
