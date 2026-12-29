import { FIGURES_CHECKED, FIGURES_YEAR, PROGRAM_FIGURES } from "@/lib/program-figures";
import { formatDate } from "@/lib/format";
import { SectionHead } from "./SectionHead";

/**
 * The homepage reference table: current limits and fees, each with its source.
 * Column widths land on the page's four-column grid.
 */
export function ProgramFigures() {
  return (
    <section aria-labelledby="figures-h">
      <SectionHead
        id="figures-h"
        title={`${FIGURES_YEAR} loan limits and fees`}
        sub="Each figure links to the agency that sets it"
        action={
          <p>
            Checked <time dateTime={FIGURES_CHECKED}>{formatDate(FIGURES_CHECKED)}</time>
          </p>
        }
      />
      <div className="table-scroll" role="region" aria-labelledby="figures-h" tabIndex={0}>
        <table className="w-full border-collapse text-left lg:table-fixed">
          <colgroup>
            <col className="lg:w-[51%]" />
            <col className="lg:w-[25.5%]" />
            <col className="max-sm:hidden" />
          </colgroup>
          <thead className="sr-only">
            <tr>
              <th scope="col">What it is</th>
              <th scope="col">Amount</th>
              <th scope="col">Set by</th>
            </tr>
          </thead>
          <tbody>
            {PROGRAM_FIGURES.map((f) => {
              const source = (
                <a href={f.source.url} target="_blank" rel="noopener noreferrer" className="link py-1">
                  {f.source.name}
                </a>
              );
              return (
                <tr key={f.id} className="border-b border-line align-baseline lg:align-middle">
                  <th scope="row" className="h-sub py-5 pr-4 text-left">
                    {f.label}
                    <span className="block font-normal text-ink-dim">{f.note}</span>
                    {/* The source gets its own column from 640px up. */}
                    <span className="block font-normal text-ink-dim sm:hidden">Set by {source}</span>
                  </th>
                  <td className="num py-5 text-right text-[1.625rem] leading-8 whitespace-nowrap sm:pr-6 lg:text-left lg:text-[2rem] lg:leading-10">
                    {f.value}
                  </td>
                  <td className="py-5 max-sm:hidden max-lg:text-right">{source}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
