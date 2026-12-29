import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { LoanMenu } from "./LoanMenu";
import { MobileMenu } from "./MobileMenu";
import { SearchBar } from "./SearchBar";
import { PRIMARY_NAV } from "@/lib/routes";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6 lg:h-[4.5rem]">
        <Wordmark />
        <nav className="ml-auto hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Primary">
          <LoanMenu />
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-base font-medium whitespace-nowrap text-ink-soft hover:text-accent-deep hover:underline hover:underline-offset-4"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 lg:ml-1">
          <SearchBar />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
