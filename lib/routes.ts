/**
 * Static route definitions — the single source of truth for the landing pages
 * and core pages. Used by the sitemap, the manifest builder, the redirect test,
 * and the site nav. Landing pages exist because they are 301 destinations for
 * high-authority legacy root URLs (migration brief section 6.1).
 */

export interface LandingPage {
  slug: string;
  /** H1 / card title */
  title: string;
  /** short nav label */
  nav: string;
  /** meta description + hero dek */
  description: string;
  /** which loan category (slug) this page features, if any */
  category?: string;
  /** kind of page for rendering */
  kind: "loan" | "tool";
  /** calculator slugs (lib/calculators.ts) to surface on this page */
  calculators?: string[];
  /** optional real photo for the page header (public path + alt + caption) */
  hero?: { src: string; alt: string; caption?: string };
}

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "va-loans",
    title: "VA Loans",
    nav: "VA Loans",
    description:
      "If you’ve served, start with your Certificate of Eligibility. Then check whether you’ll owe a funding fee and what you’ll need at closing.",
    category: "va-loans",
    kind: "loan",
    calculators: ["va-loan", "payment"],
  },
  {
    slug: "usda-loans",
    title: "USDA Loans",
    nav: "USDA",
    description:
      "Found a house outside town? Look up the address on USDA’s map, then check the income limit for your household.",
    category: "usda",
    kind: "loan",
    calculators: ["payment", "home-affordability"],
  },
  {
    slug: "fha-loans",
    title: "FHA Loans",
    nav: "FHA",
    description:
      "Your credit score affects how much you’ll need to put down. Remember to include FHA mortgage insurance when you work out the payment.",
    category: "fha",
    kind: "loan",
    calculators: ["payment", "home-affordability"],
  },
  {
    slug: "renovation-loans",
    title: "Renovation Loans",
    nav: "Renovation",
    description:
      "If the house needs a roof or a new kitchen, you may be able to include the repairs in your mortgage. Start with a written estimate for the work.",
    kind: "loan",
    calculators: ["payment", "home-affordability"],
  },
  {
    slug: "construction-perm",
    title: "Construction-to-Perm Loans",
    nav: "Construction",
    description:
      "Already own the lot? Find out how the land counts toward your down payment and when you’ll start paying interest on the build.",
    kind: "loan",
    calculators: ["payment", "home-affordability"],
  },
  {
    slug: "down-payment-assistance",
    title: "Down Payment Assistance",
    nav: "Down Payment Help",
    description:
      "Before you count on help at closing, check when you’d have to pay it back. Here’s how the programs differ in the Carolinas and Virginia.",
    kind: "loan",
    calculators: ["home-affordability", "payment"],
  },
  {
    slug: "reverse-mortgages",
    title: "Reverse Mortgages",
    nav: "Reverse",
    description:
      "For homeowners 62 and older, the first question is often how much they can borrow. It’s also worth asking what happens if they move out.",
    kind: "loan",
    calculators: ["seller-net-proceeds", "refinance"],
  },
  {
    slug: "jumbo-loans",
    title: "Jumbo Loans",
    nav: "Jumbo",
    description:
      "Start with the loan amount after your down payment. Compare it with the 2027 limit for the county where you’re buying.",
    kind: "loan",
    calculators: ["payment", "home-affordability"],
  },
  {
    // Kept at this slug on purpose: it's the 301 destination for the old
    // /rental-properties/ (40 referring domains). /real-estate-investors/ is
    // 301'd here by middleware.ts as a memorable alias Russell can hand out.
    slug: "investment-property-loans",
    title: "Real Estate Investor Loans",
    nav: "Real Estate Investors",
    description:
      "How much of the rent will a lender count? That depends in part on whether you’ll live in one of the units.",
    kind: "loan",
    calculators: ["dscr", "payment"],
  },
  {
    // Rendered by app/mortgage-calculators/page.tsx (see CUSTOM_LANDING_ROUTES),
    // which owns its own <title>/description. This entry exists so the sitemap,
    // nav, and build manifest still know the page.
    slug: "mortgage-calculators",
    title: "Mortgage Calculators",
    nav: "Calculators",
    description:
      "Free mortgage calculators for monthly payments, VA loans, affordability, refinancing, renting vs. buying, DSCR rentals and seller proceeds.",
    kind: "tool",
  },
  {
    slug: "va-funding-fee-tables",
    title: "VA Funding Fee Tables",
    nav: "VA Funding Fee",
    description:
      "Current VA funding fee tables for purchase, cash-out and IRRRL refinance loans, and who doesn't have to pay the fee.",
    kind: "tool",
    calculators: ["va-loan"],
  },
];

/**
 * Landing slugs that are served by their own static route instead of the
 * catch-all app/[landing]/page.tsx. They stay in LANDING_PAGES (the sitemap,
 * nav, and build manifest all read from it) but must be excluded from that
 * route's generateStaticParams, or two routes would claim the same path.
 */
export const CUSTOM_LANDING_ROUTES = ["mortgage-calculators"];

export const LANDING_SLUGS = LANDING_PAGES.filter(
  (p) => !CUSTOM_LANDING_ROUTES.includes(p.slug),
).map((p) => p.slug);

/** Linked from the footer and from each other. */
export const POLICY_PAGES = [
  { label: "Terms of use", href: "/terms/" },
  { label: "Privacy policy", href: "/privacy/" },
  { label: "Editorial and financial disclosure", href: "/editorial-disclosure/" },
];

/** Core (non-landing, non-blog) routes that must exist. */
export const CORE_ROUTES = [
  "/",
  "/blog/",
  "/about/",
  "/contact/",
  ...POLICY_PAGES.map((p) => p.href),
];

/** Posts per page on the /blog index. */
export const POSTS_PER_PAGE = 24;

/** "Construction-to-Perm Loans" reads "Construction-to-perm loans" in a menu. VA, USDA and FHA stay. */
export const sentenceCase = (title: string) =>
  title.replace(/(?<=[ -])[A-Z][a-z]+/g, (word) => word.toLowerCase());

/** Loan program pages, shown under "Loan programs" in the header and in the footer. */
export const LOAN_NAV: { label: string; href: string }[] = LANDING_PAGES.filter(
  (p) => p.kind === "loan",
).map((p) => ({ label: sentenceCase(p.title), href: `/${p.slug}/` }));

/**
 * Primary nav, after the "Loan programs" menu. Six items in total is the limit:
 * more than that crowds the bar at the lg breakpoint (1024px).
 */
export const PRIMARY_NAV: { label: string; href: string }[] = [
  { label: "First home", href: "/blog/category/1st-time-buyers/" },
  { label: "Calculators", href: "/mortgage-calculators/" },
  { label: "Guides", href: "/blog/" },
  { label: "Ask Russell", href: "/ask-russell/" },
  { label: "About", href: "/about/" },
];

export function landingPath(slug: string): string {
  return `/${slug}/`;
}
