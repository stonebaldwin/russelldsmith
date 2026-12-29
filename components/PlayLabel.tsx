/** The play control drawn over a video still. Sits inside a `group` button. */
export function PlayLabel({ children = "Play video" }: { children?: React.ReactNode }) {
  return (
    <span className="absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-2.5 rounded-sm bg-accent-deep px-4 text-base font-semibold text-white transition-colors group-hover:bg-accent sm:bottom-4 sm:left-4">
      <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
        <path d="M0 0l12 7-12 7z" />
      </svg>
      {children}
    </span>
  );
}
