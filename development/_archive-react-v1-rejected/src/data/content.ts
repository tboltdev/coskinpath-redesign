// LOCKED CONTENT — sourced verbatim from content/home.md, content/about.md, and
// design/html/{home,about}.html (which are themselves HTML-first restyles of the
// same locked copy — see design/DESIGN.md "Status"). Do NOT paraphrase, pad, or
// invent copy here. Bold/italic spans use a tiny **bold** / _italic_ inline
// markup, rendered by <RichText/> (src/components/shared/RichText.tsx) — this
// keeps the data file plain strings while preserving the source's inline emphasis.
//
// Brand facts (NAP, socials, logo) verified in assessment/extraction/site-manifest.json
// and Context/brand-guidelines.md.

export const SITE = {
  name: 'Colorado Skin Pathology',
  tagline: 'Higher Level of Quality, Higher Level of Trust.',
  phoneDisplay: '303.558.7090',
  phoneHref: 'tel:+13035587090',
  faxDisplay: 'Fax 303.997.2115',
  email: 'lab@coskinpath.com',
  addressLine1: '206 W County Line Road, Suite 245',
  addressLine2: 'Highlands Ranch, CO 80129',
  facebookUrl: 'https://www.facebook.com/CoSkinPath/',
  linkedinUrl: 'https://www.linkedin.com/company/colorado-skin-path',
  logoUrl: '/assets/CoSkinPath-Logo.png',
  logoWhiteUrl: '/assets/CoSkinPath-Logo-White.png',
}

export interface NavItem {
  label: string
  href: string
  external?: boolean
  placeholder?: boolean // not-yet-built IA page (Services/Clinicians/Patients/Contact) — held pending copy
}

// Nav set mirrors the design brief's superset IA. Home + About are real routes;
// the rest are held pending their content (Context/project-decisions.md) and
// point at '#' rather than fabricating destinations/content.
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '#', placeholder: true },
  { label: 'For Clinicians', href: '#', placeholder: true },
  { label: 'For Patients', href: '#', placeholder: true },
  { label: 'Contact', href: '#', placeholder: true },
]

export const META = {
  home: {
    title: 'Dermatopathology Lab in Denver | Colorado Skin Pathology',
    description:
      'Independent, CAP-accredited dermatopathology lab in Highlands Ranch, CO. Board-certified dermatopathologists serving Denver-area referring physicians.',
  },
  about: {
    title: 'About Colorado Skin Pathology | Our Dermatopathologists',
    description:
      "Meet Dr. Hilary Sillik and Dr. Sarolta Szabo. An independent, CAP-accredited dermatopathology lab in Highlands Ranch, CO, serving Denver-area physicians.",
  },
}

// ---------------------------------------------------------------------------
// TRUST BAR — shared, identical on Home + About
// ---------------------------------------------------------------------------
export const TRUST_BAR = {
  items: [
    { icon: 'shield', text: 'CAP-Accredited Laboratory' },
    { icon: 'users', text: 'Board-Certified Dermatopathologists' },
    { icon: 'microscope', text: 'First Leica Spectra Stainer Installation in Colorado' },
    { icon: 'pin', text: 'Highlands Ranch, CO' },
  ],
  quote: 'Higher Level of Quality, Higher Level of Trust',
}

