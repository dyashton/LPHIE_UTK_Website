import { useContext, useMemo, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import Title from "../components/Title"
import PageContainer from "../components/PageContainer"
import Reveal from "../components/Reveal"
import InstagramStrip from "../components/InstagramStrip"
import GalleryLightbox from "../components/GalleryLightbox"
import FlagBar from "../components/FlagBar"
import SealFrame from "../components/SealFrame"
import { BrothersContext } from "../providers/BrothersContext"
import { partitionGallery } from "../utils/galleryMeta"

const MotionImg = motion.img

/** Bento span pattern by mosaic index (md+) */
const BENTO_CLASS = [
  "md:col-span-2 md:row-span-2 aspect-4/3 md:aspect-auto md:min-h-88",
  "aspect-4/3",
  "aspect-4/3",
  "md:col-span-2 aspect-16/9",
  "aspect-4/3",
  "aspect-3/4 md:aspect-4/3",
  "aspect-4/3",
  "md:col-span-2 aspect-16/10",
]

export default function Gallery() {
  const { galleryImages } = useContext(BrothersContext)
  const [active, setActive] = useState(null)
  const reduced = useReducedMotion()
  const images = useMemo(
    () => (Array.isArray(galleryImages) ? galleryImages : []),
    [galleryImages]
  )

  const { hero, filmstrip, mosaic } = useMemo(
    () => partitionGallery(images),
    [images]
  )

  return (
    <PageContainer className="pb-20" maxWidthClassName="max-w-7xl">
      <Title as="h1" variant="page" text="Gallery" />
      <FlagBar className="mt-6" />

      {images.length === 0 ? (
        <p className="mt-10 text-text-secondary">Loading photos…</p>
      ) : (
        <>
          {hero ? (
            <Reveal className="mt-10">
              <div className="flex flex-col gap-3 sm:gap-4">
                <SealFrame className="w-full">
                  <button
                    type="button"
                    className="relative w-full overflow-hidden bg-primary aspect-16/9 lg:aspect-21/9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                    onClick={() => setActive(hero.index)}
                    aria-label="Open featured gallery photo"
                  >
                    <MotionImg
                      src={hero.url}
                      alt={hero.caption || ""}
                      className="h-full w-full object-cover"
                      initial={reduced ? false : { opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { duration: 0.9, ease: "easeOut" }
                      }
                    />
                    <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent opacity-80" />
                    {hero.caption ? (
                      <span className="pointer-events-none absolute bottom-4 left-4 sm:bottom-6 sm:left-6 font-cinzel text-text-primary text-sm sm:text-base tracking-wide">
                        {hero.caption}
                      </span>
                    ) : null}
                  </button>
                </SealFrame>

                {filmstrip.length > 0 ? (
                  <div
                    className="flex gap-3 sm:gap-4 overflow-x-auto pb-1 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing"
                    aria-label="Featured photos"
                  >
                    {filmstrip.map((item) => (
                      <SealFrame
                        key={item.url}
                        size="sm"
                        className="shrink-0 snap-start w-[min(72vw,20rem)] sm:w-[min(40vw,22rem)]"
                      >
                        <button
                          type="button"
                          className="group relative w-full overflow-hidden bg-primary aspect-4/3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                          onClick={() => setActive(item.index)}
                          aria-label={item.caption || `Open gallery photo ${item.index + 1}`}
                        >
                          <img
                            src={item.url}
                            alt={item.caption || ""}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                          {item.caption ? (
                            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-3 py-2 text-left text-xs text-text-primary">
                              {item.caption}
                            </span>
                          ) : null}
                        </button>
                      </SealFrame>
                    ))}
                  </div>
                ) : null}
              </div>
            </Reveal>
          ) : null}

          {mosaic.length > 0 ? (
            <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:auto-rows-[minmax(10rem,auto)]">
              {mosaic.map((item, i) => (
                <Reveal
                  key={item.url}
                  delay={Math.min(i * 0.06, 0.36)}
                  className={BENTO_CLASS[i % BENTO_CLASS.length]}
                >
                  <button
                    type="button"
                    className="group relative h-full w-full min-h-[10rem] overflow-hidden bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                    onClick={() => setActive(item.index)}
                    aria-label={item.caption || `Open gallery photo ${item.index + 1}`}
                  >
                    <img
                      src={item.url}
                      alt={item.caption || ""}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                    {item.caption ? (
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 opacity-0 bg-linear-to-t from-black/75 to-transparent px-2 py-2 text-left text-[0.65rem] sm:text-xs text-text-primary transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        {item.caption}
                      </span>
                    ) : null}
                  </button>
                </Reveal>
              ))}
            </div>
          ) : null}
        </>
      )}

      <Reveal className="mt-14">
        <InstagramStrip thumbs={images.slice(0, 5)} />
      </Reveal>

      <GalleryLightbox
        images={images}
        active={active}
        onClose={() => setActive(null)}
        onChange={setActive}
      />
    </PageContainer>
  )
}
