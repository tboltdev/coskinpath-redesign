// (styles/pages/histology.css is imported once, globally, via src/index.css)
// Verbatim port of design/html/histology.html's <main> content. Content
// strings are taken character-for-character from the source HTML — do not reword.

import Reveal from '../components/Reveal';

// The check icon inside every .icon-list item is identical.
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function Histology() {
  return (
    <main className="page-histology">
      {/* ============ HERO — "THE SWEEP" (wave A) ============ */}
      <section className="hero hero-wave-a" data-rp="histology-hero">
        <div className="hero-wave-a-media">
          <img
            src="/assets/hero-histology-client-8.jpg"
            alt="A binocular light microscope with a specimen slide illuminated on its stage, beside a monitor displaying a magnified H&amp;E-stained tissue section"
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
            <h1>Histology Laboratory Services</h1>
            <p className="lede">
              A diagnosis is only as good as the slide it's read from. Histology — the processing, embedding,
              sectioning, and staining of tissue into a slide a pathologist can interpret — is where diagnostic
              accuracy is either built in or lost. Colorado Skin Pathology runs this stage on validated Leica and
              Milestone platforms, including Colorado's first installation of the Leica Spectra Stainer.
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

      {/* ============ FIRST SECTION: FROM SPECIMEN TO SLIDE ============ */}
      <section className="section bg-cloud" data-rp="histology-first">
        <div className="container">
          <Reveal className="section-head left">
            <h2>From Specimen to Slide</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)', maxWidth: '820px' }}>
              Every biopsy that arrives at Colorado Skin Pathology moves through the same sequence before a
              pathologist ever looks at it:
            </p>
          </Reveal>

          <Reveal className="feature-block">
            <div className="feature-icon step-number">1</div>
            <div className="feature-text">
              <h3 className="feature-title">Processing</h3>
              <p>
                Tissue is fixed and processed through a graded series of reagents on Milestone tissue-processing
                systems, preparing it for embedding.
              </p>
            </div>
          </Reveal>

          <Reveal className="feature-block">
            <div className="feature-icon step-number">2</div>
            <div className="feature-text">
              <h3 className="feature-title">Embedding</h3>
              <p>
                Processed tissue is oriented and embedded in paraffin, a step where orientation errors can
                misrepresent margins or depth if not done carefully.
              </p>
            </div>
          </Reveal>

          <Reveal className="feature-block">
            <div className="feature-icon step-number">3</div>
            <div className="feature-text">
              <h3 className="feature-title">Sectioning</h3>
              <p>
                The embedded tissue is cut into sections thin enough for light to pass through, typically a few
                microns thick. Section thickness and consistency directly affect what a pathologist can and cannot
                see.
              </p>
            </div>
          </Reveal>

          <Reveal className="feature-block">
            <div className="feature-icon step-number">4</div>
            <div className="feature-text">
              <h3 className="feature-title">Staining</h3>
              <p>
                Sections are stained, most often with hematoxylin and eosin (H&E), to make cellular and tissue
                structures visible under the microscope.
              </p>
            </div>
          </Reveal>

          <Reveal className="prose-block process-close">
            <p>
              Each step compounds. A processing shortcut shows up as an artifact at embedding. A sectioning
              inconsistency shows up as uneven staining. None of it is visible to the referring physician — only
              its effect on the report is.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ SECOND SECTION: PRECISION CHOSEN DELIBERATELY, NOT DEFAULTED TO ============ */}
      <section className="section" data-rp="histology-second">
        <div className="container">
          <Reveal className="section-head left">
            <h2>Precision Chosen Deliberately, Not Defaulted To</h2>
          </Reveal>

          <Reveal className="stainer-row">
            <div className="spotlight-photo">
              <img
                src="/assets/Lab_Stainer_2019.jpg"
                alt="The Leica Spectra Stainer at Colorado Skin Pathology — the first installation in Colorado"
              />
            </div>
            <div className="commitment-card">
              <p style={{ color: 'var(--color-slate)', marginBottom: 'var(--space-6)' }}>
                Colorado Skin Pathology uses validated histology platforms selected to support consistent,
                high-quality slide preparation, including:
              </p>
              <ul className="icon-list">
                <li>
                  <CheckIcon />
                  <span>
                    <strong>Leica Spectra Stainer</strong> — Colorado's first installation, using precision
                    agitation technology to promote consistent stain uptake and staining patterns.
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    <strong>Milestone tissue-processing systems</strong> — supporting standardized tissue
                    processing before embedding.
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    <strong>Leica Bond Max platform</strong> — used for immunohistochemistry (IHC) and special
                    stains when additional diagnostic information is needed.
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>

          <div style={{ marginTop: 'var(--space-16)' }}>
            <Reveal className="prose-block">
              <p>
                Consistent staining and tissue preparation help dermatopathologists evaluate subtle features,
                including borderline melanocytic lesions and inflammatory infiltrates, with greater confidence. Rather
                than relying on case-by-case variability, these validated systems support repeatable, standardized
                slide quality.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ THIRD SECTION: WHY HISTOLOGY QUALITY MATTERS ============ */}
      <section className="section bg-cloud" data-rp="histology-third">
        <div className="container">
          <Reveal className="section-head">
            <h2>Why Histology Quality Matters</h2>
          </Reveal>
          <Reveal className="prose-block center">
            <p>
              The quality of a histology slide directly influences what a dermatopathologist can evaluate under the
              microscope. Well-prepared slides help preserve tissue architecture, maintain consistent staining,
              minimize processing artifacts, and accurately represent margins and depth.
            </p>
            <p>
              By combining standardized workflows with validated instrumentation, Colorado Skin Pathology helps
              provide dermatopathologists with consistently prepared slides that support accurate, confident
              interpretation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <Reveal as="section" className="final-cta" data-rp="histology-cta">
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