// ---------------------------------------------------------------------------
// HOME
// ---------------------------------------------------------------------------
export const HOME = {
  hero: {
    h1: 'Trusted Dermatopathology Laboratory for Diagnostic Confidence',
    paragraphs: [
      'Trust is earned in specifics. Colorado Skin Pathology is an independent, CAP-accredited dermatopathology laboratory in Highlands Ranch, serving dermatologists, Mohs surgeons, and referring physicians across the Denver metro and the Front Range.',
      'A board-certified dermatopathologist reads your cases. A board-certified dermatologist and dermatologic surgeon directs the laboratory — a physician who has made the same treatment decisions you make, on the strength of a pathology report. We diagnose diseases of the skin, hair, and nails, and nothing else.',
    ],
    primaryCta: 'Submit a Case (Physician Portal)',
    secondaryCta: 'Speak With a Pathologist',
    image: '/assets/Lab_Stainer_2019.jpg',
    imageAlt: 'Leica Spectra Stainer inside the Colorado Skin Pathology laboratory — the first installed in Colorado',
    badgeImage: '/assets/CAP_Cert_Large.png',
    badgeAlt: 'College of American Pathologists (CAP) Accredited',
    badgeText: 'CAP\nAccredited',
  },
  firstSection: {
    h2: 'Confidence Begins with the Right Dermatopathology Partner',
    paragraphs: [
      "A skin biopsy is rarely a routine specimen. The distinction between a dysplastic nevus and early melanoma, or between an inflammatory dermatosis and cutaneous lymphoma, can turn on subtle morphologic detail. Colorado Skin Pathology reads dermatopathology exclusively, so that detail receives a subspecialist's full attention.",
      "Whether you're an independent practice or a multi-location dermatology group, we provide dermatopathology services designed to support your workflow and the clinical decisions that follow each report.",
    ],
    image: '/assets/placeholder-lab-microscope.jpg',
    imageAlt:
      'Laboratory technician preparing a specimen for microscopic evaluation (placeholder — to be replaced with client-supplied lab photography)',
    isPlaceholderPhoto: true,
    listLead: 'Our Commitment to Dermatology Practices:',
    items: [
      'Dermatopathology read by a board-certified dermatopathologist',
      'Special stains and IHC protocols independently validated before clinical use',
      'Direct communication with a small, named physician team',
      'A streamlined experience from specimen submission to results',
    ],
  },
  services: {
    h2: 'Specialized Services Designed Around Your Practice',
    intro:
      'Colorado Skin Pathology offers a full range of dermatopathology laboratory services designed to support physicians at every stage of the diagnostic process.',
    cards: [
      {
        icon: 'microscope',
        title: 'Dermatopathology',
        body: 'Microscopic evaluation of skin biopsy specimens across inflammatory skin diseases, benign and melanocytic lesions, and cutaneous malignancies — read by a board-certified dermatopathologist, not a generalist covering multiple organ systems.',
        linkText: 'Learn More',
      },
      {
        icon: 'layers',
        title: 'Histology Laboratory Services',
        body: 'Tissue processing, embedding, sectioning, and staining performed on validated Leica and Milestone platforms, producing consistent, diagnostic-quality slides case after case.',
        linkText: 'Explore Histology',
      },
      {
        icon: 'flask',
        title: 'Immunohistochemistry (IHC)',
        body: 'IHC and special stains run on the Leica Bond Max, with multiplex antibody capability for selected applications, to resolve challenging differential diagnoses when morphology alone is not sufficient.',
        linkText: 'Discover IHC',
      },
      {
        icon: 'chat',
        title: 'Consultations & Second Opinions',
        body: 'Dermatopathology consultation for complex or diagnostically ambiguous cases requiring additional evaluation and clinicopathologic correlation with the referring physician.',
        linkText: 'Discover More',
      },
    ],
  },
  features: {
    h2: 'Focused on More Than a Diagnosis',
    intro:
      'Every pathology report represents a clinical decision. Colorado Skin Pathology approaches each case with specialized expertise, validated laboratory process, and open communication with the physician who ordered it.',
    items: [
      {
        icon: 'shield',
        title: 'Specialized Skin Pathology',
        body: 'Our exclusive focus on dermatopathology allows us to concentrate on the unique diagnostic challenges associated with diseases of the skin, hair, and nails. No other organ system competes for bench time or attention.',
      },
      {
        icon: 'users',
        title: 'Physician Leadership',
        body: "Dr. Hilary Sillik, MD, is board-certified in dermatopathology and pathology, completed a Surgical Pathology Fellowship at MD Anderson Cancer Center, and was named one of _5280_ Magazine's Top Doctors in Pathology. Dr. Sarolta K. Szabo, MD, our Laboratory Director, is a board-certified dermatologist and dermatologic surgeon. You know who is reading your slides.",
        media: { image: '/assets/HSillik-headshot.jpg', name: 'Dr. Hilary Sillik, MD' },
      },
      {
        icon: 'microscope',
        title: 'Advanced Laboratory Technology',
        body: "Colorado Skin Pathology installed Colorado's first Leica Spectra Stainer, which uses precision agitation technology to keep staining consistent from slide to slide. IHC runs on a Leica Bond Max platform. Every special stain and IHC antibody protocol is independently validated and verified before it is used on a clinical case.",
      },
      {
        icon: 'handshake',
        title: 'Clinical Partnership',
        body: 'We value open communication with referring providers and recognize that collaboration plays an important role in achieving meaningful diagnostic outcomes.',
      },
      {
        icon: 'grid',
        title: 'Comprehensive Diagnostic Support',
        body: 'Through dermatopathology, histology, immunohistochemistry, and consultation services, we provide integrated laboratory support for a wide range of dermatologic conditions.',
      },
    ],
  },
  providers: {
    h2: 'Supporting Healthcare Providers Across Colorado',
    introLg:
      'Colorado Skin Pathology partners with physicians and healthcare organizations throughout Colorado, providing specialized dermatopathology services tailored to the needs of modern clinical practice.',
    intro: 'We work with a wide range of healthcare providers, including:',
    chips: [
      'Dermatologists',
      'Mohs Surgeons',
      'Plastic Surgeons',
      'Family Medicine Physicians',
      'Internal Medicine Physicians',
      'Primary Care Providers',
      'General Surgeons',
      'Community Health Clinics',
      'Multi-Specialty Medical Practices',
    ],
  },
  finalCta: {
    h2: 'Take the Next Step with Colorado Skin Pathology',
    body: "Whether you're evaluating a new dermatopathology laboratory or looking to establish a trusted pathology partnership, our team is here to answer your questions and discuss how Colorado Skin Pathology can support your practice.",
    primaryCta: 'Submit a Case',
    secondaryCta: 'Connect With Our Team',
  },
}

