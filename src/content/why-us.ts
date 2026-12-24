/**
 * "Why Choose Us: owner-investor perspective, experience, transparency,
 * personalized attention" (MA_Website_Development_Checklist.pdf).
 *
 * Antonio's wording, December 2026, replacing the set written from his
 * founder bio and FAQ. Three things changed beyond the phrasing:
 *
 * - It speaks as a company throughout. The old first reason read "Antonio
 *   is ... He understands ... he makes those same decisions for his own
 *   properties", four singular references in one paragraph, which was the
 *   last of those left on the site outside /founder.
 * - It drops "approximately 60 residential properties". A published door
 *   count is a factual claim; this makes none.
 * - It drops "A licensed broker on your property". The credential still
 *   appears in the home page hero and on /founder.
 *
 * Reason 06 states the termination-fee claim flat. The section below the
 * list on /why-us carries TERMINATION_QUALIFIER beside the fuller version,
 * so the qualifier is still on the page, just not on the card.
 */

export interface Reason {
  readonly title: string;
  readonly body: string;
}

export const REASONS: readonly Reason[] = [
  {
    title: 'An Owner’s Perspective',
    body:
      'We approach every property with the mindset of an owner, balancing ' +
      'rental income, responsible expenses, and long-term property value.',
  },
  {
    title: 'Experience Across Portfolios',
    body:
      'From individual rental homes to larger residential portfolios, our ' +
      'experience allows us to adapt to different properties and ownership ' +
      'goals.',
  },
  {
    title: 'Transparency Comes Standard',
    body:
      'Clear pricing, detailed financial reporting, and proactive ' +
      'communication keep you informed and in control of your investment.',
  },
  {
    title: 'Management on Your Terms',
    body:
      'Whether you prefer to stay involved or take a hands-off approach, ' +
      'we tailor our management services to your needs.',
  },
  {
    title: 'Local Knowledge. Strategic Decisions.',
    body:
      'Our understanding of the Northern Virginia rental market supports ' +
      'informed pricing, leasing, and renewal strategies.',
  },
  {
    title: 'No Termination Fees',
    body:
      'We believe in earning your business through performance, service, ' +
      'and trust—not termination penalties.',
  },
];
