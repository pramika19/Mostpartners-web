import { useEffect, useRef } from 'react'
import startAudienceMotion from '../hooks/audienceMotion.js'

const EMAIL = 'bemost@mostpartners.com'
const IMG = `${import.meta.env.BASE_URL}images/`
const ART = {
  '--ct-photo': `url("${IMG}background.webp")`,
  '--ct-photo-1920': `url("${IMG}background-1920.webp")`,
  '--ct-arch': `url("${IMG}hww-companies-areas.webp")`,
}

// Audience choice sent with the enquiry (optional); icons drawn on a 28 x 28 grid
const AUDIENCES = [
  { name: 'Founders', icon: <><path d="M3 19 10 5l5 9 3-5 7 10H3Z" /><path d="m7 11 3 3 3-3" /></> },
  { name: 'Companies', icon: <path d="M3 23V9h6V3h9v20M9 23V9m9 3h7v11H3M12 7h3m-3 4h3m-3 4h3m-3 4h3M5.5 13h1m-1 4h1M21 16h1m-1 4h1" /> },
  { name: 'Investors', icon: <><rect x="3" y="15" width="5" height="8" /><rect x="11" y="9" width="5" height="14" /><rect x="19" y="3" width="5" height="20" /></> },
]

// Stars: x, y, size, alpha, duration, delay
const STARS = [
  [6.7, 10.1, 1, 0.62, 3.4, -0.4], [16.9, 14.8, 1.15, 0.42, 5.1, -3.2], [27.4, 9.9, 0.9, 0.5, 4.3, -1.6],
  [37.1, 17.2, 1.25, 0.44, 6.2, -4.8], [49.6, 10.3, 0.95, 0.58, 3.8, -2.1], [63.9, 14.6, 1.05, 0.38, 5.6, -0.9],
  [78.3, 10.2, 0.95, 0.54, 4.8, -3.7], [92.1, 15.3, 1.1, 0.34, 6.8, -5.4], [8.8, 30.1, 0.95, 0.48, 5.3, -2.7],
  [20.7, 41.4, 1.2, 0.36, 4.1, -1.1], [35.6, 30.2, 0.85, 0.45, 6.4, -4.2], [54.3, 34.1, 1.35, 0.42, 3.9, -2.9],
  [66.4, 44.6, 0.9, 0.38, 5.8, -0.6], [82.7, 30.1, 0.95, 0.5, 4.6, -3.4], [94.6, 40.2, 1.15, 0.34, 6.1, -1.9],
  [13.2, 22.6, 0.8, 0.4, 4.9, -4.5], [31.8, 4.9, 0.75, 0.36, 5.7, -2.3], [44.9, 24.4, 1, 0.32, 3.6, -0.8],
  [58.7, 6.3, 0.78, 0.34, 6.6, -5.2], [73.2, 25.9, 1, 0.3, 4.4, -1.4], [88.4, 6.7, 0.8, 0.42, 5.9, -3.9],
]
const starStyle = ([x, y, s, a, d, delay]) => ({
  '--x': `${x}%`, '--y': `${y}%`, '--s': s, '--a': a, '--d': `${d}s`, '--delay': `${delay}s`,
})

// Reveal [data-reveal] blocks once in view
function setupReveal() {
  const pending = new Set(document.querySelectorAll('.contact-page [data-reveal]'))
  if (!pending.size) return () => {}
  if (!('IntersectionObserver' in window)) {
    pending.forEach((el) => el.classList.add('is-visible'))
    return () => {}
  }
  const compact = window.matchMedia('(max-width: 1023px)')
  let io = null
  const observe = () => {
    io?.disconnect()
    if (!pending.size) return
    io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.classList.add('is-visible')
        pending.delete(e.target)
        io.unobserve(e.target)
      }),
      compact.matches ? { threshold: 0, rootMargin: '0px 0px -12% 0px' } : { threshold: 0.18 },
    )
    pending.forEach((el) => io.observe(el))
  }
  observe()
  compact.addEventListener('change', observe)
  return () => {
    io?.disconnect()
    compact.removeEventListener('change', observe)
  }
}

