import { cn } from "@/lib/cn";

/**
 * Page title on the left, what the page gives you on the right, then the rule.
 * The two start on one baseline, however long the introduction is.
 */
export function PageHead({
  title,
  intro,
  children,
  className,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** the page's one main action, under the introduction */
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("page-intro rule cols items-baseline pt-9 pb-7 lg:pt-14 lg:pb-10", className)}>
      <h1 className="h-page lg:col-span-2">{title}</h1>
      {intro || children ? (
        <div className="lg:col-span-2">
          {intro ? <p className="max-w-[35rem] text-lg text-ink-dim">{intro}</p> : null}
          {children ? <div className={cn("flex flex-wrap gap-2", intro ? "mt-6" : null)}>{children}</div> : null}
        </div>
      ) : null}
    </header>
  );
}
