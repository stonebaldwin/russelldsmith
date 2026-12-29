import { cn } from "@/lib/cn";
import { CONTACT, CTA } from "@/lib/site";
import { ApplyLink } from "./ApplyLink";
import { Arrow } from "./Arrow";

/** The one next step at the end of a page: a full-width dark band that meets the footer. */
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
    <aside className={cn("on-dark bleed", className)}>
      <div className="cols items-end gap-y-8!">
        <div className="lg:col-span-2">
          <h2 className="h-page">{title}</h2>
          <p className="mt-4 max-w-[36rem] text-[1.0625rem] leading-7 text-ink-dim">{body}</p>
        </div>
        <div className="flex flex-wrap gap-2 lg:col-span-2 lg:justify-end">
          <ApplyLink className="btn btn-large btn-primary">
            {CTA.label}
            <Arrow />
          </ApplyLink>
          <a href={CONTACT.phoneHref} className="btn btn-large btn-key">
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </aside>
  );
}
