/**
 * Tables that lost their cells when the old site was copied: the whole table arrived
 * as one run of text ("Loan TypeFunding FeeMonthly PMI..."). The cells below are the
 * original ones, taken from the page source kept by the Wayback Machine, and hold the
 * same text in the same order. lib/rehype-collapsed-tables.ts finds the run in a post
 * and splits it back into rows. The posts are not edited.
 *
 * century-21-lumberton-nc was never archived; its names and amounts split only one way.
 */
export interface CollapsedTable {
  /** the post it came from */
  post: string;
  /** false when the original had no heading row */
  head: boolean;
  rows: string[][];
}

export const COLLAPSED_TABLES: CollapsedTable[] = [
  {
    post: "brunswick-county-usda",
    head: true,
    rows: [
      ["Loan Type", "Funding Fee", "Monthly PMI", "Down Payment"],
      ["USDA", "1%", ".35%", "None"],
      ["FHA", "1.75%", ".85%", "3.5%"],
      ["VA", "2.15 – 3.3%", "None", "Potentially None"],
      ["Conventional", "Typically 0%", "Varies by File", "3% or More"],
    ],
  },
  {
    post: "century-21-lumberton-nc",
    head: true,
    rows: [
      ["Real Estate Agent", "2016 Closed Volume"],
      ["Leroy Rising", "$5,000,000"],
      ["Linda Metzger", "$4,000,000"],
      ["Amy Smith", "$3,000,000"],
      ["Georgia Stamper", "$3,000,000"],
      ["Linda Little", "$2,000,000"],
      ["Chelsea Biggs Sullivan", "$1,000,000"],
      ["Pat Critchett", "$1,000,000"],
      ["Glenn Waterstradt", "$1,000,000"],
    ],
  },
  {
    post: "conforming-loan-limits",
    head: true,
    rows: [
      ["Number of units", "Contiguous states, DC, PR", "Alaska, Hawaii, Guam, V.I."],
      ["1", "$424,100", "$636,150"],
      ["2", "$543,000", "$814,500"],
      ["3", "$656,350", "$984,525"],
      ["4", "$815,650", "$1,223,475"],
    ],
  },
  {
    post: "conforming-loan-limits",
    head: true,
    rows: [
      ["Number of units", "Contiguous states, D.C., PR", "Alaska, Hawaii, V.I."],
      ["1", "$636,150", "$954,225"],
      ["2", "$814,500", "$1,221,750"],
      ["3", "$984,525", "$1,476,775"],
      ["4", "$1,223,475", "$1,835,200"],
    ],
  },
  {
    post: "fha-loan-limits",
    head: true,
    rows: [
      ["Area", "One Unit", "Two Unit", "Three Unit", "Four Unit"],
      ["Low Cost", "$294,515", "$377,075", "$455,800", "$566,425"],
      ["High Cost", "$679,650", "$870,225", "$1,051,875", "$1,307,175"],
    ],
  },
  {
    post: "first-mortgage-payment",
    head: true,
    rows: [
      ["Closing Date", "Days of Interest", "First Payment Date"],
      ["June 27", "4", "August 1"],
      ["July 1", "0", "August 1"],
      ["July 1", "31", "September 1"],
      ["July 2", "-1", "August 1"],
      ["July 5", "-4", "August 1"],
      ["July 6", "26", "September 1"],
      ["July 15", "17", "September 1"],
    ],
  },
  {
    post: "horry-county-sc-residential-exemption",
    head: false,
    rows: [
      ["Fair Market Value", "$125,000"],
      ["Assessment Ratio", "X 4%"],
      ["Assessed Value", "$5000"],
      ["Countywide Millage Rate", "X .21"],
      ["Taxes Before Discount", "$1,050"],
      ["Exemption Tax Credit", "X .12"],
      ["Exemption Credit Figure", "- $600"],
      ["Total Taxes with Discount", "$450"],
    ],
  },
  {
    post: "mortgage-interest-deduction",
    head: false,
    rows: [
      ["Income Bracket", "$80k – $120k"],
      ["Home Purchase", "$250,000"],
      ["Mortgage Tax Deduction Loss", "$100 / month"],
      ["Gains in New Plans", "$250 – $400 / month"],
      ["State Tax Bracket Assumption", "5% Tax Rate"],
      ["Property Tax Assumption", "$5000 / year"],
    ],
  },
  {
    post: "no-down-payment-mortgage",
    head: true,
    rows: [
      ["Comparison Scenarios", "Renting a Home", "Owning a Home"],
      ["Builds Wealth", "Landlord", "Homeowner"],
      ["Make it Your Own", "Not Allowed", "Homeowner Choice"],
      ["Tax Write-Off", "Not Allowed", "Possibly"],
      ["Profits from Sale", "Landlord", "Homeowner"],
      ["Loss from Sale", "Landlord", "Homeowner"],
      ["Inflation Affect", "Rent Increases", "Pmt may be Fixed"],
      ["Taxes & Ins", "Landlord Pays", "Homeowner Pays"],
      ["Length of Residence", "Landlord Controls", "Your Choice"],
      ["Initial Investment", "Security Deposit", "Zero or More"],
    ],
  },
  {
    post: "north-carolina-usda-income-limits",
    head: true,
    rows: [
      ["County / Area", "Up to 4 Person Households", "5 or More Person Households"],
      ["Charlotte NC", "$78,800", "$104,000"],
      ["Concord NC", "$78,800", "$104,000"],
      ["Gastonia NC", "$78,800", "$104,000"],
      ["Durham NC", "$82,000", "$108,250"],
      ["Chapel Hill NC", "$82,000", "$108,250"],
      ["Raleigh NC", "$91,850", "$121,250"],
      ["Camden County", "$83,250", "$109,900"],
      ["Dare County", "$80,700", "$106,500"],
    ],
  },
  {
    post: "relocation-nc-sc",
    head: true,
    rows: [
      ["Inbound", "Reason for Move", "Outbound"],
      ["18.57%", "Retirement", "8.32%"],
      ["4.61%", "Health", "4.26%"],
      ["19.61%", "Family", "18.18%"],
      ["13.26%", "Lifestyle", "8.51%"],
      ["55.02%", "Job", "67.70%"],
    ],
  },
  {
    post: "relocation-nc-sc",
    head: true,
    rows: [
      ["Inbound", "Reason for Move", "Outbound"],
      ["32.35%", "Retirement", "10.05%"],
      ["3.85%", "Health", "3.35%"],
      ["15.38%", "Family", "18.66%"],
      ["19.00%", "Lifestyle", "5.74%"],
      ["38.46%", "Job", "69.86%"],
    ],
  },
  {
    post: "rental-property",
    head: true,
    rows: [
      ["Characteristics / Features", "Vacation Rental Properties", "Long Term Rentals"],
      ["Furnished", "Comes furnished", "Usually not furnished"],
      ["Owner Use", "Between Rentals", "Rarely"],
      ["Rent Amount", "May Charge More Peak Season", "Consistent Amount"],
      ["Management Fees", "Higher", "Lower Fees"],
      ["Income Consistency", "Usually Fluctuates", "Level Amount"],
      ["Utilities", "Paid By Owner", "Typically by Tenant"],
      ["Upkeep", "Higher to Keep Rented", "Less Often"],
    ],
  },
  {
    post: "south-carolina-usda-income-limits",
    head: true,
    rows: [
      ["County / Area", "Up to 4 Person Households", "5 or More Person Households"],
      ["Charleston SC", "$75,900", "$100,200"],
      ["North Charleston SC", "$75,900", "$100,200"],
      ["Charlotte Metro Area", "$78,800", "$104,000"],
      ["Concord Metro Area", "$78,800", "$104,000"],
      ["Gastonia Metro Area", "$78,800", "$104,000"],
      ["Hilton Head Island SC", "$80,300", "$106,000"],
      ["Bluffton SC", "$80,300", "$106,000"],
      ["Beaufort SC", "$80,300", "$106,000"],
      ["Beaufort County", "$80,300", "$106,000"],
    ],
  },
  {
    post: "student-loan-debt-va-loans",
    head: true,
    rows: [
      ["Student Loan Balance", "5% of Balance", "Monthly Payment to Use"],
      ["$25,000", "$1,250", "$104.17"],
      ["$50,000", "$2,500", "$208.34"],
    ],
  },
  {
    post: "usda-guarantee-fee-2018",
    head: false,
    rows: [
      ["Purchase Price", "$200,000"],
      ["Base Loan Amt", "$200,000"],
      ["Funding Fee", "$2020"],
      ["Total Loan Amt", "$202,020"],
      ["Annual Fee", "$707.07"],
      ["Monthly Amt", "$58.92"],
    ],
  },
  {
    post: "va-entitlement-code-explained",
    head: true,
    rows: [
      ["Entitlement Code", "Separation, Effective, or Honorable Discharge Era", "Dates", "Minimum Service *"],
      ["01", "World War II", "9/16/40 – 7/25/47", "90 continuous days"],
      ["02", "Korean War", "7/26/47 – 6/26/50", "181 days"],
      ["03", "Post-Korean War", "6/27/50 – 1/31/55", "90 days"],
      ["04", "Vietnam War", "8/5/64 – 5/7/75", "90 days"],
      ["05", "Entitlement Restored", "", ""],
      ["06", "Un-remarried Surviving Spouse", "N/A", "N/A"],
      ["07", "Spouse of POW/MIA", "N/A", "N/A"],
      ["08", "Post World War II", "", ""],
      ["09", "Post Vietnam", "5/8/75 – 9/7/80", "181 days"],
      ["09", "Post Vietnam", "9/8/80 – 8/1/90", "2 years"],
      ["10", "Gulf War", "8/2/90 – undetermined", "2 years or period called active duty, not less than 90 days"],
      ["11", "Selected Reserves", "", "6 years in selected reserves"],
    ],
  },
];
