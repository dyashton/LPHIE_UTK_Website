import SealFrame from "./SealFrame"

/**
 * Filmstrip CTA — culture thumbs + Instagram handle.
 * Pass `thumbs` (image URLs) when available; falls back to text-only seal mark.
 */
export default function InstagramStrip({ className = "", thumbs = [] }) {
  const shots = (thumbs || []).filter(Boolean).slice(0, 5)

  return (
    <div className={`w-full ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
        <div>
          <p className="font-cinzel text-xl sm:text-2xl text-text-primary">See the chapter live</p>
          <p className="mt-2 text-text-secondary text-base sm:text-lg max-w-xl">
            Photos, events, and brotherhood moments — follow us on Instagram.
          </p>
        </div>
        <a
          href="https://www.instagram.com/utklphie/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-cinzel text-accent text-lg underline underline-offset-8 decoration-accent/70 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 shrink-0"
        >
          @lphie_utk
        </a>
      </div>

      {shots.length > 0 ? (
        <a
          href="https://www.instagram.com/utklphie/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex gap-2 sm:gap-3 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          aria-label="Open Lambda Phi Epsilon UTK on Instagram"
        >
          {shots.map((url) => (
            <SealFrame key={url} size="sm" className="shrink-0 w-[28%] sm:w-[18%] min-w-24 aspect-square">
              <div className="h-full w-full overflow-hidden bg-primary">
                <img src={url} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
            </SealFrame>
          ))}
        </a>
      ) : null}
    </div>
  )
}