// Contact form: validation, honeypot, endpoint or mailto fallback
function setupForm(form) {
  const status = form.querySelector('.contact-form__status')
  const submit = form.querySelector('button[type="submit"]')
  const trap = form.querySelector('input[name="company"]')
  const mailto = (form.dataset.mailto || '').trim()
  const label = submit ? submit.textContent : 'Submit'
  const endpoint = () => (form.dataset.endpoint || '').trim()

  const say = (text, kind) => {
    if (!status) return
    status.textContent = text
    status.hidden = false
    status.classList.toggle('is-error', kind === 'error')
    status.focus()
  }
  const fields = () => {
    const data = new FormData(form)
    data.delete('company')
    data.delete('consent')
    return data
  }
  const openMail = () => {
    const data = fields()
    const body = [`Reaching out as: ${data.get('audience') || 'General enquiry'}`, `Name: ${data.get('name') || ''}`, `Email: ${data.get('email') || ''}`, `Phone: ${data.get('phone') || ''}`, '', data.get('message') || ''].join('\n')
    window.location.href = `mailto:${mailto}?subject=${encodeURIComponent('Enquiry from mostpartners.com')}&body=${encodeURIComponent(body)}`
    say(`Your mail app should be opening with the message ready to send. If nothing happens, write to ${mailto} directly.`)
  }

  const onInvalid = (e) => {
    if (e.target !== trap) e.target.setAttribute('aria-invalid', 'true')
  }
  const onInput = (e) => {
    const el = e.target
    if (el.hasAttribute && el.hasAttribute('aria-invalid') && el.checkValidity()) el.removeAttribute('aria-invalid')
  }
  const onSubmit = async (e) => {
    e.preventDefault()
    if (trap && trap.value) {
      say('Thanks – your message is with us.')
      return
    }
    if (!form.reportValidity()) return
    const url = endpoint()
    if (!url) {
      openMail()
      return
    }
    if (submit) {
      submit.disabled = true
      submit.textContent = 'Sending…'
    }
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(fields())),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      form.reset()
      say('Thanks – your message is on the way. We will get back to you shortly.')
      if (submit) submit.textContent = 'Sent'
    } catch {
      if (submit) {
        submit.disabled = false
        submit.textContent = label
      }
      say(`That did not go through${mailto ? ` – please write to ${mailto} instead.` : '.'}`, 'error')
    }
  }

  // Audience is optional: a second click on the chosen option clears it
  let wasChecked = false
  const onAudienceDown = (e) => {
    const el = e.target.closest('.contact-audience__option')
    wasChecked = Boolean(el && el.querySelector('input').checked)
  }
  const onAudienceClick = (e) => {
    if (e.target.name !== 'audience' || !wasChecked || e.detail === 0) return
    e.target.checked = false
    wasChecked = false
  }

  form.addEventListener('pointerdown', onAudienceDown)
  form.addEventListener('click', onAudienceClick)
  form.addEventListener('invalid', onInvalid, true)
  form.addEventListener('input', onInput)
  form.addEventListener('submit', onSubmit)
  return () => {
    form.removeEventListener('pointerdown', onAudienceDown)
    form.removeEventListener('click', onAudienceClick)
    form.removeEventListener('invalid', onInvalid, true)
    form.removeEventListener('input', onInput)
    form.removeEventListener('submit', onSubmit)
  }
}

