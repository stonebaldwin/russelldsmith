import { VA_FUNDING_FEE } from "@/lib/calc/rates";
import { SectionHead } from "./SectionHead";

/**
 * Current VA funding fee tables, from the same schedule the VA calculator uses
 * (lib/calc/rates.ts: effective April 7, 2023, unchanged since).
 */

const SOURCE = "https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/";
const pct = (n: number) => `${n.toFixed(2)}%`;

const DOWN_LABEL: Record<number, string> = {
  0: "Less than 5%",
  5: "5% to 9.99%",
  10: "10% or more",
};

const REFINANCE = [
  { type: "Cash-out refinance, first use", fee: VA_FUNDING_FEE.cashOutFirstUse },
  { type: "Cash-out refinance, after first use", fee: VA_FUNDING_FEE.cashOutSubsequentUse },
  { type: "Interest rate reduction refinance (IRRRL)", fee: VA_FUNDING_FEE.irrrl },
];

export function VAFundingFeeTable() {
  return (
    <>
      <section>
        <SectionHead
          title="Purchase and construction loans"
          sub="The fee is a share of the loan amount"
        />
        <div className="cols mt-6">
          <p className="max-w-[28rem] text-ink-dim">
            It depends on your down payment and whether you have used a VA loan before.
          </p>
          <div
            className="table-scroll lg:col-span-3"
            role="region"
            aria-label="VA funding fee for purchase and construction loans"
            tabIndex={0}
          >
            <table className="data-table table-fixed">
              <thead>
                <tr>
                  <th scope="col">Down payment</th>
                  <th scope="col">First use</th>
                  <th scope="col">After first use</th>
                </tr>
              </thead>
              <tbody>
                {[...VA_FUNDING_FEE.purchase].reverse().map((band) => (
                  <tr key={band.minDownPct}>
                    <th scope="row">{DOWN_LABEL[band.minDownPct]}</th>
                    <td className="is-figure text-lg">{pct(band.firstUse)}</td>
                    <td className="is-figure text-lg">{pct(band.subsequentUse)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section>
        <SectionHead title="Refinance loans" />
        <div className="cols mt-6">
          <p className="max-w-[28rem] text-ink-dim">
            Source:{" "}
            <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="link">
              VA funding fee and closing costs
            </a>
            . Schedule effective April 7, 2023.
          </p>
          <div
            className="table-scroll lg:col-span-3"
            role="region"
            aria-label="VA funding fee for refinance loans"
            tabIndex={0}
          >
            <table className="data-table table-fixed">
              <colgroup>
                <col className="w-2/3" />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">Refinance type</th>
                  <th scope="col">Funding fee</th>
                </tr>
              </thead>
              <tbody>
                {REFINANCE.map((r) => (
                  <tr key={r.type}>
                    <th scope="row">{r.type}</th>
                    <td className="is-figure text-lg">{pct(r.fee)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section>
        <SectionHead title="Who doesn&rsquo;t pay it" />
        <p className="mt-6 max-w-[45rem] text-lg">
          Veterans receiving VA compensation for a service-connected disability, certain surviving
          spouses, and some Purple Heart recipients are exempt from the funding fee.{" "}
          <span className="dim">Confirm your status with the VA.</span>
        </p>
      </section>
    </>
  );
}
