"use client";

import Link from "next/link";
import { useMemo } from "react";
import { computeRefinance } from "@/lib/calc/refinance";
import { DEFAULTS } from "@/lib/calc/rates";
import { formatMonths } from "@/lib/calc/finance";
import { usd, usdCents } from "@/lib/calc/format";
import { useCalcState } from "@/lib/calc/useCalcState";
import {
  Advanced,
  CurrencyField,
  FieldGroup,
  NumberField,
  PercentField,
  SelectField,
  ToggleField,
} from "@/components/calc/fields";
import {
  CalcShell,
  DataTable,
  DetailSection,
  ResultCard,
  ResultRow,
  StatTile,
} from "@/components/calc/CalcShell";

const defaults = {
  balance: DEFAULTS.currentBalance,
  currentRate: DEFAULTS.currentRate,
  monthsLeft: DEFAULTS.monthsRemaining,
  newRate: DEFAULTS.newRate,
  newTerm: DEFAULTS.termYears,
  costs: DEFAULTS.refiClosingCosts,
  rollIn: false,
  cashOut: 0,
};

export function RefinanceCalculator() {
  const { values: v, set, reset, shareUrl } = useCalcState(defaults);

  const r = useMemo(
    () =>
      computeRefinance({
        currentBalance: v.balance,
        currentRate: v.currentRate,
        monthsRemaining: v.monthsLeft,
        newRate: v.newRate,
        newTermYears: v.newTerm,
        closingCosts: v.costs,
        rollCostsIn: v.rollIn,
        cashOut: v.cashOut,
      }),
    [v],
  );

  const saves = r.monthlySavings > 0;

  return (
    <CalcShell
      stickyLabel={saves ? "Monthly savings" : "Monthly change"}
      stickyValue={`${saves ? "" : "+"}${usd(Math.abs(r.monthlySavings))}`}
      onReset={reset}
      onShare={shareUrl}
      inputs={
        <>
          <FieldGroup title="Your current mortgage">
            <CurrencyField
              label="Balance remaining"
              value={v.balance}
              onChange={(balance) => set("balance", balance)}
            />
            <PercentField
              label="Interest rate"
              value={v.currentRate}
              onChange={(currentRate) => set("currentRate", currentRate)}
            />
            <NumberField
              label="Payments remaining"
              value={v.monthsLeft}
              onChange={(monthsLeft) => set("monthsLeft", monthsLeft)}
              suffix="mo"
              hint={`${formatMonths(v.monthsLeft)} left. Your payment works out to ${usdCents(
                r.currentPayment,
              )}`}
            />
          </FieldGroup>

          <FieldGroup title="The new loan">
            <PercentField
              label="New interest rate"
              value={v.newRate}
              onChange={(newRate) => set("newRate", newRate)}
            />
            <SelectField
              label="New term"
              value={v.newTerm}
              onChange={(newTerm) => set("newTerm", newTerm)}
              options={[
                { value: 30, label: "30 years" },
                { value: 25, label: "25 years" },
                { value: 20, label: "20 years" },
                { value: 15, label: "15 years" },
                { value: 10, label: "10 years" },
              ]}
            />
            <CurrencyField
              label="Closing costs"
              value={v.costs}
              onChange={(costs) => set("costs", costs)}
            />
          </FieldGroup>

          <Advanced>
            <CurrencyField
              label="Cash out"
              value={v.cashOut}
              onChange={(cashOut) => set("cashOut", cashOut)}
              hint="Money you'd take at closing. It adds to what you owe."
            />
            <ToggleField
              label="Roll the closing costs into the loan"
              checked={v.rollIn}
              onChange={(rollIn) => set("rollIn", rollIn)}
              hint="Nothing due at closing, but you pay interest on the costs. The break-even still counts them."
            />
          </Advanced>
        </>
      }
      result={
        <ResultCard
          label={saves ? "Estimated monthly savings" : "Your payment would go up by"}
          value={usdCents(Math.abs(r.monthlySavings))}
          sub={
            r.breakEvenMonths !== null
              ? r.breakEvenMonths > 0
                ? `Closing costs earned back in ${formatMonths(r.breakEvenMonths)}`
                : "No closing costs to earn back"
              : "This refinance raises your monthly payment"
          }
          note={
            r.termChangeMonths > 0
              ? `You'd be paying for ${formatMonths(
                  r.termChangeMonths,
                )} longer, and part of the monthly saving comes from that.`
              : r.termChangeMonths < 0
                ? `This shortens your payoff by ${formatMonths(-r.termChangeMonths)}.`
                : undefined
          }
        >
          <ResultRow label="Current payment" value={usdCents(r.currentPayment)} />
          <ResultRow label="New payment" value={usdCents(r.newPayment)} />
          <ResultRow label="New loan amount" value={usd(r.newLoanAmount)} />
          <ResultRow label="Due at closing" value={usd(r.cashAtClosing)} />
          <ResultRow
            label={saves ? "Monthly saving" : "Monthly increase"}
            value={`${usdCents(Math.abs(r.monthlySavings))}/mo`}
            strong
          />
        </ResultCard>
      }
      details={
        <>
          <DetailSection
            title="Interest over the same months"
            description={`The two loans may not end at the same time, so these figures count both over the same ${formatMonths(
              r.comparisonMonths,
            )}.`}
          >
            <div className="grid gap-6 pt-2 sm:grid-cols-3">
              <StatTile
                label="Interest, current loan"
                value={usd(r.currentInterestOverWindow)}
              />
              <StatTile label="Interest, new loan" value={usd(r.newInterestOverWindow)} />
              <StatTile
                label="Interest saved"
                value={usd(r.interestSavedOverWindow)}
                tone={r.interestSavedOverWindow > 0 ? "good" : "bad"}
              />
            </div>
          </DetailSection>

          <DetailSection title="Side by side">
            <DataTable
              label="Current loan and new loan side by side"
              head={["Item", "Current loan", "New loan"]}
              rows={[
                ["Balance", usd(v.balance), usd(r.newLoanAmount)],
                ["Rate", `${v.currentRate}%`, `${v.newRate}%`],
                ["Term left", formatMonths(v.monthsLeft), formatMonths(v.newTerm * 12)],
                ["Monthly payment", usdCents(r.currentPayment), usdCents(r.newPayment)],
                [
                  "Interest to payoff",
                  usd(r.currentInterestRemaining),
                  usd(r.newInterestTotal),
                ],
              ]}
            />
          </DetailSection>
        </>
      }
      footnote={
        <>
          Estimates only, not a commitment to lend. Your closing costs, escrow and first payment date
          will change the break-even. Veterans should also look at the{" "}
          <Link href="/va-loans/" className="link">
            VA IRRRL
          </Link>
          , which carries a 0.50% funding fee and usually skips the appraisal.
        </>
      }
    />
  );
}
