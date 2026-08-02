// (styles/pages/about.css is imported once, globally, via src/index.css)
// Verbatim port of design/html/about.html's <main> content. Content strings
// are taken character-for-character from the source HTML — do not reword.

import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

// The check icon inside every .icon-list item is identical.
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function About() {
  return (
    <main className="page-about">
      {/* ============ HERO — "THE SWEEP" (wave A) ============ */}
      <section className="hero hero-wave-a" data-rp="about-hero">
        <div className="hero-wave-a-media">
          <img
            src="/assets/hero-about-lab-team-pexels-9574399.jpg"
            alt="Two laboratory staff at work at the bench in the Colorado Skin Pathology laboratory"
          />
        </div>

        {/* WAVE 1 — desktop sweep */}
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
            <span className="eyebrow">About Colorado Skin Pathology</span>
            <h1>Dedicated to Specialized Dermatopathology</h1>
            <p className="lede">
              Colorado Skin Pathology is an independent dermatopathology laboratory in Highlands Ranch, Colorado,
              dedicated exclusively to the diagnosis of diseases of the skin, hair, and nails. We support
              dermatologists, surgeons, and referring physicians across the Denver metro and the Front Range.
            </p>
            <p>
              Every skin biopsy represents an important step in patient care. Our laboratory combines subspecialty
              expertise, advanced laboratory technology, and a collaborative approach to provide clinically meaningful
              pathology services that support informed diagnostic and treatment decisions.
            </p>
            <p>
              Whether evaluating routine specimens or more complex dermatologic conditions, Colorado Skin Pathology is
              committed to delivering dependable laboratory services while fostering strong partnerships with the
              healthcare providers we serve.
            </p>
          </div>
        </div>
      </section>

      {/* ============ FIRST SECTION: OUR APPROACH ============ */}
      <section className="section bg-cloud" data-rp="about-approach">
        <div className="container commitment-grid">
          <Reveal>
            <span className="eyebrow">Our Approach</span>
            <h2>Focused Expertise. Meaningful Collaboration.</h2>
            <p style={{ marginTop: 'var(--space-6)' }}>
              At Colorado Skin Pathology, we believe dermatopathology is more than the microscopic evaluation of
              tissue — it is an essential part of the clinical decision-making process. Our approach is built
              around supporting referring physicians through every stage of the diagnostic process.
            </p>
          </Reveal>
          <Reveal className="commitment-card">
            <h3 className="commitment-title">We do this by focusing on:</h3>
            <ul className="icon-list">
              <li>
                <CheckIcon />
                <span>
                  <strong>Specialized Dermatopathology</strong> — Dedicated exclusively to the diagnosis of
                  diseases affecting the skin, hair, and nails. No other organ system competes for bench time or
                  attention.
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  <strong>Clinical Collaboration</strong> — Integrating clinical information with microscopic
                  findings to support meaningful pathology interpretation, by physicians who understand the treatment
                  decisions downstream of the report.
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  <strong>Clear Communication</strong> — Referring providers work with a small, named physician
                  team rather than an anonymous national network.
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  <strong>Consistent Laboratory Standards</strong> — Following validated laboratory procedures
                  that support dependable diagnostic evaluation.
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ============ SECOND SECTION: OUR LABORATORY ============ */}
      <section className="section" data-rp="about-laboratory">
        <div className="container">
          <Reveal className="lab-row">
            <div className="spotlight-photo stainer-frame">
              <img
                src="/assets/Lab_Stainer_2019.jpg"
                alt="Leica Spectra Stainer, the first installed in Colorado, at Colorado Skin Pathology"
              />
            </div>
            <div className="spotlight-copy">
              <span className="eyebrow">Our Laboratory</span>
              <h2>Built on Precision and Consistency</h2>
              <p style={{ marginTop: 'var(--space-6)' }}>
                At Colorado Skin Pathology, our laboratory is equipped with advanced Leica and Milestone technology to
                support consistent tissue processing, slide preparation, and diagnostic evaluation. We were the first
                laboratory in Colorado to install the <strong>Leica Spectra Stainer</strong>, utilizing precision
                agitation technology to promote even reagent distribution and consistent tissue staining.
              </p>
              <p style={{ marginBottom: 0 }}>
                Our <strong>Leica Bond Max</strong> platform supports precise and efficient immunohistochemistry (IHC)
                staining, including multiplex antibody capabilities for selected applications. To maintain high
                laboratory standards, all special stains and immunohistochemistry antibody protocols are
                independently validated and verified before clinical use — not deployed on a vendor's default
                calibration.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ LABORATORY HIGHLIGHTS — CREDENTIAL PLAQUE ============ */}
      <section className="credential-band" data-rp="about-credential">
        <div className="container">
          <Reveal className="credential-plaque">
            <div className="credential-seal">
              <img src="/assets/CAP_Cert_Large.png" alt="CAP Accredited — College of American Pathologists" />
            </div>

            <div className="credential-body">
              <h2 className="credential-claim">Laboratory Highlights</h2>
              <hr className="credential-divider" />
              <ul className="icon-list plaque-list">
                <li>
                  <CheckIcon />
                  Advanced Leica & Milestone Systems
                </li>
                <li>
                  <CheckIcon />
                  First Leica Spectra Stainer Installation in Colorado
                </li>
                <li>
                  <CheckIcon />
                  Leica Bond Max for Immunohistochemistry (IHC)
                </li>
                <li>
                  <CheckIcon />
                  Independently Validated Special Stains & IHC Protocols
                </li>
                <li>
                  <CheckIcon />
                  CAP-Accredited Laboratory
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ THIRD SECTION: MEET OUR LEADERSHIP ============ */}
      <section className="section" data-rp="about-leadership">
        <div className="container">
          <Reveal className="section-head left">
            <h2>Meet Our Leadership</h2>
          </Reveal>

          <Reveal className="leadership-pair">
            <article className="leadership-card">
              <div className="leadership-photo-wrap">
                <div className="leadership-photo">
                  <img
                    src="/assets/HSillik-headshot.jpg"
                    alt="Dr. Hilary Sillik, MD, board-certified dermatopathologist at Colorado Skin Pathology"
                    style={{ objectPosition: '50% 15%' }}
                  />
                </div>
              </div>
              <h3>Dr. Hilary Sillik, MD</h3>
              <span className="physician-role">Board-Certified Dermatopathologist & Pathologist</span>
              <div className="leadership-bio">
                <p>
                  Dr. Hilary Sillik is board-certified in both dermatopathology and pathology. She earned her medical
                  degree and completed her residency in anatomic and clinical pathology at the{' '}
                  <strong>University of Colorado</strong>, where she developed a strong foundation in diagnostic
                  pathology.
                </p>
                <p>
                  She subsequently completed a <strong>Surgical Pathology Fellowship</strong> at{' '}
                  <strong>MD Anderson Cancer Center</strong>, followed by a{' '}
                  <strong>Dermatopathology Fellowship</strong> at the University of Colorado. During her fellowship,
                  she also began her academic career as a faculty member, contributing to medical education and
                  academic pathology.
                </p>
                <p>
                  Dr. Sillik later served as an attending pathologist at <strong>Denver Health</strong>, where she
                  spent six years actively involved in patient care, resident education, and research. Throughout her
                  career, she has remained committed to advancing dermatopathology through teaching, collaboration,
                  and continued professional development.
                </p>
                <p>
                  In recognition of her contributions to pathology, Dr. Sillik was named one of{' '}
                  <strong>
                    <em>5280</em> Magazine's Top Doctors in Pathology
                  </strong>
                  .
                </p>
              </div>
            </article>

            <article className="leadership-card">
              <div className="leadership-photo-wrap">
                <div className="leadership-photo">
                  <img
                    src="/assets/SSzabo-headshot.jpg"
                    alt="Dr. Sarolta K. Szabo, MD, Laboratory Director at Colorado Skin Pathology"
                    style={{ objectPosition: '50% 8%' }}
                  />
                </div>
              </div>
              <h3>Dr. Sarolta K. Szabo, MD</h3>
              <span className="physician-role">Laboratory Director</span>
              <div className="leadership-bio">
                <p>
                  Dr. Sarolta K. Szabo is a board-certified dermatologist and dermatologic surgeon — an unusual
                  background for a laboratory director, and a deliberate one. She has diagnosed and treated skin
                  disease directly, performed dermatologic surgery, and made the same downstream treatment calls that
                  referring physicians make every day on the strength of a pathology report.
                </p>
                <p>
                  She earned her medical degree <strong>cum laude</strong> from the{' '}
                  <strong>University of Szeged Medical School</strong> in Hungary, where she received multiple awards
                  for academic achievement and clinical research during her medical training.
                </p>
                <p>
                  She completed her internship in Internal Medicine and residency in Dermatology at{' '}
                  <strong>Case Western Reserve University</strong> in Cleveland, Ohio. During her residency, she
                  received several distinguished honors, including an award from the{' '}
                  <strong>National Institutes of Health (NIH)</strong> and an{' '}
                  <strong>Award of Excellence in Dermatopathology</strong> from the{' '}
                  <strong>American Society for Dermatopathology</strong>. She also served as{' '}
                  <strong>Academic Chief Resident</strong> during her final year of training.
                </p>
                <p>
                  Throughout her career, Dr. Szabo has remained active in clinical research, medical education, and
                  professional organizations. As <strong>Laboratory Director</strong> at Colorado Skin Pathology, she
                  brings a treating dermatologist's vantage point to every operational and quality decision the
                  laboratory makes.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ============ FOURTH SECTION: WHY COLORADO SKIN PATHOLOGY ============ */}
      <section className="section bg-cloud" data-rp="about-why">
        <div className="container">
          <Reveal className="section-head left">
            <h2>Why Colorado Skin Pathology</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)', maxWidth: '760px' }}>
              Colorado Skin Pathology is built around the needs of referring healthcare providers. Our laboratory
              combines specialized dermatopathology expertise with advanced laboratory capabilities to support
              physicians throughout the diagnostic process.
            </p>
            <p style={{ fontWeight: 700, color: 'var(--color-ink)', marginBottom: 0 }}>
              Our commitment is reflected in:
            </p>
          </Reveal>
          <div className="value-grid">
            <Reveal className="value-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx={12} cy={12} r={3} />
                  <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
                </svg>
              </div>
              <p>
                <strong>Specialized Dermatopathology</strong> focused exclusively on diseases of the skin, hair, and
                nails.
              </p>
            </Reveal>
            <Reveal className="value-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx={12} cy={8} r={4} />
                  <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
                </svg>
              </div>
              <p>
                <strong>Experienced Physician Leadership</strong> with advanced training in dermatopathology,
                pathology, and dermatology — physicians you can name.
              </p>
            </Reveal>
            <Reveal className="value-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 18h8M3 22h18M14 22a7 7 0 0 0 0-14h-1" />
                  <path d="M9 14h2M9 12a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2z" />
                </svg>
              </div>
              <p>
                <strong>Advanced Laboratory Technology</strong> supporting histology and immunohistochemistry
                workflows, including Colorado's first Leica Spectra Stainer.
              </p>
            </Reveal>
            <Reveal className="value-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 10h8M8 14h5M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <p>
                <strong>Collaborative Communication</strong> that promotes meaningful clinicopathologic correlation.
              </p>
            </Reveal>
            <Reveal className="value-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <p>
                <strong>Validated Laboratory Processes</strong> designed to support consistent and dependable
                diagnostic evaluation.
              </p>
            </Reveal>
            <Reveal className="value-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                  <circle cx={12} cy={10} r={3} />
                </svg>
              </div>
              <p>
                <strong>Local and Independent</strong> — based in Highlands Ranch, serving Denver metro and the
                Front Range.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <Reveal as="section" className="final-cta" data-rp="about-cta">
        <div className="container">
          <h2>Take the Next Step with Colorado Skin Pathology</h2>
          <p>
            Whether you're exploring a new dermatopathology laboratory or looking to establish a trusted pathology
            partnership, our team is here to answer your questions and discuss how Colorado Skin Pathology can
            support your practice.
          </p>
          <div className="hero-cta-row">
            <Link to="/contact" className="btn btn-gradient">
              Connect With Our Team
            </Link>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
