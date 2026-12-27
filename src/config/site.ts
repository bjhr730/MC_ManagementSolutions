/**
 * Single source of truth for every real-world fact about the business.
 *
 * Everything marked REPLACE is a placeholder that must be filled in before
 * launch. Nothing here is invented: no phone number, address, licence number
 * or statistic is guessed at. Search the repo for "REPLACE" to find them all.
 */

/**
 * Search engines are kept out until this is explicitly turned on.
 *
 * The site carries placeholder contact details and unreviewed legal text
 * before launch, and a staging deployment is a real, crawlable origin. An
 * indexed pre-launch copy competes with the real site and puts draft
 * disclosures in front of the public, so the safe default is "no".
 *
 * Set SITE_INDEXABLE="true" in the production environment at launch.
 */
/*
  String() is not decoration. Vite parses env values that look like literals,
  so SITE_INDEXABLE="true" arrives here as the BOOLEAN true, while the same
  variable read through process.env is the STRING "true". The original
  `=== 'true'` compared a boolean against a string, never matched, and left
  the site noindex even when the variable was set correctly in production -
  with a green build either way, because nothing here can fail. Launch day
  found it. String() accepts both forms; an unset variable stringifies to
  "undefined" and stays false, which is the safe direction.
*/
export const INDEXABLE: boolean =
  String(import.meta.env.SITE_INDEXABLE) === 'true';

export const SITE_URL: string = (
  import.meta.env.SITE_URL ?? 'https://replace-me.example.com'
).replace(/\/$/, '');

/** Public-facing brand name, used in headings and nav. */
export const BRAND = 'MC Management Solutions';

/** Full legal entity. Required in advertising alongside the brand name. */
export const LEGAL_ENTITY = 'MC Management Solutions of Virginia, LLC';

export const TAGLINE = 'Your Property. Our Responsibility.';

/*
  The mail domain, in one place. Real as of November 2026: Antonio settled
  on mcmanagementsolutions.com, so info@ and antonio@ below are now live
  addresses rather than placeholders.

  Two consequences worth knowing. The launch preflight in astro.config.mjs
  no longer blocks on this, so it is SITE_URL that now stands between the
  site and SITE_INDEXABLE="true". And isPlaceholder() in src/lib/schema.ts
  stops suppressing the address, so the business email is published in the
  LocalBusiness structured data - which is correct, and is the first time
  that has been true.

  The mailbox has to exist before launch. A published address that bounces
  loses the enquiry and the owner does not write twice.
*/
const EMAIL_DOMAIN = 'mcmanagementsolutions.com';

/** Name, address, phone — also feeds the LocalBusiness structured data. */
export const CONTACT = {
  phone: '(703) 869-5034',
  phoneHref: 'tel:+17038695034',
  /**
   * The business inbox. Everywhere a general enquiry belongs: the footer,
   * the contact page, and the three legal pages.
   */
  email: `info@${EMAIL_DOMAIN}`,
  /**
   * Antonio directly, for an owner who would rather not go through the
   * general inbox. Shown beside it on the contact page, never instead of
   * it - a sole proprietor's personal address as the only route in is a
   * single point of failure the moment he is away.
   */
  founderEmail: `antonio@${EMAIL_DOMAIN}`,
  address: {
    street: '801 N. Pitt St. 120',
    city: 'Alexandria',
    region: 'VA',
    postalCode: '22314',
    country: 'US',
  },
} as const;

/** The address as it is written out, one line per line. */
export const ADDRESS_LINES: readonly string[] = [
  CONTACT.address.street,
  `${CONTACT.address.city}, ${CONTACT.address.region} ${CONTACT.address.postalCode}`,
];

