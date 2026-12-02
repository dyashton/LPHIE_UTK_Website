const VARIANT = {
  // Ritual page lockup — white Cinzel
  page: "text-left text-3xl sm:text-5xl lg:text-6xl text-text-primary font-cinzel tracking-wide",
  // Section titles — Plex hierarchy, not blue Cinzel
  section:
    "text-left text-2xl sm:text-3xl lg:text-4xl text-text-primary font-medium tracking-tight",
  // Greek / motto / ceremonial accent moments
  ritual:
    "text-left text-xl sm:text-2xl lg:text-3xl text-text-primary font-cinzel tracking-wide",
}

export default function Title({
  text,
  className = "",
  as: As = "h2",
  variant = "page",
}) {
  const Component = As
  const base = VARIANT[variant] || VARIANT.page
  return <Component className={`${base} ${className}`}>{text}</Component>
}
