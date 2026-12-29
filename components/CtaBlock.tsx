import { CTA } from "@/lib/site";
import { cn } from "@/lib/cn";
import { ApplyLink } from "./ApplyLink";

/** The one next step at the end of a page. */
export function CtaBlock({
  title = "Still have a question?",
  body = "Send Russell the situation and he will tell you what applies and what doesn’t.",
  className,
}: {
  title?: string;
  body?: string;
  className?: string;
}) {
  return (
    <aside className={cn("border-t border-line pt-8", className)}>
      <h2 className="h-section">{title}</h2>
      <p className="mt-3 max-w-xl text-lg text-ink-soft">{body}</p>
      <ApplyLink className="btn btn-primary mt-5">{CTA.label}</ApplyLink>
    </aside>
  );
}