/**
 * Google's documented Maps URL format: no API key, no script, and on a phone
 * it opens the Maps app rather than the browser. Built from the address above
 * so the pin cannot drift from the text.
 */
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS_LINES.join(', ')
)}`;

/** Hours of operation, as Antonio worded them. */
export const HOURS = {
  heading: 'Business Hours',
  lines: [
    'Monday – Friday: 9:00 AM – 5:00 PM',
    'Saturday – Sunday: Appointment Only',
  ],
  flexibility: 'Flexible appointments available outside regular business hours.',
  appointments:
    'For your convenience, meetings are scheduled by appointment. Existing ' +
    'residents may submit maintenance requests through our online resident ' +
    'portal, with emergency maintenance assistance available 24/7.',
} as const;

export const SERVICE_AREA_HEADING =
  'Locally Experienced. Proudly Serving Northern Virginia.';

/**
 * Counties and the communities served within them. Confirm against where the
 * business is actually licensed and willing to operate before launch.
 */
export interface ServiceArea {
  readonly county: string;
  readonly places: readonly string[];
  /** Appended after the place list, e.g. "and surrounding communities". */
  readonly suffix?: string;
}

export const SERVICE_AREAS: readonly ServiceArea[] = [
  {
    county: 'Arlington County',
    places: ['Arlington', 'Rosslyn', 'Clarendon', 'Ballston', 'Crystal City'],
  },
  {
    county: 'City of Alexandria',
    places: [],
    suffix: 'Alexandria and surrounding communities',
  },
  {
    county: 'Fairfax County',
    places: [
      'Fairfax',
      'McLean',
      'Tysons',
      'Vienna',
      'Falls Church',
      'Reston',
      'Herndon',
      'Springfield',
      'Burke',
      'Centreville',
      'Chantilly',
    ],
  },
  {
    county: 'Loudoun County',
    places: ['Ashburn', 'Sterling', 'Leesburg'],
    suffix: 'and surrounding communities',
  },
  {
    county: 'Prince William County',
    places: ['Manassas', 'Gainesville', 'Haymarket', 'Woodbridge'],
    suffix: 'and surrounding communities',
  },
];

/** Flat county list, for structured data and short prose mentions. */
export const SERVICE_COUNTIES: readonly string[] = SERVICE_AREAS.map(
  (area) => area.county
);

/**
 * The same places with "County" and "City of" dropped, for the tight line
 * under the home page headline. Derived rather than typed out a second time,
 * so adding a county in one place cannot leave the home page behind.
 */
export const SERVICE_COUNTIES_SHORT: readonly string[] = SERVICE_COUNTIES.map(
  (county) => county.replace(/^City of /, '').replace(/ County$/, '')
);

/**
 * Buildium portals.
 *
 * These were behind one boolean, on the assumption both would arrive
 * together. They did not: the Resident Center went live on its own, so the
 * two are tracked separately and the site tells the truth about each.
 *
 * The owner door is /Manager, found in December 2026 on the resident login
 * page itself - "Property manager, rental owner, or vendor? Sign in here".
 * Buildium puts all three behind one sign-in, which is why probing /Owner,
 * /Owners and /RentalOwner only ever returned 404 and the owner portal
 * looked as though it did not exist.
 *
 * A portal is live when its URL is set. null means "being set up", and the
 * page says so rather than shipping a button that goes nowhere. The master
 * checklist is explicit: "Add portal links and Buildium mention only when
 * live", and that now resolves per portal rather than for both at once.
 *
 * The resident URL is the login page, not /resident. The latter is a public
 * "Home" page whose own content links on to /Resident/portal/login, so
 * sending a tenant there costs them a click on a button that already says
 * "Access Tenant Portal". It is also the https form on purpose: http 301s
 * to it, so linking http would add a redirect, over plaintext first.
 *
 * The subdomain moved from antmlndz to mcmanagementsolutions in December
 * 2026. Check these by their FINAL url, not their status: a dead Buildium
 * account still answers 200 and redirects to
 * /Resident/PublicPages/Error.aspx?errType=InvalidAccount, so a status
 * check calls a broken portal healthy. The old subdomain does exactly that
 * today.
 *
 * Link the /Manager entry point, never a URL copied out of a browser after
 * signing in. Those carry nonce, state, code_challenge and authFlowKey from
 * one login attempt and stop working within minutes; /Manager mints a fresh
 * set on every visit.
 */
type PortalUrl = string | null;

export const PORTALS: { owner: PortalUrl; tenant: PortalUrl } = {
  owner: 'https://mcmanagementsolutions.managebuilding.com/Manager',
  tenant: 'https://mcmanagementsolutions.managebuilding.com/Resident/portal/login',
};

export const OWNER_PORTAL_LIVE = PORTALS.owner !== null;
export const TENANT_PORTAL_LIVE = PORTALS.tenant !== null;

/** Any portal at all: what decides whether /portals is worth linking. */
export const PORTALS_LIVE = OWNER_PORTAL_LIVE || TENANT_PORTAL_LIVE;

/*
 * EMERGENCY_MAINTENANCE - three vendor lines - was removed in December 2026.
 * Antonio replaced a sitewide list with the move-in packet, which is
 * property-specific; a shared list could send a tenant to a vendor who does
 * not cover their building. The numbers are in git history if they are ever
 * wanted back.
 */

/**
 * Resolved portal destinations: the real thing, or the holding page.
 *
 * Tenant Portal goes to /tenant-portal whether or not the portal itself is
 * live. That used to be because the emergency maintenance numbers sat
 * behind the link; since those went, it is because the page carries the
 * maintenance-request route and the move-in guide. The Buildium login lives
 * on that page and is still gated on PORTALS_LIVE.
 */
export const PORTAL_LINKS = [
  {
    label: 'Owner Portal',
    href: PORTALS.owner ?? '/portals',
    live: OWNER_PORTAL_LIVE,
  },
  {
    label: 'Tenant Portal',
    href: '/tenant-portal',
    live: TENANT_PORTAL_LIVE,
  },
] as const;

/**
 * Antonio's separate real estate brokerage site, cross-linked from Meet the
 * Founder and the footer.
 *
 * `href` must point at the brokerage's own site and `brokerage` must name the
 * licensed firm. Virginia advertising rules require the firm to be identified,
 * and both principal brokers should approve this wording before it is public.
 * While `href` is null nothing renders.
 */
export const BROKERAGE_SITE: {
  href: string | null;
  brokerage: string;
} = {
  /*
    Metro House, December 2026. Same office as this company - 801 N Pitt
    St, Suite 120, Alexandria - which is what makes the affiliation real
    rather than a claim.

    Setting href is what publishes the cross-link on /founder: the page
    swaps its "not live yet" notice for the button. Their own footer
    identifies them as "Metro House, Licensed 0226035439 in VA"; that
    number is deliberately not copied into compliance.ts, because firm
    identification in Virginia advertising should come from Antonio or
    DPOR, not from reading a third party's stylesheet.
  */
  href: 'https://metrohouserealestate.com/',
  /*
   * Antonio's spelling, December 2026: lowercase m, as the brokerage's own
   * site styles it in its page title. Their footer licence line reads
   * "Metro House" instead, so the legal firm name and the brand styling may
   * not be the same string - worth confirming before launch, since this is
   * firm identification in real estate advertising.
   *
   * Nothing on the site starts a sentence with it, so the lowercase m never
   * lands at a capital position. Check that if you reuse this constant.
   */
  brokerage: 'metroHouse Real Estate',
};

/**
 * Social profiles. A null href renders the entry as "coming soon" in the
 * footer rather than hiding it or linking nowhere; set the URL and it becomes
 * an ordinary link with no other change.
 */
export const SOCIAL: { label: string; href: string | null }[] = [
  { label: 'Instagram', href: null }, // REPLACE when the account is live
];

/**
 * `icon` names a file in `src/assets/nav/`, generated from Antonio's PNGs by
 * `scripts/prepare-nav-icons.mjs`. Adding an item here without adding its
 * icon is a build error, not a silently missing picture: see NavIcon.astro.
 */
export const NAV = [
  { href: '/services', label: 'Services', icon: 'services' },
  { href: '/management-plans', label: 'Management Plans', icon: 'management-plans' },
  { href: '/why-us', label: 'Why Choose Us', icon: 'why-us' },
  { href: '/about', label: 'About', icon: 'about' },
  { href: '/tools', label: 'Tools', icon: 'tools' },
  { href: '/faq', label: 'FAQ', icon: 'faq' },
  { href: '/contact', label: 'Contact Us', icon: 'contact' },
] as const;

export const FOOTER_NAV = {
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/founder', label: 'Meet the Founder' },
    { href: '/philosophy', label: 'Our Philosophy' },
    { href: '/why-us', label: 'Why Choose Us' },
  ],
  services: [
    { href: '/services', label: 'Our Services' },
    { href: '/management-plans', label: 'Management Plans' },
    // Two tools live here now, and the pricing comparison leads.
    { href: '/tools', label: 'Owner Tools' },
    { href: '/faq', label: 'Frequently Asked Questions' },
    { href: '/portals', label: 'Owner & Resident Portals' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Use' },
    { href: '/fair-housing', label: 'Fair Housing' },
    { href: '/accessibility', label: 'Accessibility' },
  ],
} as const;
