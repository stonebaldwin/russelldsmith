import { VA_FUNDING_FEE } from "@/lib/calc/rates";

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
    <div className="max-w-3xl">
      <section>
        <h2 className="h-section">Purchase and construction loans</h2>
        <p className="mt-2 text-lg text-ink-soft">
          The fee is a share of the loan amount. It depends on your down payment and whether you
          have used a VA loan before.
        </p>
        <div className="table-scroll mt-5" role="region" aria-label="VA funding fee for purchase and construction loans" tabIndex={0}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Down payment</th>
                <th scope="col" className="is-num">
                  First use
                </th>
                <th scope="col" className="is-num">
                  After first use
                </th>
              </tr>
            </thead>
            <tbody>
              {[...VA_FUNDING_FEE.purchase].reverse().map((band) => (
                <tr key={band.minDownPct}>
                  <th scope="row">{DOWN_LABEL[band.minDownPct]}</th>
                  <td className="is-num">{pct(band.firstUse)}</td>
                  <td className="is-num">{pct(band.subsequentUse)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="h-section">Refinance loans</h2>
        <div className="table-scroll mt-5" role="region" aria-label="VA funding fee for refinance loans" tabIndex={0}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Refinance type</th>
                <th scope="col" className="is-num">
                  Funding fee
                </th>
              </tr>
            </thead>
            <tbody>
              {REFINANCE.map((r) => (
                <tr key={r.type}>
                  <th scope="row">{r.type}</th>
                  <td className="is-num">{pct(r.fee)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-base text-muted">
          Source:{" "}
          <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="link">
            VA funding fee and closing costs
          </a>
          . Schedule effective April 7, 2023.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="h-section">Who doesn&rsquo;t pay it</h2>
        <p className="mt-3 text-lg text-ink-soft">
          Veterans receiving VA compensation for a service-connected disability, certain surviving
          spouses, and some Purple Heart recipients are exempt from the funding fee. Confirm your
          status with the VA.
        </p>
      </section>
    </div>
  );
}
