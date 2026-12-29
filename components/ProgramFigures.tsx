import { FIGURES_CHECKED, FIGURES_YEAR, PROGRAM_FIGURES } from "@/lib/program-figures";
import { formatDate } from "@/lib/format";

/** The homepage reference table: current limits and fees, each with its source. */
export function ProgramFigures() {
  return (
    <section aria-labelledby="figures-h" className="on-dark bg-accent-deep text-accent-light">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-16 lg:py-16">
        <div>
          <h2 id="figures-h" className="h-section">
            {FIGURES_YEAR} loan limits and fees
          </h2>
          <p className="mt-4 text-base">
            The figures buyers ask about most, each linked to the agency that sets it.
          </p>
          <p className="mt-4 text-base text-mist">
            Checked <time dateTime={FIGURES_CHECKED}>{formatDate(FIGURES_CHECKED)}</time>.
          </p>
        </div>

        <div
          className="table-scroll -mx-4 px-4 sm:mx-0 sm:px-0"
          role="region"
          aria-labelledby="figures-h"
          tabIndex={0}
        >
          <table className="w-full min-w-[21rem] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-mist text-sm text-mist">
                <th scope="col" className="pr-3 pb-2.5 font-medium sm:pr-4">
                  What it is
                </th>
                <th scope="col" className="pr-3 pb-2.5 text-right font-medium sm:pr-6">
                  Amount
                </th>
                <th scope="col" className="w-14 pb-2.5 pl-1 font-medium whitespace-nowrap sm:w-24 sm:pl-2">
                  Set by
                </th>
              </tr>
            </thead>
            <tbody>
              {PROGRAM_FIGURES.map((f) => (
                <tr key={f.id} className="border-b border-line-dark align-baseline last:border-0">
                  <th scope="row" className="py-3.5 pr-3 font-medium text-white sm:pr-4">
                    {f.label}
                    <span className="mt-0.5 block text-sm font-normal text-mist">{f.note}</span>
                  </th>
                  <td className="num py-3.5 pr-3 text-right text-xl leading-tight font-semibold whitespace-nowrap text-white sm:pr-6 sm:text-2xl">
                    {f.value}
                  </td>
                  <td className="py-3.5 pl-1 sm:pl-2">
                    <a href={f.source.url} target="_blank" rel="noopener noreferrer" className="link">
                      {f.source.name}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
