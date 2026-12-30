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
      "VA home loans for veterans and active-duty service members. Read about eligibility, the funding fee, VA appraisals and buying with $0 down.",
    category: "va-loans",
    kind: "loan",
    calculators: ["va-loan", "payment"],
  },
  {
    slug: "usda-loans",
    title: "USDA Loans",
    nav: "USDA",
    description:
      "USDA rural development loans offer 100% financing in eligible areas. See the income limits and how to check an address in NC or SC.",
    category: "usda",
    kind: "loan",
    calculators: ["payment", "home-affordability"],
  },
  {
    slug: "fha-loans",
    title: "FHA Loans",
    nav: "FHA",
    description:
      "How much you need to put down on an FHA loan, what credit score it takes and how FHA mortgage insurance works.",
    category: "fha",
    kind: "loan",
    calculators: ["payment", "home-affordability"],
  },
  {
    slug: "renovation-loans",
    title: "Renovation Loans",
    nav: "Renovation",
    description:
      "An FHA 203(k) or conventional renovation loan pays for the house and the repairs with one mortgage.",
    kind: "loan",
    calculators: ["payment", "home-affordability"],
  },
  {
    slug: "construction-perm",
    title: "Construction-to-Perm Loans",
    nav: "Construction",
    description:
      "How to borrow to build a house: one closing or two, what each loan program allows, and how land you own counts.",
    kind: "loan",
    calculators: ["payment", "home-affordability"],
  },
  {
    slug: "down-payment-assistance",
    title: "Down Payment Assistance",
    nav: "Down Payment Help",
    description:
      "Down payment help from the state housing agencies in North Carolina, South Carolina and Virginia, and what it costs to pay back.",
    kind: "loan",
    calculators: ["home-affordability", "payment"],
  },
  {
    slug: "reverse-mortgages",
    title: "Reverse Mortgages",
    nav: "Reverse",
    description:
      "How a reverse mortgage (HECM) works for homeowners 62 and older, who can get one and what to think about first.",
    kind: "loan",
    calculators: ["seller-net-proceeds", "refinance"],
  },
  {
    slug: "jumbo-loans",
    title: "Jumbo Loans",
    nav: "Jumbo",
    description:
      "A jumbo loan is bigger than the limit for its county. See the 2027 limits, ways to stay under them and what to ask a lender.",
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
      "Loans for buying and refinancing rental property: down payments, reserves, how lenders count rent, and DSCR loans.",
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
