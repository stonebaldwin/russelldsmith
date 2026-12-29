import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { LoanMenu } from "./LoanMenu";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { SearchBar } from "./SearchBar";
import { CTA } from "@/lib/site";

/** 64px high: name and links on the left, search and one main button on the right. */
export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-50 border-b border-line bg-ground">
      <div className="wrap flex h-[63px] items-center justify-between gap-3 sm:gap-6">
        <div className="flex items-center gap-6 xl:gap-14">
          <Wordmark />
          <nav className="hidden items-center gap-4 xl:gap-7 lg:flex" aria-label="Primary">
            <LoanMenu />
            <NavLinks />
          </nav>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <SearchBar />
          <Link href={CTA.href} className="btn btn-primary max-lg:px-3">
            <span className="sm:hidden" aria-hidden="true">
              Contact
            </span>
            <span className="max-sm:sr-only">{CTA.label}</span>
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