export default function Contact() {
  const formRef = useRef(null)

  useEffect(() => {
    const stopMotion = startAudienceMotion()
    const stopReveal = setupReveal()
    const stopForm = setupForm(formRef.current)
    return () => {
      stopMotion()
      stopReveal()
      stopForm()
    }
  }, [])

  return (
    <>
      <main id="main" tabIndex={-1} className="contact-page" style={ART}>
        {/* Contact hero */}
        <section className="page-hero page-hero--contact" aria-labelledby="page-hero-title">
          <div className="soon-scene" aria-hidden="true">
            <div className="soon-scene__photo" />
            <div className="soon-scene__sun" />
            <div className="soon-scene__aurora soon-scene__aurora--one" />
            <div className="soon-scene__aurora soon-scene__aurora--two" />
            <div className="soon-scene__stars">
              {STARS.map((star, i) => <span key={i} style={starStyle(star)} />)}
            </div>
            <img className="soon-scene__overlay" src={`${IMG}soon-overlay.svg`} width="1920" height="1080" alt="" decoding="async" />
            <img className="soon-scene__mountains" src={`${IMG}soon-mountains.svg`} width="1443" height="658" alt="" decoding="async" />
          </div>
          <span className="contact-rail" aria-hidden="true" />
          <div className="page-hero__content">
            <p className="page-hero__eyebrow reveal">— contact us —</p>
            <h1 className="page-hero__title reveal" id="page-hero-title">
              Let’s Make the MOST<br />of Every{' '}Stage.
            </h1>
            <a className="page-hero__cta ct-btn reveal" href="#contact">
              <span>Let’s connect</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 4.5v11M5.5 11l4.5 4.5 4.5-4.5" />
              </svg>
            </a>
          </div>
        </section>

        {/* Contact section: intro + details | audience + form; empty data-endpoint = mailto fallback */}
        <section className="contact-band" id="contact" aria-labelledby="contact-band-title">
          <div className="contact-band__inner">
            <div className="contact-band__intro" data-reveal>
              <p className="contact-band__eyebrow"><span aria-hidden="true">—</span> let’s connect <span aria-hidden="true">—</span></p>
              <h2 className="contact-band__title" id="contact-band-title">
                Let’s <span>build</span>
                <br />
                what’s next.
              </h2>
              <p className="contact-band__lede">
                A short conversation is often the best place to start. Tell us where you are in your journey and how we can help.
              </p>
              <ul className="contact-channels" aria-label="Contact details">
                <li className="contact-channels__item">
                  <svg className="contact-channels__icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3.5 6h17v12h-17V6Zm.9.9 7.6 5.6 7.6-5.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="contact-channels__body">
                    <span className="contact-channels__label">Write a message</span>
                    <a className="contact-channels__value" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </span>
                </li>
                <li className="contact-channels__item">
                  <svg className="contact-channels__icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21s6.5-5.9 6.5-11.4A6.5 6.5 0 0 0 5.5 9.6C5.5 15.1 12 21 12 21Zm0-8.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="contact-channels__body">
                    <span className="contact-channels__label">Visit us</span>
                    <span className="contact-channels__value">Bracka 20, 00-028 Warsaw,{' '}Poland</span>
                  </span>
                </li>
              </ul>
              <a className="contact-social" href="#" aria-label="MOST Partners on LinkedIn">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M3 6h3v11H3V6Zm1.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM8 6h3v1.5c.5-1 1.6-1.7 3-1.7 2.2 0 3 1.4 3 3.8V17h-3v-6c0-1.4-.4-2-1.4-2-1 0-1.6.7-1.6 2v6H8V6Z" fill="currentColor" />
                </svg>
              </a>
            </div>
            <div className="contact-band__form" data-reveal style={{ '--reveal-delay': '120ms' }}>
              <noscript>
                <p className="contact-form__noscript">
                  Write to us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              </noscript>
              <form ref={formRef} className="contact-form" id="contact-form" data-endpoint="" data-mailto={EMAIL}>
                <fieldset className="contact-audience">
                  <legend className="contact-audience__legend">I’m reaching out as a…</legend>
                  <div className="contact-audience__options">
                    {AUDIENCES.map(({ name, icon }) => (
                      <label key={name} className={`contact-audience__option contact-audience__option--${name.toLowerCase()}`}>
                        <svg className="contact-audience__icon" viewBox="0 0 28 28" aria-hidden="true">{icon}</svg>
                        <input type="radio" name="audience" value={name} />
                        <span className="contact-audience__name">{name}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="contact-form__row">
                  <p className="contact-form__field">
                    <label className="sr-only" htmlFor="cf-name">Your Name</label>
                    <input id="cf-name" type="text" name="name" placeholder="Your Name" required autoComplete="name" autoCapitalize="words" />
                  </p>
                  <p className="contact-form__field">
                    <label className="sr-only" htmlFor="cf-email">Email</label>
                    <input id="cf-email" type="email" name="email" placeholder="Email" required autoComplete="email" />
                  </p>
                </div>
                <p className="contact-form__field">
                  <label className="sr-only" htmlFor="cf-phone">Phone (optional)</label>
                  <input id="cf-phone" type="tel" name="phone" placeholder="Phone (optional)" autoComplete="tel" />
                </p>
                <p className="contact-form__field">
                  <label className="sr-only" htmlFor="cf-message">Message</label>
                  <textarea id="cf-message" name="message" placeholder="Message" rows="3" required />
                </p>
                <p className="contact-form__consent">
                  <input id="cf-consent" type="checkbox" name="consent" required />
                  <label htmlFor="cf-consent">
                    I agree that MOST Partners may process the data above in order to answer my enquiry. <a href="#">Privacy Policy</a>.
                  </label>
                </p>
                {/* Honeypot */}
                <p className="contact-form__trap" aria-hidden="true">
                  <label htmlFor="cf-company">Company</label>
                  <input id="cf-company" type="text" name="company" tabIndex={-1} autoComplete="off" />
                </p>
                <button className="contact-form__submit ct-btn btn--solid" type="submit">Contact us →</button>
                <p className="contact-form__status" hidden role="status" tabIndex={-1} />
              </form>
            </div>
          </div>
        </section>
        {/* Footer (same background as Home, without its CTA) */}
        <section className="aud-grow" aria-hidden="true">
          {/* Home's CTA kept invisible so the footer keeps Home's height and picture crop */}
          <div className="aud-grow__inner ct-grow-spacer">
            <p className="aud-grow__title">
              <span className="aud-grow__line">Want to unlock business</span>{' '}
              <span className="aud-grow__line">potential built for growth?</span>
            </p>
            <span className="aud-grow__btn h-btn btn--solid">
              <span>Partner with us</span>
              <svg viewBox="0 0 20 20" />
            </span>
          </div>
          <div className="footer-ridge" aria-hidden="true">
            <img className="footer-ridge__bg" src={`${IMG}background.webp`} width="2496" height="1696" alt="" loading="lazy" decoding="async" />
            <img className="footer-ridge__overlay" src={`${IMG}footer.svg`} width="1440" height="437" alt="" loading="lazy" decoding="async" />
          </div>
        </section>
      </main>
    </>
  )
}
