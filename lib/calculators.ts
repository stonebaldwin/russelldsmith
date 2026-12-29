/**
 * Russell's calculator suite — the single source of truth for
 * /mortgage-calculators/ and its child pages.
 *
 * The calculators themselves are built in-house: the maths lives in lib/calc/*
 * (pure, testable functions) and the UI in components/calculators/*. Every
 * model was checked against Russell's hosted RebelIQ calculators and matches
 * them to the dollar; the rate schedules and default assumptions all sit in
 * lib/calc/rates.ts so there is one place to review when guidelines change.
 *
 * Adding a calculator: add it here, then add its component to
 * components/calc/renderCalculator.tsx — the CalculatorSlug union makes the
 * type check fail until you do.
 */

export type CalculatorSlug =
  | "payment"
  | "va-loan"
  | "home-affordability"
  | "refinance"
  | "rent-vs-buy"
  | "dscr"
  | "seller-net-proceeds";

export interface Calculator {
  /** URL segment under /mortgage-calculators/ */
  slug: CalculatorSlug;
  /** H1 + card title */
  title: string;
  /** short label for pills / nav / cards */
  nav: string;
  /** meta description + hero dek */
  description: string;
  /** one-line "what it answers", shown on the hub cards */
  answers: string;
  /** what the calculator actually shows you — 3 factual bullets */
  highlights: string[];
  /** search terms used to surface relevant blog guides beneath the calculator */
  keywords: string[];
  /** on-site pages worth sending this calculator's audience to next */
  seeAlso?: { label: string; href: string }[];
}

export const CALCULATORS: Calculator[] = [
  {
    slug: "payment",
    title: "Mortgage Payment Calculator",
    nav: "Monthly payment",
    description:
      "Estimate your full monthly mortgage payment, including principal, interest, taxes, insurance, PMI and HOA, for conventional and FHA loans.",
    answers: "What will my monthly payment be?",
    highlights: [
      "Conventional and FHA loans",
      "Principal and interest, taxes, insurance, PMI and HOA on separate lines",
      "A link you can send with your numbers filled in",
    ],
    keywords: ["payment", "pmi", "escrow", "property tax", "homeowners insurance"],
    seeAlso: [
      { label: "FHA loans", href: "/fha-loans/" },
      { label: "Down payment assistance", href: "/down-payment-assistance/" },
    ],
  },
  {
    slug: "va-loan",
    title: "VA Loan Calculator",
    nav: "VA loan",
    description:
      "Estimate a $0-down VA loan payment with the VA funding fee included. It handles first use, later use and exempt veterans.",
    answers: "What does a $0-down VA payment look like?",
    highlights: [
      "Funding fee from your military status, prior VA use and disability rating",
      "Pay the funding fee upfront or roll it into the loan",
      "Full payment breakdown with the funding fee as its own line",
    ],
    keywords: ["va", "veteran", "funding fee", "irrrl", "bah"],
    seeAlso: [
      { label: "VA loans", href: "/va-loans/" },
      { label: "VA funding fee tables", href: "/va-funding-fee-tables/" },
    ],
  },
  {
    slug: "home-affordability",
    title: "Home Affordability Calculator",
    nav: "Affordability",
    description:
      "Estimate how much house you can afford from your income, debts and down payment.",
    answers: "How much home can I afford?",
    highlights: [
      "The highest price you could afford, and a more comfortable one",
      "Your housing ratio, so you can see when a payment is a stretch",
      "Cash to close, including closing costs",
    ],
    keywords: ["afford", "debt to income", "credit score", "first-time", "pre-qualif"],
    seeAlso: [
      { label: "First-time buyer guides", href: "/blog/category/1st-time-buyers/" },
      { label: "Down payment assistance", href: "/down-payment-assistance/" },
    ],
  },
  {
    slug: "refinance",
    title: "Refinance Calculator",
    nav: "Refinance",
    description:
      "Compare your current mortgage with a new one. See the change in your payment, the closing costs and how long it takes to break even.",
    answers: "Does refinancing save me money?",
    highlights: [
      "The change in your payment and in total interest",
      "Your current loan and the new one, side by side",
      "How long it takes to earn back the closing costs",
    ],
    keywords: ["refinance", "cash out", "irrrl", "streamline", "pay off a mortgage early"],
    seeAlso: [{ label: "VA loans", href: "/va-loans/" }],
  },
  {
    slug: "rent-vs-buy",
    title: "Rent vs. Buy Calculator",
    nav: "Rent vs. buy",
    description:
      "Compare the cost of renting and owning over the years you plan to stay, with appreciation, taxes and equity included.",
    answers: "Am I better off buying or renting?",
    highlights: [
      "The month at which buying becomes cheaper than renting",
      "Both costs, including the tax deduction and what a renter could earn on the down payment",
      "The equity you build over the years you stay",
    ],
    keywords: ["rent", "first-time", "equity", "renting"],
    seeAlso: [{ label: "First-time buyer guides", href: "/blog/category/1st-time-buyers/" }],
  },
  {
    slug: "dscr",
    title: "DSCR Loan Calculator",
    nav: "DSCR",
    description:
      "See whether a rental qualifies on its own rent. It shows the debt service coverage ratio (DSCR), the payment and the cash flow.",
    answers: "Does this rental qualify on its own rent?",
    highlights: [
      "DSCR ratio, cap rate, cash-on-cash return and monthly cash flow",
      "Break-even rent and max purchase price at 1.0 and 1.25 DSCR",
      "Five-year projection, for a purchase or a refinance",
    ],
    keywords: ["dscr", "rental", "investment", "cash flow", "multifamily"],
    seeAlso: [{ label: "Real estate investor loans", href: "/investment-property-loans/" }],
  },
  {
    slug: "seller-net-proceeds",
    title: "Seller Net Proceeds Calculator",
    nav: "Seller net proceeds",
    description:
      "Estimate what a seller takes home after the mortgage payoff, commission and closing costs.",
    answers: "What do I net when I sell?",
    highlights: [
      "Net proceeds after payoff, commission, transfer tax and closing costs",
      "Home prep, repairs and moving costs, if you add them",
      "The same math at a higher and a lower sale price",
    ],
    keywords: ["seller", "closing costs", "commission", "short sale", "selling"],
    seeAlso: [{ label: "Guides for real estate agents", href: "/blog/category/real-estate-professionals/" }],
  },
];

export const CALCULATOR_SLUGS: CalculatorSlug[] = CALCULATORS.map((c) => c.slug);

/** Base path for the calculator hub. Also a legacy 301 destination — never change it. */
export const CALCULATORS_ROOT = "/mortgage-calculators";

export function calculatorPath(slug: string): string {
  return `${CALCULATORS_ROOT}/${slug}/`;
}

export function getCalculator(slug: string): Calculator | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}

/** Look up several calculators by slug, preserving the requested order. */
export function getCalculators(slugs: string[]): Calculator[] {
  return slugs
    .map((s) => getCalculator(s))
    .filter((c): c is Calculator => c !== undefined);
}

/** Every calculator path — fed into the build manifest and the sitemap. */
export const CALCULATOR_PATHS = CALCULATORS.map((c) => calculatorPath(c.slug));
