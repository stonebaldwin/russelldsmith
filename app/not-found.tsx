import Link from "next/link";
import { LOAN_NAV, PRIMARY_NAV } from "@/lib/routes";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
      <h1 className="h-page">We can&rsquo;t find that page</h1>
      <p className="lead mt-4 max-w-2xl">
        It may have moved, or the address may have a typo. Searching the guides is usually the
        quickest way back.
      </p>
      <form action="/search/" role="search" className="mt-7 flex max-w-xl items-stretch gap-3">
        <input
          type="search"
          name="q"
          aria-label="Search guides"
          placeholder="Search VA, USDA, FHA, credit…"
          className="field mt-0!"
        />
        <button type="submit" className="btn btn-primary shrink-0 cursor-pointer">
          Search
        </button>
      </form>

      <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
        {[
          { title: "Main pages", links: [{ label: "Home", href: "/" }, ...PRIMARY_NAV] },
          { title: "Loan programs", links: LOAN_NAV },
        ].map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="h-sub">{group.title}</h2>
            <ul className="mt-3 grid gap-x-8 border-b border-line sm:grid-cols-2">
              {group.links.map((item) => (
                <li key={item.href} className="border-t border-line py-3">
                  <Link href={item.href} className="link text-lg">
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
