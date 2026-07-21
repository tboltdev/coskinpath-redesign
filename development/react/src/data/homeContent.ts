// Verbatim content ported from design/html/home.html. Do not reword,
// summarize, or invent — every string here traces to the approved HTML.

export interface ServiceCard {
  iconPath: string; // path.d for the service icon (kept verbatim from source)
  title: string;
  body: string;
  linkLabel: string;
  href: string;
}

export const SERVICE_CARDS: ServiceCard[] = [
  {
    iconPath:
      'M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1',
    title: 'Dermatopathology',
    body:
      'Microscopic evaluation of skin biopsy specimens across inflammatory skin diseases, benign and melanocytic lesions, and cutaneous malignancies — read by a board-certified dermatopathologist, not a generalist covering multiple organ systems.',
    linkLabel: 'Learn More',
    href: '/dermatopathology',
  },
  {
    iconPath: 'M8 8h8M8 12h8M8 16h5',
    title: 'Histology Laboratory Services',
    body:
      'Tissue processing, embedding, sectioning, and staining performed on validated Leica and Milestone platforms, producing consistent, diagnostic-quality slides case after case.',
    linkLabel: 'Explore Histology',
    href: '/histology',
  },
  {
    iconPath: 'M9 3H5a2 2 0 0 0-2 2v4M15 3h4a2 2 0 0 1 2 2v4M9 21H5a2 2 0 0 1-2-2v-4M15 21h4a2 2 0 0 0 2-2v-4',
    title: 'Immunohistochemistry (IHC)',
    body:
      'IHC and special stains run on the Leica Bond Max, with multiplex antibody capability for selected applications, to resolve challenging differential diagnoses when morphology alone is not sufficient.',
    linkLabel: 'Discover IHC',
    href: '/ihc-special-stains',
  },
  {
    iconPath: 'M8 10h8M8 14h5M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
    title: 'Consultations & Second Opinions',
    body:
      'Dermatopathology consultation for complex or diagnostically ambiguous cases requiring additional evaluation and clinicopathologic correlation with the referring physician.',
    linkLabel: 'Discover More',
    href: '/consultations-second-opinions',
  },
];

export const PROVIDER_CHIPS: string[] = [
  'Dermatologists',
  'Mohs Surgeons',
  'Plastic Surgeons',
  'Family Medicine Physicians',
  'Internal Medicine Physicians',
  'Primary Care Providers',
  'General Surgeons',
  'Community Health Clinics',
  'Multi-Specialty Medical Practices',
];
