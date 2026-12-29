/**
 * The current program limits and fees shown on the homepage. One row per figure,
 * each with the agency page it came from.
 *
 * When an agency changes a number: update `value`, `source.url` and the note,
 * then move FIGURES_CHECKED to the day you compared every row with its source.
 * Reviews are due by `reviewBy`: FHFA and HUD announce new limits each November,
 * and USDA sets its fee each October 1.
 */

export interface ProgramFigure {
  id: string;
  label: string;
  /** Where or when it applies. */
  note: string;
  value: string;
  source: { name: string; url: string };
  /** Check it again by this date (YYYY-MM-DD). */
  reviewBy: string;
}

export const FIGURES_YEAR = 2027;
/** Every row was compared with its source on this date (YYYY-MM-DD). */
export const FIGURES_CHECKED = "2026-12-28";

const FHFA = {
  name: "FHFA",
  url: "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027",
};
const HUD = { name: "HUD", url: "https://www.hud.gov/news/hud-no-26-103" };
const USDA = { name: "USDA", url: "https://content.govdelivery.com/accounts/USDARD/bulletins/42b1054" };
const VA = {
  name: "VA",
  url: "https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/",
};

export const PROGRAM_FIGURES: ProgramFigure[] = [
  {
    id: "conforming",
    label: "Conforming loan limit, one unit",
    note: "Every county in North and South Carolina",
    value: "$855,400",
    source: FHFA,
    reviewBy: "2027-11-30",
  },
  {
    id: "fha",
    label: "FHA loan limit, one unit",
    note: "Standard-cost counties. Higher-cost counties go up to $1,283,100",
    value: "$556,010",
    source: HUD,
    reviewBy: "2027-11-30",
  },
  {
    id: "usda-upfront",
    label: "USDA guarantee fee, upfront",
    note: "Share of the loan amount, through September 30, 2027",
    value: "1.00%",
    source: USDA,
    reviewBy: "2027-09-30",
  },
  {
    id: "usda-annual",
    label: "USDA guarantee fee, yearly",
    note: "Share of the remaining balance, through September 30, 2027",
    value: "0.35%",
    source: USDA,
    reviewBy: "2027-09-30",
  },
  {
    id: "va-first",
    label: "VA funding fee, first use",
    note: "Purchase with less than 5% down",
    value: "2.15%",
    source: VA,
    reviewBy: "2027-06-30",
  },
  {
    id: "va-later",
    label: "VA funding fee, after first use",
    note: "Purchase with less than 5% down",
    value: "3.30%",
    source: VA,
    reviewBy: "2027-06-30",
  },
];
