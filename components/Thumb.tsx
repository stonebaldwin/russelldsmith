import { cn } from "@/lib/cn";

/**
 * Post thumbnail in a fixed aspect-ratio box, so nothing shifts as it loads.
 * Plain <img>: the files are pre-sized and served with immutable cache headers.
 */
export function Thumb({
  src,
  alt,
  ratio = "16/10",
  className,
  sizes,
  priority = false,
}: {
  src?: string;
  alt: string;
  ratio?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("overflow-hidden bg-accent-light", className)} style={{ aspectRatio: ratio }}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- static local images, no next/image optimizer dependency at launch
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className="h-full w-full object-cover"
        />
      ) : null}
    </div>
  );
}
