import Link from "next/link";
import { CTA } from "@/lib/site";

/**
 * Primary inquiry CTA link. Routes to /contact/ in education/inquiry mode
 * (no external corporate lender application portal). Pass button styling via
 * className.
 */
export function ApplyLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  if (CTA.external) {
    return (
      <a
        href={CTA.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={CTA.href} className={className}>
      {children}
    </Link>
  );
}
