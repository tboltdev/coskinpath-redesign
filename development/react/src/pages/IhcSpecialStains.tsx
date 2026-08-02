// (styles/pages/ihc-special-stains.css is imported once, globally, via src/index.css)
// Verbatim port of design/html/ihc-special-stains.html's hero + sections + final CTA.
// Content strings are taken character-for-character from the source HTML — do not reword.
// Header/nav and Footer are rendered globally by Layout — this component owns only
// the hero through the final CTA, as direct children of <main> (no wrapper divs
// between the hero and the section that follows it — see App.tsx HAZARD 3).

import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { useReveal } from '../hooks/useReveal';

export default function IhcSpecialStains() {
  const closingRef = useReveal<HTMLParagraphElement>();
  const introClosingRef = useReveal<HTMLParagraphElement>();

  return (
    <main className="page-ihc-special-stains">
      {/* ============ HERO — "THE SWEEP" (wave A) ============ */}
      <section className="hero hero-wave-a hero-wc-ihc" data-rp="ihc-hero">
        <div className="hero-wave-a-media">
          <img
            src="/assets/hero-ihc-microscope-section-pexels-9574397.jpg"
            alt="A gloved hand on the fine-focus knob of a microscope, with a stained tissue section clipped on the stage"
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
              Immunohistochemistry (IHC) &amp; <span className="accent-underline hero-squiggle">Special Stains</span>
            </h1>
            <p className="lede">
              Some differentials cannot be settled by morphology alone. When an H&amp;E section leaves a genuine
              question open — a melanocytic lesion with ambiguous features, a poorly differentiated tumor of
              uncertain lineage, an infiltrate that could be reactive or neoplastic — immunohistochemistry and
              special stains supply the additional evidence. Colorado Skin Pathology runs IHC on the Leica Bond Max,
              with multiplex antibody capability for selected applications, and every protocol is independently
              validated and verified before it is used on a clinical case.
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

      {/* ============ FIRST SECTION — Two Tools, One Standard ============ */}
      <section className="section bg-cloud" data-rp="ihc-first">
        <div className="container">
          <Reveal className="section-head tight">
            <h2>Two Tools, One Standard</h2>
          </Reveal>
          <div className="tool-grid">
            <Reveal className="tool-card">
              <span className="tool-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 3H5a2 2 0 0 0-2 2v4M15 3h4a2 2 0 0 1 2 2v4M9 21H5a2 2 0 0 1-2-2v-4M15 21h4a2 2 0 0 0 2-2v-4" />
                  <circle cx={12} cy={12} r={3} />
                </svg>
              </span>
              <p>
                <strong>Immunohistochemistry (IHC)</strong> uses labeled antibodies to detect specific proteins
                within a tissue section, revealing information about a cell's origin, lineage, or behavior that
                isn't visible on a standard H&amp;E stain. Colorado Skin Pathology runs IHC on a{' '}
                <strong>Leica Bond Max</strong> platform, which supports multiplex antibody capability for selected
                applications — allowing more than one marker to be evaluated on a single section where the case
                calls for it.
              </p>
            </Reveal>
            <Reveal className="tool-card">
              <span className="tool-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2.7s6 6.1 6 10.1a6 6 0 0 1-12 0c0-4 6-10.1 6-10.1z" />
                  <path d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5" />
                </svg>
              </span>
              <p>
                <strong>Special stains</strong> — histochemical stains beyond H&amp;E, such as those used to
                highlight fungal organisms, connective tissue, or specific cellular elements — remain a workhorse
                tool in dermatopathology precisely because they answer narrow, specific questions quickly.
              </p>
            </Reveal>
          </div>
          <p
            ref={introClosingRef.ref}
            className={`lede section-closing reveal${introClosingRef.inView ? ' in-view' : ''}`}
            style={{ textAlign: 'center' }}
          >
            Both are used selectively, ordered by the interpreting dermatopathologist when the differential warrants
            them — not applied by default to every case.
          </p>
        </div>
      </section>

      {/* ============ SECOND SECTION — Where Morphology Alone Leaves a Question Open ============ */}
      <section className="section" data-rp="ihc-second">
        <div className="container">
          <Reveal className="section-head wide">
            <h2>Where Morphology Alone Leaves a Question Open</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)' }}>
              IHC earns its place in a workup when the H&amp;E findings are genuinely ambiguous, not as a routine
              add-on. Common scenarios in dermatopathology include:
            </p>
          </Reveal>
          <ul className="scenario-grid">
            <Reveal as="li" className="scenario-card">
              <span className="scenario-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx={8} cy={8} r={4} />
                  <circle cx={16.5} cy={15.5} r={4.5} />
                  <path d="M8 8h.01M16.5 15.5h.01" />
                </svg>
              </span>
              <p>
                <strong>Melanocytic lesions with ambiguous features.</strong> When a melanocytic proliferation sits
                in a gray zone between a benign nevus and melanoma, immunostains for melanocytic differentiation and
                proliferation activity can help clarify the distinction alongside the morphologic findings.
              </p>
            </Reveal>
            <Reveal as="li" className="scenario-card">
              <span className="scenario-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx={12} cy={12} r={9} />
                  <circle cx={12} cy={12} r={5} />
                  <circle cx={12} cy={12} r={1.5} />
                </svg>
              </span>
              <p>
                <strong>Poorly differentiated malignancies.</strong> When a tumor's cell of origin isn't apparent
                from architecture and cytology alone, lineage-specific immunostains can help establish whether the
                process is epithelial, melanocytic, or of another origin — which directly affects how the case is
                classified and reported.
              </p>
            </Reveal>
            <Reveal as="li" className="scenario-card">
              <span className="scenario-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2 3 7l9 5 9-5z" />
                  <path d="M3 12l9 5 9-5" />
                  <path d="M3 17l9 5 9-5" />
                </svg>
              </span>
              <p>
                <strong>Lymphoid infiltrates.</strong> Distinguishing a reactive lymphoid infiltrate from a
                cutaneous lymphoproliferative process can require immunophenotyping to characterize the population
                involved, in conjunction with the clinical picture.
              </p>
            </Reveal>
          </ul>
          <p
            ref={closingRef.ref}
            className={`lede section-closing reveal${closingRef.inView ? ' in-view' : ''}`}
          >
            In each case, IHC doesn't replace the pathologist's morphologic judgment — see the{' '}
            <Link className="inline-link" to="/dermatopathology">
              Dermatopathology service page
            </Link>{' '}
            for how that judgment is applied — it gives it additional evidence to work with.
          </p>
        </div>
      </section>

      {/* ============ THIRD SECTION — Every Protocol Verified, Not Assumed ============ */}
      <section className="section bg-cloud" data-rp="ihc-third">
        <div className="container">
          <Reveal className="verify-panel">
            <div className="verify-head">
              <h2>Every Protocol Verified, Not Assumed</h2>
              <div className="verify-rule"></div>
            </div>
            <div className="verify-body">
              <p>
                An IHC result is only as trustworthy as the protocol behind it. At Colorado Skin Pathology, every
                special stain and antibody protocol is independently validated and verified before it is used on a
                clinical case — confirming that the stain performs as expected on known positive and negative tissue
                before it is ever run on a patient specimen.
              </p>
              <p style={{ marginBottom: 0 }}>
                That is a deliberate contrast with running an antibody or stain on a vendor's default calibration and
                assuming it transfers cleanly to a new laboratory's tissue-processing conditions, reagents, and
                equipment. Validation is a laboratory-specific exercise, and it is treated as one here.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <Reveal as="section" className="final-cta" data-rp="ihc-cta">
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
