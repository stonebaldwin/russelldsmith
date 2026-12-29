import { cn } from "@/lib/cn";
import { RATING } from "@/lib/reviews";

const STAR = "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z";

/**
 * Five stars drawn once as a graphic, with the filled layer cropped to the
 * rating. No star characters, so text readers never see ten of them.
 */
export function Stars({ value, className }: { value: number; className?: string }) {
  const five = [0, 1, 2, 3, 4].map((i) => (
    <path key={i} transform={`translate(${i * 20} 0)`} d={STAR} />
  ));
  const filled = Math.max(0, Math.min(5, value)) * 20;
  return (
    <svg
      viewBox="0 0 100 20"
      width="100"
      height="20"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <g className="fill-well">{five}</g>
      <svg width={filled} height="20">
        <g className="fill-ink">{five}</g>
      </svg>
    </svg>
  );
}

/** Star rating and review count, linking to Russell's Experience.com reviews. */
export function RatingBadge({ className }: { className?: string }) {
  return (
    <p className={cn("text-sm text-ink-dim", className)}>
      <Stars value={RATING.value} className="mb-1.5 h-4 w-20" />
      <a
        href={RATING.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block py-1 text-ink-dim transition-colors hover:text-ink"
      >
        <span className="num font-medium text-ink">{RATING.value}</span> out of {RATING.max} from{" "}
        <span className="num">{RATING.count.toLocaleString("en-US")}</span> reviews on{" "}
        <span className="link">{RATING.source}</span>
      </a>
    </p>
  );
}
