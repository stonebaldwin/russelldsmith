import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { LOAN_NAV, POLICY_PAGES } from "@/lib/routes";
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
  ...POLICY_PAGES,
];

const QUIET_LINK = "inline-block py-1 text-ink-dim hover:text-ink";

function FooterList({
  title,
  links,
  className,
}: {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
}) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="h-sub">{title}</h2>
      <ul className="mt-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={QUIET_LINK}>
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
    <footer className="overflow-hidden border-t border-line">
      <div className="wrap pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          <div className="max-lg:col-span-2">
            <Wordmark className="-my-2" />
            <p className="mt-3 max-w-60 text-ink-dim">
              Home loan guides and tools for buyers in North Carolina, South Carolina and Virginia.
            </p>
            <p className="mt-3">
              <a href={CONTACT.phoneHref} className={QUIET_LINK}>
                {CONTACT.phone}
              </a>
            </p>
            {CONTACT.email && CONTACT.emailHref ? (
              <p>
                <a href={CONTACT.emailHref} className={`${QUIET_LINK} break-words`}>
                  {CONTACT.email}
                </a>
              </p>
            ) : null}
          </div>
          {/* On phones this long list takes the left column, the two short ones the right. */}
          <FooterList title="Loan programs" links={LOAN_NAV} className="max-lg:row-span-2" />
          <FooterList title="Guides" links={GUIDE_LINKS} />
          <FooterList title="This site" links={SITE_LINKS} />
        </div>

        {/* Individual licensing and educational disclosure.
            TODO(compliance): NMLS #78989, the job title and the Equal Housing Lender
            notice are pending sign-off. Wording lives in lib/site.ts. */}
        <div className="mt-16 border-t border-line" />
        <div className="cols pt-6 text-sm text-ink-dim">
          <p className="flex items-start gap-3 text-ink">
            {/* eslint-disable-next-line @next/next/no-img-element -- neutral Equal Housing Lender mark */}
            <img
              src="/media/site/equal-housing-lender.png"
              alt=""
              className="mt-0.5 h-8 w-auto shrink-0 brightness-0"
            />
            <span>
              {AUTHOR.name}, {AUTHOR.role}, NMLS #{COMPLIANCE.nmlsId}. {COMPLIANCE.equalHousing}.
            </span>
          </p>
          <p className="lg:col-span-2">{COMPLIANCE.disclaimer}</p>
          <p>
            © {year} {SITE.name}. Built by{" "}
            <a
              href="https://solagon.com"
              target="_blank"
              rel="noopener noreferrer"
              className="-my-0.5 inline-block py-0.5 underline decoration-line-strong underline-offset-3 hover:text-ink"
            >
              Solagon
            </a>
          </p>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element -- the site name as an outline, drawn by scripts/gen-wordmark.ts */}
        <img
          src="/media/site/wordmark-outline.svg"
          alt=""
          width={1256}
          height={93}
          loading="lazy"
          className="-mx-1 mt-16 mb-8 h-auto w-[calc(100%+8px)] max-w-none lg:mt-28 lg:mb-10"
        />
      </div>
    </footer>
  );
}
