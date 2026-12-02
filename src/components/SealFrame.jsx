import PortraitCornerTicks from "./PortraitCornerTicks"

/** Shared seal-frame language: corner ticks around any media/panel. */
export default function SealFrame({
  children,
  className = "",
  size = "md",
  ticksClassName = "",
}) {
  return (
    <div className={`group relative ${className}`}>
      {children}
      <PortraitCornerTicks size={size} className={ticksClassName} />
    </div>
  )
}
