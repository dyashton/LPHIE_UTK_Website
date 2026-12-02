import DragonSeal from "./DragonSeal"

/** Chapter seal surfacing slowly while data loads. */
export default function SealLoading({ label = "Loading…", className = "" }) {
  return (
    <div className={`flex items-center gap-3 text-text-secondary ${className}`} role="status">
      <DragonSeal size={40} className="seal-loading" />
      <span className="text-sm">{label}</span>
    </div>
  )
}
