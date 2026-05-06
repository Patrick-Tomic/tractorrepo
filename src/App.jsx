import { useState } from 'react'
import './App.css'

const photos = []

const EMPTY = { name: '', phone: '', message: '' }

export default function App() {
  const [lightbox, setLightbox] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    // Sends to Formspree — swap in your form ID at formspree.io
    const res = await fetch('https://formspree.io/f/xzzbbgdo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(form),
    })
    if (res.ok) {
      setSubmitted(true)
      setForm(EMPTY)
    }
  }

  return (
    <div className="site">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: 'url(/hero.png)' }} />
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="hero-text">
            <h1>Reliable<br />Tractor Works</h1>
            <p className="hero-sub">Lake City &nbsp;·&nbsp; Licensed &amp; Insured</p>
            <a className="hero-cta" href="tel:4057887836">(405) 788-7836</a>
          </div>

          <div className="hero-inset-wrap">
            <img className="hero-inset" src="/heroB.png" alt="Tractor at work" />
          </div>
        </div>
      </section>

      {/* ── INFO BAR ── */}
      <section className="info-bar">
        <div className="info-bar-inner">

          <ul className="services-list">
            <li>Box Blade</li>
            <li>Brush Hog</li>
            <li>Grapple</li>
            <li>Loader Bucket</li>
            <li>Camper &amp; Trailer Moving</li>
            <li>5th Wheel · Gooseneck · Bumper Pull</li>
          </ul>

          <div className="info-divider" />

          <div className="brand-block">
            <span className="brand-name">Reliable<br />Tractor Works</span>
            <span className="brand-tag">Licensed &amp; Insured</span>
            <a className="brand-phone" href="tel:4057887836">(405) 788-7836</a>
          </div>

        </div>
      </section>

      {/* ── GALLERY ── */}
      {photos.length > 0 && (
        <section className="gallery-section">
          <h2>Our Work</h2>
          <div className="gallery-grid">
            {photos.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Work photo ${i + 1}`}
                onClick={() => setLightbox(src)}
              />
            ))}
          </div>
        </section>
      )}

      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Enlarged" />
        </div>
      )}

      {/* ── CONTACT ── */}
      <section className="contact-section">
        <div className="contact-inner">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>Ready to get started? Give us a call or send a message and we'll get back to you.</p>
            <a className="contact-phone" href="tel:4057887836">(405) 788-7836</a>
            <p className="contact-location">Lake City &nbsp;·&nbsp; Licensed &amp; Insured</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="contact-success">
                <span>✓</span>
                <p>Message sent! We'll be in touch soon.</p>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone or Email</label>
                    <input
                      id="phone"
                      name="phone"
                      type="text"
                      placeholder="Best way to reach you"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your project..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="form-submit">Send Message</button>
              </>
            )}
          </form>
        </div>
      </section>

      <footer>
        <p>&copy; {new Date().getFullYear()} Reliable Tractor Works &mdash; Lake City</p>
      </footer>
    </div>
  )
}
