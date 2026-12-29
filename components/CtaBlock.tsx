import { CONTACT, CTA } from "@/lib/site";
import { ApplyLink } from "./ApplyLink";
import { SectionHead } from "./SectionHead";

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
    <aside className={className}>
      <SectionHead title={title} sub={body} small />
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <ApplyLink className="btn btn-primary">{CTA.label}</ApplyLink>
        <a href={CONTACT.phoneHref} className="btn btn-key">
          {CONTACT.phone}
        </a>
      </div>
    </aside>
  );
}
