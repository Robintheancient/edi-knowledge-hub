// One place for names that are not decided yet. Change here, rebuild, done.
export const SITE = {
  name: 'HealthcareEDIHub',          // brand = domain healthcareedihub.com
  // Header logo: three parts, middle one in the accent color.
  brand: ['Healthcare', 'EDI', 'Hub'] as const,
  // Short line under the header logo (hidden on narrow phones).
  headerTagline: 'From enrollment to payment. Healthcare EDI, decoded.',
  tagline: 'Follow one claim from inside the health plan, in plain English and in X12.',
  author: 'Mohan Bhupathiraju',
  // Copyright holder and site operator (author stays the byline).
  owner: 'Indusvector LLC',
  bookTitle: 'U.S. Healthcare EDI & Payer Operations',
  bookSubtitle: 'A Payer-Side Guide to Enrollment, Claims Adjudication, and Payment',
  // Leave empty until the address exists; pages then say "coming soon".
  contactEmail: '',
  // false = search engines may index (HTTPS enforced on healthcareedihub.com, 2026-12-11).
  noindex: false,
  // Shows the Preview badge and "content in draft" notice while the book is unpublished.
  preview: true,
  lastReviewed: '2026-12-10',
  // Google Analytics 4 measurement ID ('' turns analytics off site-wide).
  gaId: 'G-K5Q6R3XDTB',
  privacyUpdated: '2026-12-12',
};
