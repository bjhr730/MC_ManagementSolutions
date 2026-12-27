/**
 * Compliance and disclosure strings.
 *
 * IMPORTANT — read before launch.
 *
 * The master checklist said to "Review legal disclosures with qualified
 * Virginia professional" and to "Confirm Virginia licensing, DPOR advertising,
 * brokerage disclosures".
 *
 * Read this before trusting the text below: NO ATTORNEY REVIEW HAS HAPPENED.
 * The site launched on 27 December 2026 with Antonio's own wording, his own
 * decision, relayed and recorded here so nobody later mistakes the absence of
 * the banner for a sign-off. The entity name, the brokerage and the licence
 * number are his, given directly; they are facts he supplied, not findings
 * anyone verified against DPOR.
 *
 * `REVIEW_MODE = true` puts a visible banner on every page carrying this text.
 * It is false because the site is live, not because the text was reviewed.
 * Turn it back on if the disclosures are rewritten and need another look.
 */
export const REVIEW_MODE = false;

/**
 * Equal housing statement, in Antonio's wording. This appears in the footer,
 * which renders on every page of the site, because he asked for it on every
 * landing page rather than behind a link.
 */
export const EQUAL_HOUSING =
  'MC Management Solutions of Virginia, LLC is committed to providing ' +
  'equal housing opportunities and conducting business in accordance with ' +
  'all applicable federal, state, and local fair housing laws. We do not ' +
  'discriminate on the basis of any legally protected characteristic.';

/**
 * The full HUD statement, kept for the dedicated /fair-housing page where
 * the longer form and the protected-class list still belong.
 */
export const EQUAL_HOUSING_FULL =
  'We are committed to the letter and spirit of U.S. policy for the ' +
  'achievement of equal housing opportunity throughout the Nation. We ' +
  'encourage and support an affirmative advertising and marketing program ' +
  'in which there are no barriers to obtaining housing because of race, ' +
  'color, religion, sex, handicap, familial status, or national origin.';

/**
 * Virginia Fair Housing Law protects additional classes beyond the federal
 * list. VERIFY this list against the current Virginia Fair Housing Law before
 * launch — the statute has been amended several times in recent years.
 */
export const VA_PROTECTED_CLASSES = [
  'race',
  'color',
  'religion',
  'national origin',
  'sex',
  'pregnancy, childbirth or related medical conditions',
  'elderliness',
  'familial status',
  'disability',
  'source of funds',
  'sexual orientation',
  'gender identity',
  'military status',
] as const;

/**
 * MC Management Solutions' own Virginia firm licence, given by Antonio in
 * December 2026. Shown under the legal name in the footer of every page, at
 * his instruction: no separate licensing section, and no individual broker
 * credentials beside it.
 *
 * This is the first time the site has asserted that the company itself is a
 * licensed Virginia real estate firm. Until now its only licensing claim was
 * that certain services run through a SEPARATELY licensed brokerage, which
 * reads as the company not holding its own. Both statements now appear on
 * the site; that is Antonio's to reconcile, not an error introduced here.
 *
 * The number is distinct from metroHouse's (0226035439, from their own
 * footer). Both carry Virginia's 0226 firm-licence prefix.
 */
export const FIRM_LICENSE = {
  label: 'Licensed Virginia Real Estate Firm',
  number: '0226040625',
} as const;

/**
 * Brokerage identification. Virginia requires licensed firm identification in
 * real estate advertising, and the site states leasing and tenant placement
 * run through a separately licensed Virginia brokerage.
 *
 * REPLACE every field, or remove the leasing claims from the site.
 */
export const BROKERAGE = {
  name: 'REPLACE — licensed brokerage firm name',
  licenseNumber: 'REPLACE — Virginia DPOR firm licence number',
  brokerName: 'Antonio Melendez Cabrera',
  brokerLicenseNumber: 'REPLACE — Virginia DPOR broker licence number',
} as const;

/*
  Shown wherever the site mentions leasing or tenant placement: the footer
  of every page, and each brokerage service on /services.

  Antonio's wording, November 2026, taken from his terms of use. It used to
  say "our affiliated licensed Virginia real estate brokerage, separately
  from the property management services of MC Management Solutions of
  Virginia, LLC", and for a few hours the terms page carried both phrasings
  at once - his in the body, this one in the footer beneath it.

  Affiliated and separately licensed are not the same claim about the
  relationship between the two businesses, and which is accurate is a
  licensing question. He chose this one, so the site now says it one way
  everywhere rather than hedging in two.
*/
export const BROKERAGE_DISCLOSURE =
  'Certain real estate services, including leasing and tenant placement, ' +
  'are provided through a separately licensed Virginia real estate ' +
  'brokerage.';

/**
 * Shown wherever the site discusses fees or management plans.
 *
 * Reworded in November 2026 to drop the phrase "written proposal", which
 * Antonio replaced elsewhere. "In writing" is deliberately kept: the
 * commitment is that fees are disclosed in writing before signing, and
 * dropping that would weaken a disclosure rather than restyle it. The
 * substance is unchanged and still wants an attorney's eye, like the rest
 * of this file.
 */
export const PRICING_DISCLOSURE =
  'Management services and pricing are customized to each property and owner. ' +
  'All applicable fees are disclosed to you in writing, in your proposal and ' +
  'management agreement, before you sign.';

/**
 * The FAQ advertises $0 management termination fees with this qualifier
 * attached. The master checklist requires every advertised commitment to match
 * the signed contract, so the qualifier travels with the claim everywhere.
 */
export const TERMINATION_QUALIFIER =
  'Reasonable notice and any outstanding obligations remain subject to the ' +
  'terms of your management agreement.';

/**
 * Last substantive review of the legal pages. Set this to a real date once an
 * attorney has signed off; until then the pages say so in plain words rather
 * than printing a placeholder at the reader.
 */
export const LEGAL_REVIEW_DATE: string | null = null;

/*
 * Antonio's effective date for the privacy policy and the terms of use,
 * December 2026. It covered the privacy policy alone for a few hours; he
 * then dated the terms to match.
 *
 * Deliberately NOT LEGAL_REVIEW_DATE, which still reads null. The two mean
 * different things and have come apart: this is the date the documents take
 * effect, which Antonio sets, while LEGAL_REVIEW_DATE means an attorney has
 * signed off, which has not happened. The pre-launch notices on both pages
 * still say so.
 *
 * /fair-housing is not dated - he has not given it one - so it still reads
 * "Draft - not yet reviewed".
 *
 * Was "January 2027" until the launch was brought forward. A date a week
 * out is normal for documents timed to a launch, but this launch is now
 * this week, so it would have shipped two documents not yet in effect.
 */
export const LEGAL_EFFECTIVE = 'December 2026';

export const LEGAL_LAST_UPDATED =
  LEGAL_REVIEW_DATE ?? 'Draft — not yet reviewed';
