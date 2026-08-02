// Global chrome — verbatim from design/html/*.html (byte-identical shared
// shell across all seven approved pages). Do not invent or reword.

export const PHONE_DISPLAY = '303.558.7090';
export const PHONE_HREF = 'tel:+13035587090';
export const EMAIL = 'lab@coskinpath.com';
export const EMAIL_HREF = 'mailto:lab@coskinpath.com';
export const ADDRESS_LINE = '206 W County Line Road, Suite 245, Highlands Ranch, CO 80129';
export const ADDRESS_LINE1 = '206 W County Line Road, Suite 245';
export const ADDRESS_LINE2 = 'Highlands Ranch, CO 80129';
export const FAX_DISPLAY = 'Fax: 303.997.2115';
export const PHYSICIAN_PORTAL_URL = 'https://csp.ligolab.com:5001/LigoLabServer/connect/login';
export const FACEBOOK_URL = 'https://www.facebook.com/CoSkinPath/';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/colorado-skin-path';

export interface ServiceItem {
  label: string;
  path: string;
}

// Services disclosure children — verbatim labels + routes, per DESIGN.md
// "Navigation — FINALISED". Order is load-bearing (matches the source).
export const SERVICE_ITEMS: ServiceItem[] = [
  { label: 'Dermatopathology', path: '/dermatopathology' },
  { label: 'Histology Laboratory Services', path: '/histology' },
  { label: 'Immunohistochemistry (IHC) & Special Stains', path: '/ihc-special-stains' },
  { label: 'Consultations & Second Opinions', path: '/consultations-second-opinions' },
];

export const SERVICE_PATHS = SERVICE_ITEMS.map((s) => s.path);

export const COPYRIGHT = '© 2026 Colorado Skin Pathology. All rights reserved.';

export const FOOTER_TAGLINE =
  'Independent, CAP-accredited dermatopathology laboratory serving Denver-area referring physicians.';
