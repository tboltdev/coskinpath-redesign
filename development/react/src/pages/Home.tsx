// (styles/pages/home.css is imported once, globally, via src/index.css)
// Verbatim port of design/html/home.html's <main> content. Content strings
// are taken character-for-character from the source HTML — do not reword.

import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { SERVICE_CARDS, PROVIDER_CHIPS } from '../data/homeContent';

// The arrow icon inside every .service-link is identical across all four cards.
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

// The check icon inside every .icon-list item is identical.
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// Provider chips: the first seven use the "person" silhouette icon, the last
// two ("Community Health Clinics", "Multi-Specialty Medical Practices") use
// the "building" icon — exactly as in the source markup.
function ProviderIcon({ kind }: { kind: 'person' | 'building' }) {
  if (kind === 'building') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={12} cy={8} r={4} />
      <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
    </svg>
  );
}

const COMMITMENT_ITEMS: string[] = [
  'Dermatopathology read by a board-certified dermatopathologist',
  'Special stains and IHC protocols independently validated before clinical use',
  'Direct communication with a small, named physician team',
  'A streamlined experience from specimen submission to results',
];

export default function Home() {
  return (
    <main className="page-home">
      {/* ============ HERO — "THE VALLEY" (wave-c) ============ */}
      <section className="hero hero-wave-c" data-rp="home-hero">
        <div className="hero-wc-media">
          <img
            src="/assets/client-hero-scientist-microscope-4096.jpg"
            alt="Scientist in a white coat examining a specimen at a microscope in a bright laboratory"
          />

          <svg className="hero-wc-shapes" viewBox="0 0 1440 940" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path
              className="hero-wc-rim"
              d="M0,940 L0,230 C84,182 196,144 316,160 C432,176 530,230 624,223 C714,216 778,240 846,314 C942,418 984,588 1062,700 C1120,784 1166,856 1192,940 Z"
            />
            <path
              className="hero-wc-valley"
              d="M0,940 L0,244 C84,196 196,158 316,174 C430,189 516,242 610,236 C700,230 762,252 830,326 C926,430 968,600 1046,712 C1104,796 1150,868 1176,940 Z"
            />
          </svg>

          <svg className="hero-wc-shapes-m" viewBox="0 0 800 74" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path className="hero-wc-rim" d="M0,74 L0,26 C110,-6 210,44 330,40 C450,36 530,-2 640,10 C700,17 750,32 800,28 L800,74 Z" />
            <path className="hero-wc-valley" d="M0,74 L0,40 C110,8 210,58 330,54 C450,50 530,12 640,24 C700,31 750,46 800,42 L800,74 Z" />
          </svg>
        </div>

        <svg className="hero-wc-hem" viewBox="0 0 1440 92" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0,92 L0,34 C170,-6 300,64 470,60 C640,56 780,-4 950,16 C1100,34 1250,76 1440,44 L1440,92 Z" />
        </svg>

        <div className="hero-wc-inner">
          <div className="hero-wc-copy">
            <h1>
              Trusted Dermatopathology Laboratory for{' '}
              <span className="accent-underline">
                Diagnostic Confidence
                <svg className="hero-wc-squiggle" viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path vectorEffect="non-scaling-stroke" d="M4,12 L316,12" />
                </svg>
              </span>
            </h1>
            <p className="lede">
              Trust is earned in specifics. Colorado Skin Pathology is an independent, CAP-accredited dermatopathology
              laboratory in Highlands Ranch, serving dermatologists, Mohs surgeons, and referring physicians across the
              Denver metro and the Front Range.
            </p>
            <p>
              A board-certified dermatopathologist reads your cases. A board-certified dermatologist and dermatologic
              surgeon directs the laboratory — a physician who has made the same treatment decisions you make, on the
              strength of a pathology report. We diagnose diseases of the skin, hair, and nails, and nothing else.
            </p>
            <div className="hero-cta-row">
              <a href="https://csp.ligolab.com:5001/LigoLabServer/connect/login" className="btn btn-gradient">
                Submit a Case (Physician Portal)
              </a>
              <a href="tel:+13035587090" className="btn btn-outline">
                Speak With a Pathologist
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CAP CREDENTIAL PLAQUE ============ */}
      <section className="credential-band" data-rp="home-credential">
        <div className="container">
          <Reveal className="credential-plaque">
            <div className="credential-seal">
              <img src="/assets/CAP_Cert_Large.png" alt="CAP Accredited — College of American Pathologists" />
              <span className="seal-rule"></span>
              <p className="credential-tagline">"Higher Level of Quality, Higher Level of Trust"</p>
            </div>

            <div className="credential-body">
              <h2 className="credential-claim">CAP-Accredited Laboratory</h2>
              <hr className="credential-divider" />
              <div className="credential-facts">
                <div className="credential-fact">
                  <span className="fact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <circle cx={12} cy={9} r={5} />
                      <path d="M9 13.5 8 22l4-2 4 2-1-8.5" />
                    </svg>
                  </span>
                  <span>Board-Certified Dermatopathologists</span>
                </div>

                <div className="credential-fact">
                  <span className="fact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 18h8M3 22h18M14 22a7 7 0 0 0 0-14h-1" />
                      <path d="M9 14h2M9 12a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2z" />
                    </svg>
                  </span>
                  <span>First Leica Spectra Stainer Installation in Colorado</span>
                </div>

                <div className="credential-fact">
                  <span className="fact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                      <circle cx={12} cy={10} r={3} />
                    </svg>
                  </span>
                  <span>Highlands Ranch, CO</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FIRST SECTION: COMMITMENT ============ */}
      <section className="section" data-rp="home-first">
        <div className="container commitment-grid">
          <Reveal>
            <h2>Confidence Begins with the Right Dermatopathology Partner</h2>
            <p style={{ marginTop: 'var(--space-6)' }}>
              A skin biopsy is rarely a routine specimen. The distinction between a dysplastic nevus and early
              melanoma, or between an inflammatory dermatosis and cutaneous lymphoma, can turn on subtle morphologic
              detail. Colorado Skin Pathology reads dermatopathology exclusively, so that detail receives a
              subspecialist's full attention.
            </p>
            <p>
              Whether you're an independent practice or a multi-location dermatology group, we provide
              dermatopathology services designed to support your workflow and the clinical decisions that follow each
              report.
            </p>
          </Reveal>
          <Reveal className="commitment-card">
            <h3 className="commitment-title">Our Commitment to Dermatology Practices</h3>
            <ul className="icon-list">
              {COMMITMENT_ITEMS.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ============ SECOND SECTION: SERVICES ============ */}
      <section className="section bg-cloud" id="services" data-rp="home-services">
        <div className="container">
          <Reveal className="section-head">
            <h2>Specialized Services Designed Around Your Practice</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)' }}>
              Colorado Skin Pathology offers a full range of dermatopathology laboratory services designed to support
              physicians at every stage of the diagnostic process.
            </p>
          </Reveal>
          <div className="services-grid">
            {SERVICE_CARDS.map((card) => (
              <Reveal key={card.title} className="service-card">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d={card.iconPath} />
                  </svg>
                </div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <Link to={card.href} className="service-link">
                  {card.linkLabel} <ArrowChipIcon />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ THIRD SECTION: FOCUSED ON MORE THAN A DIAGNOSIS ============ */}
      <section className="section" data-rp="home-features">
        <div className="container">
          <Reveal className="section-head">
            <h2>Focused on More Than a Diagnosis</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)' }}>
              Every pathology report represents a clinical decision. Colorado Skin Pathology approaches each case with
              specialized expertise, validated laboratory process, and open communication with the physician who
              ordered it.
            </p>
          </Reveal>

          <Reveal className="feature-block">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div className="feature-text">
              <h3 className="feature-title">Specialized Skin Pathology</h3>
              <p>
                Our exclusive focus on dermatopathology allows us to concentrate on the unique diagnostic challenges
                associated with diseases of the skin, hair, and nails. No other organ system competes for bench time
                or attention.
              </p>
            </div>
          </Reveal>

          {/* PHYSICIAN LEADERSHIP — both physicians shown, portrait-native frames */}
          <Reveal className="spotlight-row">
            <div className="physician-pair">
              <figure className="physician-card">
                <div className="physician-photo">
                  <img
                    src="/assets/HSillik-headshot.jpg"
                    alt="Dr. Hilary Sillik, MD, board-certified dermatopathologist at Colorado Skin Pathology"
                  />
                </div>
                <figcaption>Dr. Hilary Sillik, MD</figcaption>
              </figure>
              <figure className="physician-card">
                <div className="physician-photo">
                  <img
                    src="/assets/SSzabo-headshot.jpg"
                    alt="Dr. Sarolta K. Szabo, MD, Laboratory Director at Colorado Skin Pathology"
                  />
                </div>
                <figcaption>Dr. Sarolta K. Szabo, MD</figcaption>
              </figure>
            </div>
            <div className="spotlight-copy">
              <h3>Physician Leadership</h3>
              <p>
                Dr. Hilary Sillik, MD, is board-certified in dermatopathology and pathology, completed a Surgical
                Pathology Fellowship at MD Anderson Cancer Center, and was named one of <em>5280</em> Magazine's Top
                Doctors in Pathology. Dr. Sarolta K. Szabo, MD, our Laboratory Director, is a board-certified
                dermatologist and dermatologic surgeon. You know who is reading your slides.
              </p>
            </div>
          </Reveal>

          <Reveal className="spotlight-row reverse stainer-row">
            <div className="spotlight-photo stainer-frame">
              <img
                src="/assets/Lab_Stainer_2019.jpg"
                alt="Leica Spectra Stainer, the first installed in Colorado, at Colorado Skin Pathology"
              />
            </div>
            <div className="spotlight-copy">
              <h3>Advanced Laboratory Technology</h3>
              <p>
                Colorado Skin Pathology installed Colorado's first Leica Spectra Stainer, which uses precision
                agitation technology to keep staining consistent from slide to slide. IHC runs on a Leica Bond Max
                platform. Every special stain and IHC antibody protocol is independently validated and verified
                before it is used on a clinical case.
              </p>
            </div>
          </Reveal>

          <Reveal className="feature-block">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M11 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM17.5 9.5a4 4 0 0 0 0-5M21 21v-2a4 4 0 0 0-2.5-3.7" />
              </svg>
            </div>
            <div className="feature-text">
              <h3 className="feature-title">Clinical Partnership</h3>
              <p>
                We value open communication with referring providers and recognize that collaboration plays an
                important role in achieving meaningful diagnostic outcomes.
              </p>
            </div>
          </Reveal>

          <Reveal className="feature-block">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x={3} y={3} width={7} height={7} rx={1} />
                <rect x={14} y={3} width={7} height={7} rx={1} />
                <rect x={3} y={14} width={7} height={7} rx={1} />
                <rect x={14} y={14} width={7} height={7} rx={1} />
              </svg>
            </div>
            <div className="feature-text">
              <h3 className="feature-title">Comprehensive Diagnostic Support</h3>
              <p>
                Through dermatopathology, histology, immunohistochemistry, and consultation services, we provide
                integrated laboratory support for a wide range of dermatologic conditions.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FOURTH SECTION: PROVIDERS ============ */}
      <section className="section bg-cloud" data-rp="home-providers">
        <div className="container">
          <Reveal className="section-head left">
            <h2>Supporting Healthcare Providers Across Colorado</h2>
            <p className="lede" style={{ marginTop: 'var(--space-4)', maxWidth: '640px' }}>
              Colorado Skin Pathology partners with physicians and healthcare organizations throughout Colorado,
              providing specialized dermatopathology services tailored to the needs of modern clinical practice.
            </p>
            <p style={{ fontWeight: 700, color: 'var(--color-ink)' }}>
              We work with a wide range of healthcare providers, including:
            </p>
          </Reveal>
          <Reveal className="providers-grid">
            {PROVIDER_CHIPS.map((label, i) => (
              <div className="provider-chip" key={label}>
                <ProviderIcon kind={i < 7 ? 'person' : 'building'} />
                <span>{label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <Reveal as="section" className="final-cta" data-rp="home-cta">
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
