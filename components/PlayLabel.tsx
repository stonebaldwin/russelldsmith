/** The play control drawn over a video still. Sits inside a `group` button. */
export function PlayLabel({ children = "Play video" }: { children?: React.ReactNode }) {
  return (
    <span className="btn btn-invert absolute bottom-4 left-4 gap-2 group-hover:bg-well">
      <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
        <path d="M0 0l12 7-12 7z" />
      </svg>
      {children}
    </span>
  );
}
