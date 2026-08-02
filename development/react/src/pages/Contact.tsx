// (styles/pages/contact.css is imported once, globally, via src/index.css)
// Verbatim port of design/html/contact.html's hero + "Get in Touch" section.
// Content strings are taken character-for-character from the source HTML — do not
// reword. Header/nav and Footer are rendered globally by Layout — this component owns
// only the hero through the contact section, as direct children of <main> (no wrapper
// divs between the hero and the section that follows it — see App.tsx HAZARD 3).
// NOTE: the source contact.html has NO final-cta section after "Get in Touch" — the
// footer follows directly. Do not invent one.
// NOTE: this is a STATIC BENCHMARK — the form has no backend. No submit handler is
// wired here, matching the source's plain, unhandled <form>.

import Reveal from '../components/Reveal';

export default function Contact() {
  return (
    <main className="page-contact">
      {/* ============ HERO — "THE SWEEP" (wave A) ============ */}
      <section className="hero hero-wave-a hero-wc-contact" data-rp="contact-hero">
        <div className="hero-wave-a-media">
          <img
            src="/assets/hero-contact-lab-bench-pexels-9574327.jpg"
            alt="The Colorado Skin Pathology laboratory bench with its instrumentation"
          />
        </div>

        {/* WAVE 1 — desktop sweep (cubic beziers only: the wave STAYS CURVED) */}
        <svg className="hero-wave-a-mask hero-wave-a-mask--desk" viewBox="0 0 1440 880" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="wave-white" d="M-80,-60 H650 C650,80 806,148 818,300 C830,436 742,486 716,606 C700,706 674,792 668,940 H-80 Z" />
          <path className="wave-echo" d="M668,-60 C668,76 824,150 836,302 C848,438 760,490 734,608 C718,708 692,794 686,940" />
          <path className="wave-band" d="M-80,806 C60,808 260,748 470,754 C700,760 860,696 1080,684 C1260,675 1360,700 1520,730 L1520,940 L-80,940 Z" />
        </svg>

        {/* WAVE 1 — stacked (<=1000px): the photo banner's bottom edge is the wave */}
        <svg className="hero-wave-a-mask hero-wave-a-mask--stack" viewBox="0 0 390 380" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="wave-white" d="M-20,268 C70,300 150,338 220,330 C290,322 330,282 410,292 L410,1600 L-20,1600 Z" />
          <path className="wave-echo" d="M-20,254 C70,286 150,324 220,316 C290,308 330,268 410,278" />
        </svg>

        <div className="container">
          <div className="hero-wave-a-copy">
            <span className="eyebrow">Contact Colorado Skin Pathology</span>
            <h1>Let's Build a Better Pathology Partnership</h1>
            <p className="lede">
              Whether you're looking for a specialized dermatopathology laboratory, have questions about our
              services, or are exploring a new diagnostic partner, we're here to help. Connect with our team to
              learn how Colorado Skin Pathology can support your practice with responsive collaboration and
              dependable diagnostic services.
            </p>
          </div>
        </div>
      </section>

      {/* ============ GET IN TOUCH: FORM + NAP + MAP ============ */}
      <section className="section bg-cloud" id="contact-form" data-rp="contact-form">
        <div className="container">
          <Reveal className="section-head left">
            <h2>Get in Touch</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)', maxWidth: '700px', marginBottom: 0 }}>
              Have questions about our laboratory services or are interested in partnering with Colorado Skin
              Pathology? Complete the form below, and let's start the conversation.
            </p>
          </Reveal>

          <div className="contact-grid">
            <Reveal className="contact-card">
              <form>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="cf-name">Full Name</label>
                    <input type="text" id="cf-name" name="name" autoComplete="name" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="cf-email">Email Address</label>
                    <input type="email" id="cf-email" name="email" autoComplete="email" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="cf-phone">Phone Number</label>
                    <input type="tel" id="cf-phone" name="phone" autoComplete="tel" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="cf-request-type">Request Type</label>
                    {/* Request-type options are PENDING CLIENT CONFIRMATION per
                        content/contact.md ("request-type options TBD ... confirm
                        request-type options with client"). Placeholder only. Do not
                        invent options. */}
                    <select id="cf-request-type" name="request-type" defaultValue="">
                      <option value="" disabled>
                        Select a request type
                      </option>
                    </select>
                  </div>
                  <div className="form-field full">
                    <label htmlFor="cf-message">Message</label>
                    <textarea id="cf-message" name="message"></textarea>
                  </div>
                </div>
                <button type="submit" className="btn btn-gradient">
                  Send Message
                </button>
              </form>
            </Reveal>

            <Reveal>
              <div className="nap-card">
                <h3 className="nap-title">Colorado Skin Pathology</h3>
                <div className="nap-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx={12} cy={10} r={3} />
                  </svg>
                  <p>
                    206 W County Line Road, Suite 245
                    <br />
                    Highlands Ranch, CO 80129
                  </p>
                </div>
                <div className="nap-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <p>
                    <a href="tel:+13035587090">Phone: 303.558.7090</a>
                    <br />
                    Fax: 303.997.2115
                  </p>
                </div>
                <div className="nap-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <rect x={2} y={4} width={20} height={16} rx={2} />
                    <path d="M22 6l-10 7L2 6" />
                  </svg>
                  <p>
                    <a href="mailto:lab@coskinpath.com">lab@coskinpath.com</a>
                  </p>
                </div>
                <a href="https://csp.ligolab.com:5001/LigoLabServer/connect/login" className="btn btn-theme btn-sm">
                  Physician Portal
                </a>
              </div>

              <div className="map-frame">
                <iframe
                  src="https://maps.google.com/maps?q=206%20W%20County%20Line%20Road%2C%20Suite%20245%2C%20Highlands%20Ranch%2C%20CO%2080129&output=embed"
                  title="Map to Colorado Skin Pathology, 206 W County Line Road, Suite 245, Highlands Ranch, CO 80129"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                ></iframe>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
