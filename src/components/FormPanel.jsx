import PortraitCornerTicks from "./PortraitCornerTicks"
import { FretCornerMark } from "./FretFrame"

/**
 * Chapter “desk” chrome around third-party form embeds.
 * `fret`: frame it with the hero's connected fret corners (top-left, bottom-right — like the corners
 * of an invitation) instead of the plain corner ticks. Frame line sits ~6px outside the panel border.
 */
export default function FormPanel({
  children,
  label = "Beta Kappa",
  className = "",
  fret = false,
}) {
  return (
    <div className={`group relative ${className}`}>
      {fret && (
        <div className="pointer-events-none absolute inset-0 text-text-primary/50" aria-hidden>
          <FretCornerMark at="tl" className="-top-[14px] -left-[14px]" />
          <FretCornerMark at="br" className="-bottom-[14px] -right-[14px]" />
        </div>
      )}
      <div className="relative border border-accent/40 bg-primary/70">
        <div className="flex items-center justify-between gap-3 border-b border-accent/25 px-4 py-2.5 sm:px-5">
          <p className="font-cinzel text-sm sm:text-base tracking-wide text-text-primary">
            {label}
          </p>
          <span className="h-px flex-1 max-w-16 bg-text-primary/50" aria-hidden />
        </div>
        <div className="relative">{children}</div>
        {!fret && <PortraitCornerTicks size="md" />}
      </div>
    </div>
  )
}
