/**
 * Timeline markers in the fret language, replacing plain dots.
 * - "era": the double-diamond seal (nav centre ornament / FretDivider), white, filled with the page
 *   background so the timeline rule doesn't show through.
 * - "event": a small 回 (huiwen) — square in a square — in accent blue.
 * Both are drawn in whole px so the 1px lines stay crisp. Position the wrapper; the svg fills it.
 */
export default function FretMarker({ variant = "event", className = "" }) {
  const line = { stroke: "currentColor", strokeWidth: 1, strokeLinejoin: "miter" };

  if (variant === "era") {
    return (
      <svg width="19" height="19" viewBox="0 0 19 19" className={`text-text-primary ${className}`} aria-hidden="true">
        <path d="M9.5 0.5L18.5 9.5L9.5 18.5L0.5 9.5Z" fill="var(--background-color)" {...line} strokeWidth={1.5} />
        <path d="M9.5 5L14 9.5L9.5 14L5 9.5Z" fill="none" {...line} />
      </svg>
    );
  }

  return (
    <svg width="11" height="11" viewBox="0 0 11 11" className={`text-accent ${className}`} aria-hidden="true">
      <path d="M0.5 0.5h10v10h-10z" fill="var(--background-color)" {...line} />
      <rect x="3.5" y="3.5" width="4" height="4" fill="currentColor" />
    </svg>
  );
}
