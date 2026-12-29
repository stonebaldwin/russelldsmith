import { TESTIMONIALS } from "@/lib/reviews";
import { SectionHead } from "./SectionHead";

/** Client and Realtor reviews in full. The rating itself sits in RatingBadge. */
export function Testimonials({
  title = "What clients say",
  limit,
  className,
}: {
  title?: string;
  limit?: number;
  className?: string;
}) {
  const items = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  return (
    <section className={className} aria-labelledby="testimonials-heading">
      <SectionHead id="testimonials-heading" title={title} />
      <div className="rows">
        {items.map((t, i) => (
          <figure key={i} className="cols gap-y-3! py-6">
            <blockquote className="max-w-[45rem] text-lg text-pretty lg:order-2 lg:col-span-3">
              &ldquo;{t.body}&rdquo;
            </blockquote>
            <figcaption className="text-ink-dim">
              {t.author}
              {t.role ? `, ${t.role}` : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
