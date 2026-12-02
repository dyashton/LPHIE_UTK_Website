import PortraitCornerTicks from "./PortraitCornerTicks"

/** Chapter “desk” chrome around third-party form embeds. */
export default function FormPanel({
  children,
  label = "Beta Kappa",
  className = "",
}) {
  return (
    <div className={`group relative ${className}`}>
      <div className="relative border border-accent/40 bg-primary/70">
        <div className="flex items-center justify-between gap-3 border-b border-accent/25 px-4 py-2.5 sm:px-5">
          <p className="font-cinzel text-sm sm:text-base tracking-wide text-text-primary">
            {label}
          </p>
          <span className="h-px flex-1 max-w-16 bg-text-primary/50" aria-hidden />
        </div>
        <div className="relative">{children}</div>
        <PortraitCornerTicks size="md" />
      </div>
    </div>
  )
}
