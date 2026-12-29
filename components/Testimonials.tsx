import { TESTIMONIALS } from "@/lib/reviews";
import { cn } from "@/lib/cn";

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
    <section className={cn(className)} aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="h-section">
        {title}
      </h2>
      <div className="mt-7 grid gap-x-16 gap-y-10 md:grid-cols-2">
        {items.map((t, i) => (
          <figure key={i} className="border-t border-line pt-5">
            <blockquote className="text-lg text-ink-soft">&ldquo;{t.body}&rdquo;</blockquote>
            <figcaption className="mt-3 text-base text-muted">
              {t.author}
              {t.role ? `, ${t.role}` : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
