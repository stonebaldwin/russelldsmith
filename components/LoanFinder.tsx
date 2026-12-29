"use client";

import Link from "next/link";
import { useState } from "react";
import { Arrow } from "./Arrow";

const paths = {
  house: "M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10",
  key: "M14 13a5.5 5.5 0 1 0-3-3L3 18v3h4v-3h3v-2l4-3ZM16 7h.2",
  shield: "M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5L12 2ZM8.5 11.5 11 14l5-5",
  map: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  plan: "M3 21V3h18v18H3Zm0-8h6m4 0h8M12 3v5m-3 5v8",
  calc: "M5 3h14v18H5zM8 7h8m-8 5h.5m3.25 0h.5m3.25 0h.5M8 16h.5m3.25 0h.5m3.25 0h.5",
  chart: "M3 21V4m0 17h18M7 16l4-5 3 2 6-8m-6 0h6v6",
  coins: "M3 7a9 4 0 1 0 18 0A9 4 0 1 0 3 7Zm0 0v10a9 4 0 0 0 18 0V7M3 12a9 4 0 0 0 18 0",
};

type Choice = [icon: keyof typeof paths, label: string, hint: string, href: string];

const groups: { name: string; links: Choice[] }[] = [
  {
    name: "Buy",
    links: [
      ["house", "First home", "What to do before you make an offer", "/blog/category/1st-time-buyers/"],
      ["key", "Down payment help", "See what your state offers", "/down-payment-assistance/"],
      ["shield", "VA loans", "Check your service eligibility", "/va-loans/"],
      ["map", "USDA loans", "Find out if an address qualifies", "/usda-loans/"],
    ],
  },
  {
    name: "Build",
    links: [
      ["plan", "Construction loans", "Financing the lot and the build", "/construction-perm/"],
      ["house", "Renovation loans", "Buying a house that needs work", "/renovation-loans/"],
      ["key", "From plans to closing", "When the builder gets paid", "/blog/construction-loan-process/"],
      ["calc", "Building budget", "Estimate a price range", "/mortgage-calculators/home-affordability/"],
    ],
  },
  {
    name: "Refinance",
    links: [
      ["chart", "Break-even point", "When will the savings cover the fees?", "/mortgage-calculators/refinance/"],
      ["calc", "Monthly payment", "Try a different loan term", "/mortgage-calculators/payment/"],
      ["shield", "VA refinancing", "Compare an IRRRL with a cash-out loan", "/va-loans/#refinancing-with-a-va-loan"],
      ["coins", "Reverse mortgages", "Borrowing against home equity", "/reverse-mortgages/"],
    ],
  },
  {
    name: "Invest",
    links: [
      ["house", "Rental properties", "How lenders count the rent", "/investment-property-loans/"],
      ["chart", "Rental cash flow", "Compare rent with monthly expenses", "/mortgage-calculators/dscr/"],
      ["plan", "Fixer-uppers", "Which loans allow a rental?", "/renovation-loans/"],
      ["coins", "Selling a property", "Estimate what you’ll keep at closing", "/mortgage-calculators/seller-net-proceeds/"],
    ],
  },
];

export function LoanFinder() {
  const [index, setIndex] = useState(0);
  return (
    <section className="finder wrap" aria-labelledby="finder-heading">
      <div className="finder-top">
        <h2 className="h-section" id="finder-heading">What are you planning?</h2>
        <div
          className="finder-tabs"
          role="tablist"
          aria-labelledby="finder-heading"
          onKeyDown={(event) => {
            const n = groups.length;
            const target = { ArrowRight: (index + 1) % n, ArrowLeft: (index + n - 1) % n, Home: 0, End: n - 1 }[event.key];
            if (target === undefined) return;
            event.preventDefault();
            setIndex(target);
            event.currentTarget.querySelectorAll("button")[target].focus();
          }}
        >
          <span aria-hidden="true" style={{ transform: `translateX(${index * 100}%)` }} />
          {groups.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={`choice-${i}`}
              aria-selected={index === i}
              aria-controls={`options-${i}`}
              tabIndex={index === i ? 0 : -1}
              onClick={() => setIndex(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      {groups.map(({ name, links }, i) => (
        <div key={name} role="tabpanel" hidden={index !== i} id={`options-${i}`} aria-labelledby={`choice-${i}`}>
          {links.map(([icon, label, hint, href]) => (
            <Link href={href} key={href}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d={paths[icon]} stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <Arrow />
              <span className="h-item">{label}</span>
              <span className="text-ink-dim">{hint}</span>
            </Link>
          ))}
        </div>
      ))}
    </section>
  );
}
