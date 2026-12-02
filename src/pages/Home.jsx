import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { useState, useEffect, useContext, useMemo, useRef } from "react"
import { Link } from "react-router-dom"
import { ChevronDown } from "lucide-react"
import Papa from "papaparse"
import { BrothersContext } from "../providers/BrothersContext"
import PageContainer from "../components/PageContainer"
import Reveal from "../components/Reveal"
import InstagramStrip from "../components/InstagramStrip"
import { HoverFretFrame, FretCornerMark } from "../components/FretFrame"
import SealFrame from "../components/SealFrame"
import FlagBar from "../components/FlagBar"
import DragonSeal from "../components/DragonSeal"
import SealLoading from "../components/SealLoading"
import FretDivider from "../components/FretDivider"
import FretMarker from "../components/FretMarker"
import Title from "../components/Title"
import HeroClouds from "../components/HeroClouds"
import cloud03 from "../assets/clouds/cloud-03.png"
import cloud04 from "../assets/clouds/cloud-04.png"
import cloud06 from "../assets/clouds/cloud-06.png"
import cloud07 from "../assets/clouds/cloud-07.png"
import rockPainting from "../assets/chapter/rock-painting.jpg"
import charterCeremony from "../assets/chapter/charter-ceremony.jpg"
import mixerGroup from "../assets/chapter/mixer-group.jpg"
const EXPLORE = [
  { to: "/chapter-timeline", label: "Chapter Timeline", blurb: "Founding to Beta Kappa" },
  { to: "/family-tree", label: "Family Tree", blurb: "Lineage across schools" },
  { to: "/gallery", label: "Gallery", blurb: "Culture in photos" },
  { to: "/philanthropy", label: "Philanthropy", blurb: "Be The Match" },
]

const MotionDiv = motion.div
const MotionH1 = motion.h1

const SPOTLIGHT_DWELL_MS = 5000
const SPOTLIGHT_CLOUD_MS = 2600
const SPOTLIGHT_SWAP_MS = 1200

