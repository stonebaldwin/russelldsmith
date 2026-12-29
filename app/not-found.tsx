import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { SectionHead } from "@/components/SectionHead";
import { LOAN_NAV, PRIMARY_NAV } from "@/lib/routes";

export default function NotFound() {
  return (
    <div className="wrap stack pb-16 lg:pb-28">
      <div>
        <PageHead
          title="We can&rsquo;t find that page"
          intro="It may have moved, or the address may have a typo. Searching the guides is usually the quickest way back."
        />
        <form action="/search/" role="search" className="mt-6 flex max-w-[37.75rem] items-stretch gap-2">
          <input
            type="search"
            name="q"
            aria-label="Search guides"
            placeholder="Search VA, USDA, FHA, credit…"
            className="field mt-0!"
          />
          <button type="submit" className="btn btn-primary min-h-11! shrink-0 cursor-pointer">
            Search
          </button>
        </form>
      </div>

      <div className="cols gap-y-12!">
        {[
          { title: "Main pages", links: [{ label: "Home", href: "/" }, ...PRIMARY_NAV] },
          { title: "Loan programs", links: LOAN_NAV },
        ].map((group) => (
          <nav key={group.title} aria-label={group.title} className="lg:col-span-2">
            <SectionHead title={group.title} small className="pb-4!" />
            <ul className="rows">
              {group.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="row py-3! before:inset-x-0!">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </div>
  );
}
