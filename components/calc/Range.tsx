"use client";

/** The slider itself: thin track, blue fill, small handle. Name it with `label` or `id` + a <label>. */
export function Range({
  id,
  label,
  value,
  min,
  max,
  step,
  valueText,
  onChange,
}: {
  id?: string;
  label?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  /** what a screen reader says instead of the bare number */
  valueText?: string;
  onChange: (n: number) => void;
}) {
  const shown = Math.min(Math.max(value, min), max);
  const share = (shown - min) / (max - min);
  return (
    <div className="range">
      <span className="w-full bg-well" />
      <span className="bg-brand" style={{ width: `calc((100% - var(--handle)) * ${share} + var(--handle) / 2)` }} />
      <input
        id={id}
        type="range"
        aria-label={label}
        aria-valuetext={valueText}
        min={min}
        max={max}
        step={step}
        value={shown}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}
