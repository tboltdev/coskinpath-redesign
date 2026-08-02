// (styles/pages/consultations-second-opinions.css is imported once, globally, via src/index.css)
// Verbatim port of design/html/consultations-second-opinions.html's hero + sections +
// final CTA. Content strings are taken character-for-character from the source HTML —
// do not reword. Header/nav and Footer are rendered globally by Layout — this component
// owns only the hero through the final CTA, as direct children of <main> (no wrapper divs
// between the hero and the section that follows it — see App.tsx HAZARD 3).

import Reveal from '../components/Reveal';
import { useReveal } from '../hooks/useReveal';

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function ConsultationsSecondOpinions() {
  const closingRef = useReveal<HTMLParagraphElement>();
  const secondHeadRef = useReveal<HTMLDivElement>();

  return (
    <main className="page-consultations-second-opinions">
      {/* ============ HERO — "THE SWEEP" (wave A) ============ */}
      <section className="hero hero-wave-a hero-wc-consult" data-rp="consultations-hero">
        <div className="hero-wave-a-media">
          <img
            src="/assets/hero-consultations-client-7.jpg"
            alt="A clinician in a white coat seated in conversation with a patient in a bright exam room"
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
            <h1>
              Dermatopathology Consultations &amp; <span className="accent-underline hero-squiggle">Second Opinions</span>
            </h1>
            <p className="lede">
              A diagnostically ambiguous case deserves a second, dedicated look — from a physician you can name.
              Colorado Skin Pathology reviews complex or uncertain dermatopathology cases, provides second-opinion
              consultation, and works directly with the referring physician on clinicopathologic correlation. A case
              sent for consultation is reviewed by a board-certified dermatopathologist — not routed through an
              anonymous panel or reduced to a case number.
            </p>
            <div className="hero-cta-row">
              <a href="https://csp.ligolab.com:5001/LigoLabServer/connect/login" className="btn btn-gradient">
                Submit a Case
              </a>
              <a href="tel:+13035587090" className="btn btn-outline">
                Connect With Our Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FIRST SECTION — Cases That Warrant a Second Review ============ */}
      <section className="section bg-cloud" data-rp="consultations-first">
        <div className="container">
          <Reveal className="section-head wide">
            <h2>Cases That Warrant a Second Review</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)' }}>
              Some cases resolve clearly on the first read. Others don't—the morphology is borderline, the clinical
              picture and histologic findings don't fully align, or the diagnosis carries enough weight that an
              additional review may help inform clinical decision-making.
            </p>
            <p style={{ marginBottom: 0 }}>Examples of cases that commonly benefit from dermatopathology consultation or second review include:</p>
          </Reveal>
          <ul className="scenario-grid">
            <Reveal as="li" className="scenario-card">
              <span className="scenario-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v18M7 21h10M3 8h18" />
                  <path d="M6 8l-3 6h6zM18 8l-3 6h6z" />
                </svg>
              </span>
              <p>
                <strong>Diagnostically ambiguous cases</strong> — where the morphologic findings fall between two
                plausible diagnoses and the distinction may influence management.
              </p>
            </Reveal>
            <Reveal as="li" className="scenario-card">
              <span className="scenario-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5a1 1 0 0 1 1-1h4a2 2 0 1 1 4 0h4a1 1 0 0 1 1 1v4a2 2 0 1 0 0 4v6a1 1 0 0 1-1 1h-6a2 2 0 1 0-4 0H5a1 1 0 0 1-1-1v-4a2 2 0 1 1 0-4z" />
                </svg>
              </span>
              <p>
                <strong>Complex cases</strong> — where multiple disease processes, prior treatment effects, or an
                atypical clinical presentation complicate interpretation.
              </p>
            </Reveal>
            <Reveal as="li" className="scenario-card">
              <span className="scenario-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 4v4h4" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <p>
                <strong>Previously diagnosed cases requiring additional review</strong> — when an independent
                dermatopathology evaluation may provide further diagnostic perspective.
              </p>
            </Reveal>
          </ul>
          <p
            ref={closingRef.ref}
            className={`lede section-closing reveal${closingRef.inView ? ' in-view' : ''}`}
            style={{ textAlign: 'center' }}
          >
            In each scenario, the goal is the same: a fresh, focused review from a subspecialty dermatopathologist,
            with the original clinical context considered alongside the histologic findings.
          </p>
        </div>
      </section>

      {/* ============ SECOND SECTION — The Diagnosis Doesn't Stop at the Slide ============ */}
      <section className="section" data-rp="consultations-second">
        <div className="container">
          <div
            ref={secondHeadRef.ref}
            className={`section-head wide reveal${secondHeadRef.inView ? ' in-view' : ''}`}
            style={{ marginBottom: 0 }}
          >
            <h2>The Diagnosis Doesn't Stop at the Slide</h2>
            <p className="lede" style={{ marginTop: 'var(--space-6)' }}>
              A slide reviewed without its clinical context is an incomplete picture. Colorado Skin Pathology's
              consultation process incorporates the clinical history, morphology description, and relevant prior
              findings supplied by the referring physician, correlating that information against the histologic
              findings rather than issuing a read from the slide alone. Where the clinical picture and the histology
              don't align cleanly, that discrepancy is addressed directly with the referring physician as part of
              the consultation — not left for the physician to reconcile after the fact.
            </p>
            <p style={{ marginBottom: 0 }}>
              That correlation is also why the physician submitting the case matters: the more complete the clinical
              history that arrives with a consultation request, the more useful the resulting review.
            </p>
          </div>
        </div>
      </section>

      {/* ============ THIRD SECTION — How to Submit a Case for Consultation ============ */}
      <section className="section bg-cloud" data-rp="consultations-third">
        <div className="container">
          <Reveal className="section-head left tight">
            <h2>How to Submit a Case for Consultation</h2>
          </Reveal>
          <ol className="step-list">
            <Reveal as="li" className="step-item">
              <span className="step-num">1</span>
              <p>
                <strong>Prepare the case.</strong> Gather the relevant slides or paraffin block, prior pathology
                reports if applicable, and a summary of the clinical history and the specific question you'd like
                addressed.
              </p>
            </Reveal>
            <Reveal as="li" className="step-item">
              <span className="step-num">2</span>
              <p>
                <strong>Submit through the Physician Portal or standard specimen submission.</strong> Include a
                clear statement of what prompted the consultation request — a specific differential, a discordant
                clinical picture, or a request for independent second-opinion review.
              </p>
            </Reveal>
            <Reveal as="li" className="step-item">
              <span className="step-num">3</span>
              <p>
                <strong>Receive a review from a named dermatopathologist.</strong> The consultation is handled by a
                board certified dermatopathologist, with clinicopathologic correlation built into the review rather
                than added on request.
              </p>
            </Reveal>
          </ol>
          <Reveal className="step-cta">
            <a href="https://csp.ligolab.com:5001/LigoLabServer/connect/login" className="btn btn-gradient">
              Request a Consultation
            </a>
          </Reveal>
        </div>
      </section>

      {/* ============ FOURTH SECTION — Why Send a Consultation to Colorado Skin Pathology ============ */}
      <section className="section" data-rp="consultations-fourth">
        <div className="container">
          <Reveal className="section-head tight">
            <h2>Why Send a Consultation to Colorado Skin Pathology</h2>
          </Reveal>
          <Reveal className="spotlight-row tight">
            <div className="physician-pair">
              <figure className="physician-card">
                <div className="physician-photo">
                  <img
                    src="/assets/HSillik-headshot.jpg"
                    alt="Dr. Hilary Sillik, board-certified dermatopathologist at Colorado Skin Pathology"
                  />
                </div>
                <figcaption>Dr. Hilary Sillik</figcaption>
              </figure>
              <figure className="physician-card">
                <div className="physician-photo">
                  <img
                    src="/assets/SSzabo-headshot.jpg"
                    alt="Dr. Sarolta K. Szabo, Laboratory Director at Colorado Skin Pathology"
                  />
                </div>
                <figcaption>Dr. Sarolta K. Szabo</figcaption>
              </figure>
            </div>
            <div className="spotlight-copy">
              <ul className="icon-list">
                <li>
                  <CheckIcon />
                  <span>
                    <strong>Exclusive dermatopathology focus.</strong> Consultation requests are reviewed by a
                    physician who reads skin, hair, and nail pathology exclusively, not as one organ system among
                    several.
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    <strong>A physician you can name.</strong> Dr. Hilary Sillik is a board-certified
                    dermatopathologist and <em>5280</em> Top Doctor in Pathology. Dr. Sarolta K. Szabo, the
                    laboratory's Director, is herself a board-certified dermatologist and dermatologic surgeon.
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    <strong>Clinicopathologic correlation as standard practice</strong>, not an add-on service.
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    <strong>Independently validated stains and IHC protocols</strong> available where a consultation
                    case requires additional workup.
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <Reveal as="section" className="final-cta" data-rp="consultations-cta">
        <div className="container">
          <h2>Take the Next Step with Colorado Skin Pathology</h2>
          <p>
            Whether you're evaluating a new dermatopathology laboratory or looking to establish a trusted pathology
            partnership, our team is here to answer your questions and discuss how Colorado Skin Pathology can
            support your practice.
          </p>
          <div className="hero-cta-row">
            <a href="https://csp.ligolab.com:5001/LigoLabServer/connect/login" className="btn btn-gradient">
              Submit a Case
            </a>
            <a href="tel:+13035587090" className="btn btn-ghost-light">
              Connect With Our Team
            </a>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
