import { motion, useReducedMotion } from "framer-motion"

/**
 * Fraternity flag–inspired white bar (royal blue field optional).
 * variant: "line" thin rule | "field" blue strip with white bar
 */
export default function FlagBar({
  className = "",
  variant = "line",
  animate = true,
  widthClassName = "w-16 sm:w-24",
}) {
  const reduced = useReducedMotion()
  const shouldAnimate = animate && !reduced

  if (variant === "field") {
    return (
      <div
        className={`relative h-3 w-full max-w-md overflow-hidden bg-accent ${className}`}
        aria-hidden
      >
        <motion.div
          className="absolute inset-y-[5px] left-0 right-0 bg-text-primary"
          initial={shouldAnimate ? { scaleX: 0 } : false}
          whileInView={shouldAnimate ? { scaleX: 1 } : undefined}
          animate={!shouldAnimate ? { scaleX: 1 } : undefined}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
        />
      </div>
    )
  }

  return (
    <motion.div
      className={`h-px bg-text-primary/90 ${widthClassName} ${className}`}
      aria-hidden
      initial={shouldAnimate ? { scaleX: 0, opacity: 0 } : false}
      whileInView={shouldAnimate ? { scaleX: 1, opacity: 1 } : undefined}
      animate={!shouldAnimate ? { scaleX: 1, opacity: 1 } : undefined}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      style={{ transformOrigin: "left" }}
    />
  )
}