// ponytail: rAF scrollLeft marquee; pause on hover/interact so users can drag/wheel freely
function useBrotherhoodAutoScroll(enabled) {
  const ref = useRef(null)

  useEffect(() => {
    if (!enabled) return
    const el = ref.current
    if (!el) return

    let raf = 0
    let hovering = false
    let pausedUntil = 0
    const pause = () => {
      pausedUntil = performance.now() + 3000
    }
    const onEnter = () => {
      hovering = true
    }
    const onLeave = () => {
      hovering = false
    }
    // Duplicate list → wrap at halfway for a seamless loop (also while dragging)
    const onScroll = () => {
      const half = el.scrollWidth / 2
      if (half > 0 && el.scrollLeft >= half) el.scrollLeft -= half
    }

    el.addEventListener("pointerenter", onEnter)
    el.addEventListener("pointerleave", onLeave)
    el.addEventListener("pointerdown", pause)
    el.addEventListener("wheel", pause, { passive: true })
    el.addEventListener("touchstart", pause, { passive: true })
    el.addEventListener("scroll", onScroll, { passive: true })

    const tick = () => {
      if (!hovering && performance.now() >= pausedUntil) {
        el.scrollLeft += 0.35
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener("pointerenter", onEnter)
      el.removeEventListener("pointerleave", onLeave)
      el.removeEventListener("pointerdown", pause)
      el.removeEventListener("wheel", pause)
      el.removeEventListener("touchstart", pause)
      el.removeEventListener("scroll", onScroll)
    }
  }, [enabled])

  return ref
}

function useTimelineEvents() {
  const [events, setEvents] = useState([])
  const [status, setStatus] = useState("loading")

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch("/api/datasets/timeline")
        if (!res.ok) throw new Error("timeline")
        const payload = await res.json()
        const results = Papa.parse(payload.csvText, { header: true, skipEmptyLines: true })
        const parsed = results.data.map((item) => ({
          date: item.date,
          title: item.title,
          description: item.description,
          imageIndex: item.imageIndex !== undefined && item.imageIndex !== "" ? Number(item.imageIndex) : null,
        }))
        if (!cancelled) {
          setEvents(parsed)
          setStatus("ok")
        }
      } catch {
        if (!cancelled) setStatus("error")
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  return { events, status }
}

export default function Home() {
  const [imgIndex, setImgIndex] = useState(0)
  const [spotlightIndex, setSpotlightIndex] = useState(0)
  const [spotlightCloudsOn, setSpotlightCloudsOn] = useState(false)
  const [spotlightCloudPass, setSpotlightCloudPass] = useState(0)
  const { homeImages, brothers, images, galleryImages, loading } = useContext(BrothersContext)
  const reducedMotion = useReducedMotion()
  const { events: timelineEvents, status: timelineStatus } = useTimelineEvents()

  const recentEvents = useMemo(() => {
    if (!timelineEvents.length) return []
    return timelineEvents.slice(-4).reverse()
  }, [timelineEvents])

  const portraitBrothers = useMemo(() => {
    // Active house only (exclude alumni)
    return (brothers || [])
      .filter((b) => b.position !== "Alumni" && b.position !== "Inactive" && images?.[b.lineName])
      .slice(0, 12)
  }, [brothers, images])

  const alumniHighlights = useMemo(() => {
    return (brothers || [])
      .filter((b) => b.position === "Alumni" && images?.[b.lineName])
      .slice(0, 3)
  }, [brothers, images])

  const spotlightPool = useMemo(() => {
    const actives = (brothers || []).filter(
      (b) => b.position !== "Alumni" && b.position !== "Inactive" && images?.[b.lineName]
    )
    return actives.length ? actives : portraitBrothers
  }, [brothers, images, portraitBrothers])

  const spotlight = spotlightPool[spotlightIndex % Math.max(spotlightPool.length, 1)] || null

  const stats = useMemo(() => {
    const classes = new Set((brothers || []).map((b) => b.crossingClass).filter(Boolean))
    return {
      brothers: brothers?.length || 0,
      classes: classes.size,
      years: Math.max(1, new Date().getFullYear() - 2020),
    }
  }, [brothers])

  // Hero is full-bleed, so only photos ≥1920px wide belong here. The Instagram-sourced
  // chapter shots (1440px, heavily compressed) stay in smaller slots until originals arrive.
  const heroImages = useMemo(
    () => [...(homeImages || []), mixerGroup],
    [homeImages]
  )

  useEffect(() => {
    heroImages.forEach((url) => {
      const img = new Image()
      img.src = url
    })
  }, [heroImages])

  useEffect(() => {
    if (reducedMotion) return
    if (heroImages.length <= 1) return
    const interval = setInterval(() => {
      setImgIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [heroImages, reducedMotion])

  useEffect(() => {
    if (spotlightPool.length <= 1) return
    if (reducedMotion) {
      const t = setInterval(() => {
        setSpotlightIndex((i) => (i + 1) % spotlightPool.length)
      }, 6000)
      return () => clearInterval(t)
    }

    let cancelled = false
    const timeouts = new Set()
    const later = (fn, ms) => {
      const t = setTimeout(() => {
        timeouts.delete(t)
        fn()
      }, ms)
      timeouts.add(t)
    }

    const cycle = () => {
      later(() => {
        if (cancelled) return
        setSpotlightCloudsOn(true)
        setSpotlightCloudPass((k) => k + 1)
        later(() => {
          if (!cancelled) setSpotlightIndex((i) => (i + 1) % spotlightPool.length)
        }, SPOTLIGHT_SWAP_MS)
        later(() => {
          if (cancelled) return
          setSpotlightCloudsOn(false)
          cycle()
        }, SPOTLIGHT_CLOUD_MS)
      }, SPOTLIGHT_DWELL_MS)
    }

    cycle()
    return () => {
      cancelled = true
      timeouts.forEach(clearTimeout)
    }
  }, [spotlightPool.length, reducedMotion])

  const heroImageUrl = heroImages.length ? heroImages[imgIndex % heroImages.length] : null

  // Mix the strongest chapter shots in with existing home/rush photos.
  const previewGallery = [rockPainting, charterCeremony, mixerGroup, ...(galleryImages || []).slice(0, 3)]
  const stripRef = useBrotherhoodAutoScroll(!reducedMotion && portraitBrothers.length > 0)
  const stripItems = reducedMotion
    ? portraitBrothers
    : [...portraitBrothers, ...portraitBrothers]

  return (
    <div className="w-full relative pb-0">
      {/* Hero — brand only */}
      <div className="relative w-full min-h-dvh">
        {/* Hero backdrop fades out at the bottom so it hands over to the silk background without an edge. */}
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]">
          <div className="absolute inset-0 w-full h-full bg-linear-to-b from-primary via-background to-background" />
          {heroImageUrl && !reducedMotion ? (
            <AnimatePresence>
              <MotionDiv
                key={imgIndex}
                className="absolute inset-0 w-full h-full"
                style={{
                  backgroundImage: `url(${heroImageUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  opacity: 0.5,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
              />
            </AnimatePresence>
          ) : heroImageUrl ? (
            <div
              className="absolute inset-0 w-full h-full opacity-50"
              style={{
                backgroundImage: `url(${heroImageUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          ) : null}
          {/* Line-drawn clouds drifting in the dark band above the photo's subjects. */}
          <HeroClouds />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-background/90 via-background/45 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background to-transparent" />
        </div>

        {/* Quiet fret corners framing the hero like a document (top-left under the nav, bottom-right). */}
        <MotionDiv
          className="pointer-events-none absolute inset-0 z-10 hidden sm:block text-text-primary/35"
          aria-hidden
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
        >
          <FretCornerMark at="tl" className="top-[5.75rem] left-4" />
          <FretCornerMark at="br" className="bottom-10 right-4" />
        </MotionDiv>

        <PageContainer paddedTop={false} className="relative z-10 min-h-dvh flex flex-col justify-start pt-24 sm:pt-28 lg:pt-32 pb-28" maxWidthClassName="max-w-7xl">
          <div className="max-w-5xl">
            <MotionH1
              className="font-cinzel text-text-primary tracking-[0.04em] leading-[0.95] text-[clamp(2.75rem,8vw,7.5rem)] drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]"
              initial={reducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block">Lambda Phi</span>
              <span className="block mt-1 sm:mt-2 text-accent">Epsilon</span>
            </MotionH1>

            <MotionDiv
              className="mt-8 sm:mt-10"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <FlagBar animate={!reducedMotion} />
            </MotionDiv>

            <MotionDiv
              className="drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
            >
              <p className="mt-6 sm:mt-8 text-text-primary text-lg sm:text-2xl lg:text-3xl font-cinzel tracking-wide">
                University of Tennessee, Knoxville
              </p>
              <p className="mt-4 sm:mt-5 text-text-primary text-base sm:text-lg max-w-md leading-relaxed">
                Beta Kappa Chapter — leadership, culture, and lifelong brotherhood.
              </p>
              <Link
                to="/brothers"
                className="mt-8 inline-block font-cinzel text-accent text-lg underline underline-offset-8 decoration-accent/70 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                Meet the Brothers
              </Link>
            </MotionDiv>
          </div>
        </PageContainer>

        <button
          type="button"
          aria-label="Scroll down"
          className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 text-text-primary/80 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded-full p-2"
          onClick={() => {
            document.getElementById("home-below-fold")?.scrollIntoView({ behavior: "smooth" })
          }}
        >
          <MotionDiv
            animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
            transition={reducedMotion ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-8 w-8 sm:h-10 sm:w-10 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]" strokeWidth={1.5} />
          </MotionDiv>
        </button>
      </div>

      {/* Chapter facts — flag bar, not SaaS stats */}
      <div id="home-below-fold" className="mist-wash">
        <PageContainer paddedTop={false} className="py-10" maxWidthClassName="max-w-7xl">
          <Reveal>
            <FlagBar className="mb-6" widthClassName="w-16 sm:w-24" />
            <p className="text-text-secondary text-sm sm:text-base tracking-wide flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-text-primary font-medium">
                {loading ? "—" : stats.brothers} brothers
              </span>
              <span className="text-accent/50" aria-hidden>·</span>
              <span className="text-text-primary font-medium">
                {loading ? "—" : stats.classes} crossing classes
              </span>
              <span className="text-accent/50" aria-hidden>·</span>
              <span className="text-text-primary font-medium">{stats.years}+ years at UTK</span>
            </p>
          </Reveal>
        </PageContainer>
      </div>

      <FretDivider className="mt-2" seed={0} />

      {/* Motto lockup */}
      <PageContainer className="py-10 sm:py-12" maxWidthClassName="max-w-7xl" paddedTop={false}>
        <Reveal className="flex flex-col items-start gap-5 max-w-3xl">
          <div className="flex items-center gap-4">
            <DragonSeal size={48} className="seal-stamp" />
            <FlagBar widthClassName="w-12 sm:w-16" />
          </div>
          <p className="font-cinzel text-2xl sm:text-4xl lg:text-5xl text-text-primary tracking-[0.06em] leading-tight">
            Leadership Among Men
          </p>
          <p className="text-text-secondary text-base sm:text-lg max-w-xl">
            ΗΓΕΜΟΝΕΣ ΕΝ ΑΝΘΡΩΠΟΙΣ ΕΙΝΑΙ
          </p>
        </Reveal>
      </PageContainer>

      <FretDivider seed={1} />

      {/* Brotherhood strip */}
      <PageContainer className="pb-16" maxWidthClassName="max-w-7xl" paddedTop={false}>
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <Title as="h2" variant="section" text="Our Brotherhood" />
            </div>
            <Link
              to="/brothers"
              className="text-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 shrink-0"
            >
              View all brothers →
            </Link>
          </div>
          <div ref={stripRef} className="mt-6 -mx-3 flex gap-6 sm:gap-8 overflow-x-auto p-3 sm:py-4">
            {portraitBrothers.length === 0 && (
              <p className="text-text-secondary">{loading ? "Loading brothers…" : "Portraits coming soon."}</p>
            )}
            {stripItems.map((b, i) => (
              <Link
                key={`${b.lineName}-${i}`}
                to={`/brothers#${encodeURIComponent(b.lineName)}`}
                className="group shrink-0 w-28 sm:w-36 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                <div className="relative aspect-3/4">
                  <div className="h-full w-full overflow-hidden bg-primary">
                    <img
                      src={images[b.lineName]}
                      alt={b.getFullName()}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <HoverFretFrame seed={b.lineName} />
                </div>
                <p className="mt-2 text-sm font-cinzel text-accent truncate">&quot;{b.lineName}&quot;</p>
              </Link>
            ))}
          </div>
        </Reveal>
      </PageContainer>

      <FretDivider seed={2} />

      {/* Featured brother + explore index */}
      <PageContainer className="pb-16" maxWidthClassName="max-w-7xl" paddedTop={false}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <Title as="h2" variant="section" text="Brother Spotlight" />
            {spotlight ? (
              <div className="mt-6">
                <Link
                  to={`/brothers#${encodeURIComponent(spotlight.lineName)}`}
                  className="flex gap-5 items-start group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  <div className="relative w-28 h-36 sm:w-36 sm:h-44 shrink-0">
                    <MotionDiv
                      key={spotlightCloudsOn ? `spotlight-fade-${spotlightCloudPass}` : "spotlight-idle"}
                      className="h-full w-full overflow-hidden bg-primary"
                      initial={{ opacity: 1 }}
                      animate={
                        spotlightCloudsOn
                          ? { opacity: [1, 0, 0, 1] }
                          : { opacity: 1 }
                      }
                      transition={
                        spotlightCloudsOn
                          ? {
                              duration: SPOTLIGHT_CLOUD_MS / 1000,
                              times: [0, 0.42, 0.55, 1],
                              ease: "easeInOut",
                            }
                          : { duration: 0 }
                      }
                    >
                      <img
                        src={images[spotlight.lineName]}
                        alt={spotlight.getFullName()}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </MotionDiv>
                    <HoverFretFrame seed={spotlight.lineName} />

                    {spotlightCloudsOn && (
                      <div
                        key={spotlightCloudPass}
                        className="absolute inset-0 z-10 pointer-events-none overflow-visible"
                        aria-hidden="true"
                      >
                        <MotionDiv
                          className="absolute top-[6%] left-0 w-full flex justify-start"
                          initial={{ x: "-90%", opacity: 0 }}
                          animate={{
                            x: ["-90%", "5%", "110%"],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: SPOTLIGHT_CLOUD_MS / 1000,
                            times: [0, 0.45, 1],
                            ease: "easeInOut",
                          }}
                        >
                          <img src={cloud03} alt="" className="w-36 sm:w-44 h-auto max-w-none" />
                        </MotionDiv>
                        <MotionDiv
                          className="absolute bottom-[2%] left-0 w-full flex justify-start"
                          initial={{ x: "-95%", opacity: 0 }}
                          animate={{
                            x: ["-95%", "12%", "115%"],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: SPOTLIGHT_CLOUD_MS / 1000,
                            times: [0, 0.45, 1],
                            ease: "easeInOut",
                            delay: 0.08,
                          }}
                        >
                          <img src={cloud07} alt="" className="w-40 sm:w-48 h-auto max-w-none" />
                        </MotionDiv>
                        <MotionDiv
                          className="absolute top-[2%] left-0 w-full flex justify-end"
                          initial={{ x: "90%", opacity: 0 }}
                          animate={{
                            x: ["90%", "-5%", "-110%"],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: SPOTLIGHT_CLOUD_MS / 1000,
                            times: [0, 0.45, 1],
                            ease: "easeInOut",
                          }}
                        >
                          <img src={cloud06} alt="" className="w-36 sm:w-44 h-auto max-w-none" />
                        </MotionDiv>
                        <MotionDiv
                          className="absolute bottom-[6%] left-0 w-full flex justify-end"
                          initial={{ x: "95%", opacity: 0 }}
                          animate={{
                            x: ["95%", "-12%", "-115%"],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: SPOTLIGHT_CLOUD_MS / 1000,
                            times: [0, 0.45, 1],
                            ease: "easeInOut",
                            delay: 0.08,
                          }}
                        >
                          <img src={cloud04} alt="" className="w-40 sm:w-48 h-auto max-w-none" />
                        </MotionDiv>
                      </div>
                    )}
                  </div>

                  <MotionDiv
                    key={spotlightCloudsOn ? `spotlight-text-${spotlightCloudPass}` : "spotlight-text-idle"}
                    initial={{ opacity: 1 }}
                    animate={
                      spotlightCloudsOn
                        ? { opacity: [1, 0, 0, 1] }
                        : { opacity: 1 }
                    }
                    transition={
                      spotlightCloudsOn
                        ? {
                            duration: SPOTLIGHT_CLOUD_MS / 1000,
                            times: [0, 0.42, 0.55, 1],
                            ease: "easeInOut",
                          }
                        : { duration: 0 }
                    }
                  >
                    {/* Register entry: number and conferred name lead, legal name follows */}
                    <p className="text-sm text-text-secondary tabular-nums">No. {spotlight.lineNumber}</p>
                    <p className="mt-0.5 text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.05] text-text-primary break-words">
                      {spotlight.lineName}
                    </p>
                    <p className="mt-2 text-text-secondary">
                      {spotlight.firstName} {spotlight.lastName}
                    </p>
                    <p className="mt-1 text-sm text-text-secondary">
                      {spotlight.major} · {spotlight.family} Family · {spotlight.getCrossingClass()}
                    </p>
                  </MotionDiv>
                </Link>
              </div>
            ) : (
              <SealLoading label="Loading spotlight…" className="mt-4" />
            )}
          </Reveal>

          <Reveal delay={0.05}>
            <Title as="h2" variant="section" text="Explore the Chapter" />
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXPLORE.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group relative border border-tertiary/20 bg-primary/40 px-4 py-5 transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  <p className="font-cinzel text-accent text-lg">{item.label}</p>
                  <p className="mt-1 text-sm text-text-secondary">{item.blurb}</p>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-text-primary transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </PageContainer>

      <FretDivider seed={3} />

      {/* Recent events — mini archival rail */}
      <PageContainer className="pb-16" maxWidthClassName="max-w-7xl" paddedTop={false}>
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <Title as="h2" variant="section" text="Recent Chapter History" />
            <Link
              to="/chapter-timeline"
              className="text-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              Full timeline →
            </Link>
          </div>
          {timelineStatus === "loading" && <p className="text-text-secondary">Loading events…</p>}
          {timelineStatus === "error" && <p className="text-text-secondary">Couldn’t load timeline events.</p>}
          {timelineStatus === "ok" && (
            <ol className="relative border-l border-secondary/60 ml-1.5 space-y-8">
              {recentEvents.map((event) => (
                <li key={`${event.date}-${event.title}`} className="relative pl-6">
                  <FretMarker className="absolute top-1.5 -left-[6px]" />
                  <p className="text-xs sm:text-sm text-text-secondary tracking-wide">{event.date}</p>
                  <h3 className="mt-1 text-lg sm:text-xl text-text-primary font-medium">{event.title}</h3>
                  <p className="mt-1 text-sm sm:text-base text-text-secondary">{event.description}</p>
                </li>
              ))}
            </ol>
          )}
        </Reveal>
      </PageContainer>

      {/* Gallery teaser */}
      {previewGallery.length > 0 && <FretDivider seed={4} />}
      {previewGallery.length > 0 && (
        <PageContainer className="pb-16 mist-wash" maxWidthClassName="max-w-7xl" paddedTop={false}>
          <Reveal>
            <div className="flex justify-between items-end mb-6">
              <Title as="h2" variant="section" text="Culture" />
              <Link to="/gallery" className="text-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60">
                Gallery →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {previewGallery.map((url) => (
                <SealFrame key={url} size="sm" className="aspect-4/3">
                  <div className="h-full w-full overflow-hidden bg-primary">
                    <img src={url} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </div>
                </SealFrame>
              ))}
            </div>
          </Reveal>
        </PageContainer>
      )}

      {/* Alumni highlights */}
      {alumniHighlights.length > 0 && <FretDivider seed={5} />}
      {alumniHighlights.length > 0 && (
        <PageContainer className="pb-16" maxWidthClassName="max-w-7xl" paddedTop={false}>
          <Reveal>
            <Title as="h2" variant="section" text="Alumni" />
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {alumniHighlights.map((b) => (
                <Link
                  key={b.lineName}
                  to={`/brothers#${encodeURIComponent(b.lineName)}`}
                  className="group flex gap-4 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  <SealFrame size="sm" className="w-16 h-20 shrink-0">
                    <img
                      src={images[b.lineName]}
                      alt={b.getFullName()}
                      className="w-full h-full object-cover bg-primary"
                      loading="lazy"
                    />
                  </SealFrame>
                  <div>
                    <p className="font-cinzel text-accent">&quot;{b.lineName}&quot;</p>
                    <p className="text-sm text-text-secondary">{b.firstName} {b.lastName}</p>
                    <p className="text-xs text-text-secondary mt-1">{b.getCrossingClass()}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </PageContainer>
      )}

      <PageContainer className="pb-20" maxWidthClassName="max-w-7xl" paddedTop={false}>
        <Reveal>
          <InstagramStrip thumbs={previewGallery} />
        </Reveal>
      </PageContainer>
    </div>
  )
}