// ---------------------------------------------------------------------------
// ABOUT
// ---------------------------------------------------------------------------
export const ABOUT = {
  hero: {
    h1: 'Dedicated to Specialized Dermatopathology',
    paragraphsLg: [
      'Colorado Skin Pathology is an independent dermatopathology laboratory in Highlands Ranch, Colorado, dedicated exclusively to the diagnosis of diseases of the skin, hair, and nails. We support dermatologists, surgeons, and referring physicians across the Denver metro and the Front Range.',
      'Every skin biopsy represents an important step in patient care. Our laboratory combines subspecialty expertise, advanced laboratory technology, and a collaborative approach to provide clinically meaningful pathology services that support informed diagnostic and treatment decisions.',
    ],
    paragraph:
      'Whether evaluating routine specimens or more complex dermatologic conditions, Colorado Skin Pathology is committed to delivering dependable laboratory services while fostering strong partnerships with the healthcare providers we serve.',
    image: '/assets/placeholder-lab-tubes.jpg',
    imageAlt: 'Laboratory specimen tubes in a rack (placeholder — to be replaced with client-supplied lab photography)',
    isPlaceholderPhoto: true,
  },
  approach: {
    h2: 'Our Approach: Focused Expertise. Meaningful Collaboration.',
    introLg:
      'At Colorado Skin Pathology, we believe dermatopathology is more than the microscopic evaluation of tissue — it is an essential part of the clinical decision-making process. Our approach is built around supporting referring physicians through every stage of the diagnostic process.',
    listLead: 'We do this by focusing on:',
    items: [
      {
        lead: 'Specialized Dermatopathology',
        body: 'Dedicated exclusively to the diagnosis of diseases affecting the skin, hair, and nails. No other organ system competes for bench time or attention.',
      },
      {
        lead: 'Clinical Collaboration',
        body: 'Integrating clinical information with microscopic findings to support meaningful pathology interpretation, by physicians who understand the treatment decisions downstream of the report.',
      },
      {
        lead: 'Clear Communication',
        body: 'Referring providers work with a small, named physician team rather than an anonymous national network.',
      },
      {
        lead: 'Consistent Laboratory Standards',
        body: 'Following validated laboratory procedures that support dependable diagnostic evaluation.',
      },
    ],
  },
  laboratory: {
    h2: 'Our Laboratory: Built on Precision and Consistency',
    paragraphs: [
      'At Colorado Skin Pathology, our laboratory is equipped with advanced Leica and Milestone technology to support consistent tissue processing, slide preparation, and diagnostic evaluation. We were the first laboratory in Colorado to install the **Leica Spectra Stainer**, utilizing precision agitation technology to promote even reagent distribution and consistent tissue staining.',
      "Our **Leica Bond Max** platform supports precise and efficient immunohistochemistry (IHC) staining, including multiplex antibody capabilities for selected applications. To maintain high laboratory standards, all special stains and immunohistochemistry antibody protocols are independently validated and verified before clinical use — not deployed on a vendor's default calibration.",
    ],
    image: '/assets/Lab_Stainer_2019.jpg',
    imageAlt: 'Leica Spectra Stainer at Colorado Skin Pathology',
    caption: 'First Leica Spectra Stainer Installation in Colorado',
    highlightsH3: 'Laboratory Highlights',
    highlights: [
      'Advanced Leica & Milestone Systems',
      'First Leica Spectra Stainer Installation in Colorado',
      'Leica Bond Max for Immunohistochemistry (IHC)',
      'Independently Validated Special Stains & IHC Protocols',
      'CAP-Accredited Laboratory',
    ],
  },
  leadership: {
    h2: 'Meet Our Leadership',
    team: [
      {
        name: 'Dr. Hilary Sillik, MD',
        credential: 'Board-Certified Dermatopathologist & Pathologist',
        photo: '/assets/HSillik-headshot.jpg',
        bio: [
          'Dr. Hilary Sillik is board-certified in both dermatopathology and pathology. She earned her medical degree and completed her residency in anatomic and clinical pathology at the **University of Colorado**, where she developed a strong foundation in diagnostic pathology.',
          'She subsequently completed a **Surgical Pathology Fellowship** at **MD Anderson Cancer Center**, followed by a **Dermatopathology Fellowship** at the University of Colorado. During her fellowship, she also began her academic career as a faculty member, contributing to medical education and academic pathology.',
          'Dr. Sillik later served as an attending pathologist at **Denver Health**, where she spent six years actively involved in patient care, resident education, and research. Throughout her career, she has remained committed to advancing dermatopathology through teaching, collaboration, and continued professional development.',
          "In recognition of her contributions to pathology, Dr. Sillik was named one of _5280_ Magazine's Top Doctors in Pathology.",
        ],
      },
      {
        name: 'Dr. Sarolta K. Szabo, MD',
        credential: 'Laboratory Director',
        photo: null, // no headshot supplied yet — renders "SS" monogram, NOT a fabricated photo
        avatarInitials: 'SS',
        bio: [
          'Dr. Sarolta K. Szabo is a board-certified dermatologist and dermatologic surgeon — an unusual background for a laboratory director, and a deliberate one. She has diagnosed and treated skin disease directly, performed dermatologic surgery, and made the same downstream treatment calls that referring physicians make every day on the strength of a pathology report.',
          'She earned her medical degree **cum laude** from the **University of Szeged Medical School** in Hungary, where she received multiple awards for academic achievement and clinical research during her medical training.',
          'She completed her internship in Internal Medicine and residency in Dermatology at **Case Western Reserve University** in Cleveland, Ohio. During her residency, she received several distinguished honors, including an award from the **National Institutes of Health (NIH)** and an **Award of Excellence in Dermatopathology** from the **American Society for Dermatopathology**. She also served as **Academic Chief Resident** during her final year of training.',
          'Throughout her career, Dr. Szabo has remained active in clinical research, medical education, and professional organizations. As **Laboratory Director** at Colorado Skin Pathology, she brings a treating dermatologist\'s vantage point to every operational and quality decision the laboratory makes.',
        ],
      },
    ],
  },
  why: {
    h2: 'Why Colorado Skin Pathology',
    introLg:
      'Colorado Skin Pathology is built around the needs of referring healthcare providers. Our laboratory combines specialized dermatopathology expertise with advanced laboratory capabilities to support physicians throughout the diagnostic process.',
    listLead: 'Our commitment is reflected in:',
    items: [
      { lead: 'Specialized Dermatopathology', body: 'focused exclusively on diseases of the skin, hair, and nails.' },
      {
        lead: 'Experienced Physician Leadership',
        body: 'with advanced training in dermatopathology, pathology, and dermatology — physicians you can name.',
      },
      {
        lead: 'Advanced Laboratory Technology',
        body: "supporting histology and immunohistochemistry workflows, including Colorado's first Leica Spectra Stainer.",
      },
      { lead: 'Collaborative Communication', body: 'that promotes meaningful clinicopathologic correlation.' },
      {
        lead: 'Validated Laboratory Processes',
        body: 'designed to support consistent and dependable diagnostic evaluation.',
      },
      {
        lead: 'Local and Independent',
        body: 'based in Highlands Ranch, serving Denver metro and the Front Range.',
      },
    ],
  },
  finalCta: {
    h2: 'Take the Next Step with Colorado Skin Pathology',
    body: "Whether you're exploring a new dermatopathology laboratory or looking to establish a trusted pathology partnership, our team is here to answer your questions and discuss how Colorado Skin Pathology can support your practice.",
    button: 'Connect With Our Team',
  },
}
