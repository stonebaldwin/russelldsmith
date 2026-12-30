/** Global site configuration + Russell D. Smith's independent brand details. */

export const SITE = {
  name: "Russell D. Smith",
  logo: "/media/site/rds-logo.svg",
  mark: "/media/site/rds-mark.svg",
  url: "https://russelldsmith.com",
  description:
    "Mortgage guides and calculators from Russell Smith. VA, USDA, FHA, first-time buyer, construction, jumbo and investment property loans in North Carolina, South Carolina and Virginia.",
  locale: "en_US",
} as const;

/** Supply these defaults on routes that replace the layout’s Open Graph metadata. */
export const SOCIAL_CARD = {
  url: "/media/site/og-default-v4.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE.name}, home loan guides and calculators`,
};

export const OPEN_GRAPH = {
  siteName: SITE.name,
  locale: SITE.locale,
  images: [SOCIAL_CARD],
};

export const AUTHOR = {
  name: SITE.name,
  // TODO(compliance): Confirm approved independent title/role wording before public relaunch.
  role: "Mortgage Loan Officer",
  tagline: "The Mortgage Strategist",
  // TODO(compliance): Russell D. Smith's individual NMLS ID — kept cleanly separated
  // from any corporate lender branding; confirm required display wording with compliance.
  nmls: "78989",
  servingArea: "NC, SC & VA",
  photo: "/media/site/russell-smith-headshot.webp",
  /** Black and white, for article bylines. */
  photoBw: "/media/site/russell-smith-headshot-bw.webp",
  bio: "Russell Smith is a mortgage loan officer who lives in Whiteville, North Carolina. He has been in the business 32 years and works with buyers in North Carolina, South Carolina and Virginia. He is known for financing farmland, large acreage and unusual properties.",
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
