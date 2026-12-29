import Link from "next/link";
import { LOAN_NAV } from "@/lib/routes";
import { SITE, AUTHOR, CONTACT, COMPLIANCE } from "@/lib/site";

const GUIDE_LINKS = [
  { label: "All guides", href: "/blog/" },
  { label: "VA loans", href: "/blog/category/va-loans/" },
  { label: "USDA loans", href: "/blog/category/usda/" },
  { label: "FHA loans", href: "/blog/category/fha/" },
  { label: "First-time buyers", href: "/blog/category/1st-time-buyers/" },
  { label: "Tips", href: "/blog/category/tips/" },
];

const SITE_LINKS = [
  { label: "About Russell", href: "/about/" },
  { label: "Ask Russell", href: "/ask-russell/" },
  { label: "Calculators", href: "/mortgage-calculators/" },
  { label: "Events", href: "/events/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy policy", href: "/privacy/" },
];

function FooterList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-serif text-lg font-semibold text-white">{title}</h2>
      <ul className="mt-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-block py-1.5 text-base text-accent-light hover:text-white hover:underline hover:underline-offset-3"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-accent-deep text-accent-light">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl font-bold tracking-[-0.02em] text-white">{SITE.wordmark}</p>
            <p className="mt-3 max-w-xs text-base">
              Home loan guides and tools for buyers in North Carolina, South Carolina and Virginia.
            </p>
            <p className="mt-4 text-base">
              <a href={CONTACT.phoneHref} className="link">
                {CONTACT.phone}
              </a>
            </p>
            {CONTACT.email && CONTACT.emailHref ? (
              <p className="mt-1 text-base">
                <a href={CONTACT.emailHref} className="link break-words">
                  {CONTACT.email}
                </a>
              </p>
            ) : null}
          </div>
          <FooterList title="Loan programs" links={LOAN_NAV} />
          <FooterList title="Guides" links={GUIDE_LINKS} />
          <FooterList title="This site" links={SITE_LINKS} />
        </div>

        {/* Individual licensing and educational disclosure.
            TODO(compliance): NMLS #78989, the job title and the Equal Housing Lender
            notice are pending sign-off. Wording lives in lib/site.ts. */}
        <div className="mt-12 border-t border-line-dark pt-8">
          <div className="flex items-start gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- neutral Equal Housing Lender mark */}
            <img
              src="/media/site/equal-housing-lender.png"
              alt=""
              className="mt-0.5 h-8 w-auto shrink-0 brightness-0 invert"
            />
            <p className="text-base font-medium text-white">
              {AUTHOR.name}, {AUTHOR.role}, NMLS #{COMPLIANCE.nmlsId}. {COMPLIANCE.equalHousing}.
            </p>
          </div>
          <p className="mt-5 max-w-4xl text-sm text-mist">{COMPLIANCE.disclaimer}</p>
          <div className="mt-6 flex flex-col gap-1 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {SITE.wordmark}
            </p>
            <p>
              Built by{" "}
              <a href="https://solagon.com" target="_blank" rel="noopener noreferrer" className="link">
                Solagon
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
