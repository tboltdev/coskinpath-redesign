// (styles/pages/dermatopathology.css is imported once, globally, via src/index.css)
// Verbatim port of design/html/dermatopathology.html's <main> content. Content
// strings are taken character-for-character from the source HTML — do not reword.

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

// The arrow icon inside every .tile-link is identical.
function ArrowChipIcon() {
  return (
    <span className="arrow-chip">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    </span>
  );
}

export default function Dermatopathology() {
  return (
    <main className="page-dermatopathology">
      {/* ============ HERO — "THE SWEEP" (wave A) ============ */}
      <section className="hero hero-wave-a" data-rp="dermatopathology-hero">
        <div className="hero-wave-a-media">
          <img
            src="/assets/hero-dermatopathology-microscope-slide-pexels-8851556.jpg"
            alt="A glass specimen slide held on the stage of a microscope, the objective lens lowered onto it"
          />
        </div>

        {/* WAVE 1 — desktop sweep (cubic beziers only) */}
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
            <h1>Dermatopathology</h1>
            <p className="lede">
              The diagnostic read is the service. Slide preparation and ancillary stains support it, but the
              interpretation itself — the microscopic evaluation of a skin biopsy specimen and the diagnosis
              that follows — is what a referring physician is relying on when they choose a laboratory.
            </p>
            <p>
              Colorado Skin Pathology evaluates skin, hair, and nail specimens exclusively, correlating morphologic
              findings with the clinical history supplied at submission.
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

      {/* ============ FIRST SECTION: WHAT COLORADO SKIN PATHOLOGY READS ============ */}
      <section className="section bg-cloud" data-rp="dermatopathology-first">
        <div className="container">
          <Reveal className="section-head">
            <h2>What Colorado Skin Pathology Reads</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)' }}>
              Colorado Skin Pathology's dermatopathologists evaluate the full range of specimens a general
              dermatology and Mohs practice generates, including:
            </p>
          </Reveal>
          <Reveal as="ul" className="tile-list">
            <li>
              <span className="tile-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx={12} cy={12} r={9} />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <p>
                <strong>Inflammatory dermatoses</strong> — distinguishing among overlapping inflammatory
                patterns, and separating inflammatory mimics from lymphoproliferative disease.
              </p>
            </li>
            <li>
              <span className="tile-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx={9} cy={9} r={2.2} />
                  <circle cx={16.5} cy={7.5} r={1.5} />
                  <circle cx={15} cy={16} r={1.8} />
                  <circle cx={7.5} cy={16} r={1.3} />
                  <path d="M4 20c1-6 4-14 8-16 4 2 7 10 8 16" />
                </svg>
              </span>
              <p>
                <strong>Benign and melanocytic lesions</strong> — nevi and other melanocytic proliferations,
                read with the differential toward melanoma held in view at every step.
              </p>
            </li>
            <li>
              <span className="tile-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l8 4v6c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <p>
                <strong>Cutaneous malignancies</strong> — basal cell carcinoma, squamous cell carcinoma, and
                melanoma, with comment on margins and other prognostically relevant features where the specimen and
                clinical context call for it.
              </p>
            </li>
            <li>
              <span className="tile-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 21c0-6 1-10 1-14a5 5 0 0 1 10 0c0 4 1 8 1 14M6 21h12M9.5 3.5v4M14.5 3.5v4" />
                </svg>
              </span>
              <p>
                <strong>Disorders of hair and nails</strong> — including alopecia, where clinical history and
                biopsy technique matter as much as the histologic reading.
              </p>
            </li>
            <li>
              <span className="tile-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx={7} cy={7} r={2.2} />
                  <circle cx={17} cy={7} r={2.2} />
                  <circle cx={7} cy={17} r={2.2} />
                  <circle cx={17} cy={17} r={2.2} />
                  <path d="M9 8.5l6 7M15 8.5l-6 7" />
                </svg>
              </span>
              <p>
                <strong>Cutaneous lymphoid infiltrates</strong> — where the distinction between a reactive
                process and a lymphoproliferative one carries significant clinical weight.
              </p>
            </li>
          </Reveal>
        </div>
      </section>

      {/* ============ SECOND SECTION: PATTERN RECOGNITION ============ */}
      <section className="section" data-rp="dermatopathology-second">
        <div className="container">
          <Reveal className="section-head">
            <h2>Pattern Recognition Is Built by Volume Within a Narrow Domain</h2>
          </Reveal>
          <Reveal className="prose-block">
            <p>
              A dermatopathologist who reads skin, hair, and nail specimens exclusively sees the full range of that
              domain's variation — common presentations, uncommon ones, and the mimics that sit between
              diagnoses — far more often than a general surgical pathologist for whom dermatopathology is one
              organ system among several rotating through the day. That repetition is what builds the pattern
              recognition a difficult case depends on. The subtle cytologic detail that separates a benign lesion from
              a malignant one, or an inflammatory dermatosis from its lymphoproliferative mimic, is easiest to catch
              for a physician who encounters that specific pattern routinely, in context, rather than occasionally.
            </p>
            <p>
              This is the argument for subspecialization on its merits, not a claim that any one approach is unsafe.
              It is why Colorado Skin Pathology's caseload is dermatopathology only — no other organ system
              competes for bench time or attention on any given day.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ THIRD SECTION: A DIAGNOSIS YOU CAN ACT ON ============ */}
      <section className="section bg-cloud" data-rp="dermatopathology-third">
        <div className="container">
          <Reveal className="section-head">
            <h2>A Diagnosis You Can Act On</h2>
          </Reveal>
          <Reveal className="statement-panel">
            <p>
              The report a referring physician receives from Colorado Skin Pathology reflects clinicopathologic
              correlation, not an isolated histologic description. Relevant clinical history submitted with the case
              is weighed against the morphologic findings, and the report addresses the clinical question that
              prompted the biopsy — not just what is present on the slide, but what it means for the patient in
              front of you. Where the diagnosis carries prognostic or margin-related implications, such as with a
              cutaneous malignancy, the report speaks to those features directly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ FOURTH SECTION: A BOARD-CERTIFIED DERMATOPATHOLOGIST ============ */}
      <section className="section" data-rp="dermatopathology-fourth">
        <div className="container">
          <Reveal className="section-head left">
            <h2>A Board-Certified Dermatopathologist</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)' }}>
              Every case is interpreted by a board-certified dermatopathologist.
            </p>
          </Reveal>
          <Reveal className="physician-row">
            <div className="physician-photo">
              <img
                src="/assets/HSillik-headshot.jpg"
                alt="Dr. Hilary Sillik, MD, board-certified dermatopathologist at Colorado Skin Pathology"
              />
            </div>
            <div className="commitment-card">
              <h3 style={{ marginBottom: 'var(--space-6)' }}>Dr. Hilary Sillik, MD</h3>
              <ul className="icon-list">
                <li>
                  <CheckIcon />
                  <span>
                    Board certified in <strong>Dermatopathology</strong> and <strong>Pathology</strong>
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    Residency training in <strong>Anatomic and Clinical Pathology</strong> at the University of
                    Colorado
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    Surgical Pathology Fellowship at <strong>MD Anderson Cancer Center</strong>
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    Six years as an attending pathologist at <strong>Denver Health</strong>
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    Named a <strong>5280 Magazine Top Doctor in Pathology</strong>
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FIFTH SECTION: HOW DERMATOPATHOLOGY CONNECTS TO THE REST OF THE LAB ============ */}
      <section className="section bg-cloud" data-rp="dermatopathology-fifth">
        <div className="container">
          <Reveal className="section-head">
            <h2>How Dermatopathology Connects to the Rest of the Lab</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)' }}>
              The diagnostic read depends on what happens before and, sometimes, after it:
            </p>
          </Reveal>
          <Reveal as="ul" className="tile-list cols-3">
            <li>
              <span className="tile-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <rect x={4} y={3} width={16} height={18} rx={1} />
                  <path d="M8 8h8M8 12h8M8 16h5" />
                </svg>
              </span>
              <p>
                <strong>Histology</strong> — the slide a dermatopathologist reads is only as good as the tissue
                processing, sectioning, and staining behind it. See how Colorado Skin Pathology builds slide quality
                in from the start.
              </p>
              <Link to="/histology" className="tile-link">
                Histology <ArrowChipIcon />
              </Link>
            </li>
            <li>
              <span className="tile-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 3H5a2 2 0 0 0-2 2v4M15 3h4a2 2 0 0 1 2 2v4M9 21H5a2 2 0 0 1-2-2v-4M15 21h4a2 2 0 0 0 2-2v-4" />
                  <circle cx={12} cy={12} r={3} />
                </svg>
              </span>
              <p>
                <strong>Immunohistochemistry (IHC) & Special Stains</strong> — when morphology alone
                doesn't settle a differential, IHC and special stains supply additional evidence before the report is
                finalized.
              </p>
              <Link to="/ihc-special-stains" className="tile-link">
                IHC & Special Stains <ArrowChipIcon />
              </Link>
            </li>
            <li>
              <span className="tile-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 10h8M8 14h5M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </span>
              <p>
                <strong>Consultations & Second Opinions</strong> — for cases that remain diagnostically
                ambiguous or complex even after the initial read, Colorado Skin Pathology offers dedicated
                consultation and second-opinion review.
              </p>
              <Link to="/consultations-second-opinions" className="tile-link">
                Consultations & Second Opinions <ArrowChipIcon />
              </Link>
            </li>
          </Reveal>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <Reveal as="section" className="final-cta" data-rp="dermatopathology-cta">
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
