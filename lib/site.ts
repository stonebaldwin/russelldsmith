/** Global site configuration + Russell D. Smith's independent brand details. */

export const SITE = {
  name: "Russell Smith",
  /** Header, footer and share image. */
  wordmark: "Russell D. Smith",
  url: "https://russelldsmith.com",
  tagline: "Mortgage guidance you can trust.",
  description:
    "Clear, trustworthy mortgage guidance from Russell Smith on VA, USDA, FHA, first-time buyer, construction, jumbo, and investment property loans across NC, SC & VA.",
  locale: "en_US",
} as const;

export const AUTHOR = {
  name: "Russell Smith",
  // TODO(compliance): Confirm approved independent title/role wording before public relaunch.
  role: "Mortgage Loan Officer",
  tagline: "The Mortgage Strategist",
  // TODO(compliance): Russell D. Smith's individual NMLS ID — kept cleanly separated
  // from any corporate lender branding; confirm required display wording with compliance.
  nmls: "78989",
  servingArea: "NC, SC & VA",
  photo: "/media/site/russell-smith-headshot.webp",
  /** Black and white, for article bylines. */
  studioPhoto: "/media/site/russell-smith-studio-headshot.webp",
  bio: "Russell Smith is a mortgage strategist with 32 years in the business, serving buyers across North Carolina, South Carolina, and Virginia. Guided by faith and grounded in family, he is known for building creative financing strategies, especially for unique properties, large acreage, and farmland that don't fit inside a standard lending box. To Russell, choosing a lender is about far more than numbers: it's about trust and strategy.",
} as const;

/**
 * Russell's direct contact details.
 * TODO(verification): Confirm (910) 352-6344 is approved for personal site use, and
 * configure an approved non-corporate email address here when ready (do not invent one).
 */
export const CONTACT = {
  phone: "(910) 352-6344",
  phoneHref: "tel:+19103526344",
  email: "" as string,
  emailHref: "" as string,
  /** Education/inquiry destination replacing any external lender application link. */
  contactPath: "/contact/",
} as const;

/** Primary call-to-action — routes visitors to /contact/ in education/inquiry mode. */
export const CTA = {
  label: "Contact Russell",
  href: CONTACT.contactPath,
  external: false,
} as const;

export const SOCIAL = {
  facebook: "https://www.facebook.com/RussellTheMortgageStrategist/",
  youtube: "https://www.youtube.com/@RusselltheMortgageStrategist",
  instagram: "https://www.instagram.com/russellthemortgagestrategist/",
  linkedin: "https://www.linkedin.com/in/russellthemortgagestrategist/",
} as const;

/**
 * Individual mortgage disclosure.
 * TODO(compliance): Have Russell and compliance review and sign off on individual
 * NMLS #78989 display wording, Equal Housing Lender notice, and any state/federal
 * advertising requirements before public relaunch. Zero corporate lender branding
 * is permitted on this site.
 */
export const COMPLIANCE = {
  /** Russell D. Smith's individual NMLS ID (pending compliance sign-off). */
  nmlsId: "78989",
  equalHousing: "Equal Housing Lender",
  disclaimer:
    "This website is for educational and informational purposes only and is not a commitment to lend. All loans are subject to credit approval, income verification, and property appraisal. Rates, terms, and programs are subject to change without notice. Information on this site should not be relied upon as financial or legal advice.",
  privacy:
    "We respect your privacy. Personal information submitted through this site is used only to respond to your inquiry and is never sold.",
} as const;
