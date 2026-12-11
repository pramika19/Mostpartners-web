// Band under the Founders, Companies and Investors heroes
export default function IntroBand({ page, title, text, children }) {
  return (
    <section className={`inv-intro inv-intro--${page}`}>
      <div className="container">
        <h2 data-reveal>{title}</h2>
        <p data-reveal style={{ '--d': '0.12s' }}>{text}</p>
      </div>
      {children}
    </section>
  )
}
