import { Link, NavLink, useLocation } from "react-router-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import FlagBar from "./FlagBar"
import DragonSeal from "./DragonSeal"
import { FretBracket } from "./FretFrame"
import { FretDiamond } from "./FretDivider"

/** Primary table of contents — book chapters */
const primaryItems = [
  { name: "Brotherhood", path: "/brothers" },
  { name: "History", path: "/chapter-timeline" },
  { name: "Gallery", path: "/gallery" },
  { name: "Lineage", path: "/family-tree" },
  { name: "Recruitment", path: "/rush" },
  { name: "Contact", path: "/contact" },
]

/** Also in this volume */
const chapterItems = [
  { name: "About", path: "/about" },
  { name: "Philanthropy", path: "/philanthropy" },
  { name: "Merch", path: "/merch" },
]

const easePage = [0.22, 1, 0.36, 1]

const linkBase =
  "relative inline-block rounded-sm px-1.5 py-1 tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
// Colour kept separate from linkBase: both in one class string, the white wins over text-accent.
const linkIdle = "text-text-primary/80 hover:text-text-primary"

// Current-page marker: two stepped-fret corners (top-left, bottom-right) bracketing the link,
// the same corner the brother cards use. One marker for the whole list, positioned from the active
// link's box *relative to the list* (the nav is position:fixed, so page-relative measuring broke).
// On each page change it moves straight to the new link and each corner grows out from its own corner.
const MARK_PAD_X = 14
const MARK_PAD_Y = 8

function NavFretMarker({ listRef, pathname, reduced }) {
  const [box, setBox] = useState(null)

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const measure = () => {
      const text = list.querySelector('a[aria-current="page"] > span')
      if (!text) {
        setBox(null)
        return
      }
      const l = list.getBoundingClientRect()
      const t = text.getBoundingClientRect()
      setBox({
        x: t.left - l.left - MARK_PAD_X,
        y: t.top - l.top - MARK_PAD_Y,
        width: t.width + MARK_PAD_X * 2,
        height: t.height + MARK_PAD_Y * 2,
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(list)
    document.fonts?.ready.then(measure)
    // Links rise 6px on first load; re-measure once that entrance has settled.
    const settle = setTimeout(measure, 900)
    return () => {
      ro.disconnect()
      clearTimeout(settle)
    }
  }, [listRef, pathname])

  if (!box) return null

  // Each corner scales up from its own corner point; keyed by pathname so it replays per page.
  const grow = (origin) => ({
    className: `absolute ${origin}`,
    initial: reduced ? false : { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.45, ease: easePage },
  })

  return (
    <span
      className="pointer-events-none absolute text-accent"
      style={{ left: box.x, top: box.y, width: box.width, height: box.height }}
      aria-hidden
    >
      <motion.span key={`${pathname}-tl`} {...grow("top-0 left-0 origin-top-left")} style={{ width: 22, height: 15 }}>
        <FretBracket className="block" />
      </motion.span>
      <motion.span key={`${pathname}-br`} {...grow("bottom-0 right-0 origin-bottom-right")} style={{ width: 22, height: 15 }}>
        <FretBracket className="block -scale-100" />
      </motion.span>
    </span>
  )
}

function NavInkLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${linkBase} ${isActive ? "text-accent" : linkIdle}`
      }
    >
      {({ isActive }) => (
        <span className="relative inline-block">
          {children}
          {!isActive && (
            <span
              className="pointer-events-none absolute left-0 right-0 -bottom-1 h-px origin-left scale-x-0 bg-text-primary/45 transition-transform duration-300 ease-out group-hover:scale-x-100"
              aria-hidden
            />
          )}
        </span>
      )}
    </NavLink>
  )
}

function VolumeLink({ to, children, onClick, delay = 0, reduced }) {
  return (
    <motion.li
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: easePage }}
    >
      <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
          `group relative block py-2.5 text-xl sm:text-2xl leading-relaxed tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded-sm ${
            isActive
              ? "text-accent"
              : "text-text-primary/90 hover:text-text-primary"
          }`
        }
      >
        {({ isActive }) => (
          <span className="relative inline-block">
            {children}
            <span
              className={`pointer-events-none absolute left-0 right-0 -bottom-0.5 h-px bg-accent origin-left transition-transform duration-300 ease-out ${
                isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              }`}
              aria-hidden
            />
          </span>
        )}
      </NavLink>
    </motion.li>
  )
}

function SectionLabel({ children, delay, reduced }) {
  return (
    <motion.p
      className="text-xs uppercase tracking-[0.2em] text-text-secondary mb-5"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.35 }}
    >
      {children}
    </motion.p>
  )
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef(null)
  const drawerPanelRef = useRef(null)
  const drawerId = useId()
  const location = useLocation()
  const navListRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    queueMicrotask(() => setDrawerOpen(false))
  }, [location.pathname])

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setDrawerOpen(false)
        menuButtonRef.current?.focus?.()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    if (!drawerOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const t = setTimeout(() => {
      drawerPanelRef.current?.querySelector("a[href]")?.focus?.()
    }, 0)
    return () => {
      document.body.style.overflow = prev
      clearTimeout(t)
    }
  }, [drawerOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const atHome = location.pathname === "/"
  const solidRibbon = scrolled || !atHome || drawerOpen
  const closeDrawer = () => setDrawerOpen(false)
  // Home links always land at the top: smooth when already on Home, instant when arriving from another page.
  const goHome = () => {
    closeDrawer()
    window.scrollTo({ top: 0, behavior: atHome && !reduced ? "smooth" : "auto" })
  }

  return (
    <>
      <nav
        className={`relative text-text-primary transition-[background-color] duration-300 ${
          solidRibbon ? "bg-background/95" : "bg-transparent"
        }`}
      >
        {/* Quiet ink wash — volume spine, not a blue wave */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            solidRibbon ? "opacity-100" : "opacity-35"
          }`}
          aria-hidden
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--background-color) 94%, transparent) 0%, color-mix(in srgb, var(--background-color) 50%, transparent) 72%, transparent 100%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-6 px-4 pt-5 pb-3.5 sm:px-8 sm:pt-6 sm:pb-4">
          <Link
            to="/"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded-sm"
            onClick={goHome}
          >
            <motion.span
              className="inline-block text-3xl sm:text-4xl lg:text-[2.75rem] font-cinzel leading-none text-text-primary tracking-wide"
              aria-label="Lambda Phi Epsilon"
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easePage }}
            >
              ΛΦΕ
            </motion.span>
          </Link>

          <div className="flex items-center gap-6 xl:gap-8 min-w-0">
            <div ref={navListRef} className="relative hidden lg:block">
            <NavFretMarker listRef={navListRef} pathname={location.pathname} reduced={reduced} />
            <motion.ul
              className="flex items-center gap-6 xl:gap-8 text-[0.8125rem] xl:text-sm flex-wrap justify-end"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: reduced ? 0 : 0.05,
                    delayChildren: reduced ? 0 : 0.12,
                  },
                },
              }}
            >
              {primaryItems.map((item) => (
                <motion.li
                  key={item.path}
                  className="group"
                  variants={{
                    hidden: reduced ? { opacity: 1 } : { opacity: 0, y: 6 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.4, ease: easePage },
                    },
                  }}
                >
                  <NavInkLink to={item.path}>
                    {item.name}
                  </NavInkLink>
                </motion.li>
              ))}
            </motion.ul>
            </div>

            {/* Chapter — opens a volume, not a hamburger */}
            <motion.button
              type="button"
              ref={menuButtonRef}
              className={`group relative ${linkBase} text-[0.8125rem] sm:text-sm shrink-0 ${
                drawerOpen ? "text-accent" : linkIdle
              }`}
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
              aria-controls={drawerId}
              aria-label={drawerOpen ? "Close chapter" : "Open chapter"}
              onClick={() => setDrawerOpen((v) => !v)}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: reduced ? 0 : 0.4 }}
            >
              <span>Chapter</span>
              <motion.span
                className="pointer-events-none absolute left-1.5 right-1.5 -bottom-1 h-px bg-accent origin-left"
                aria-hidden
                initial={false}
                animate={{ scaleX: drawerOpen ? 1 : 0 }}
                transition={{ duration: 0.3, ease: easePage }}
              />
              {!drawerOpen && (
                <span
                  className="pointer-events-none absolute left-1.5 right-1.5 -bottom-1 h-px origin-left scale-x-0 bg-text-primary/45 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden
                />
              )}
            </motion.button>
          </div>
        </div>

        {/* Flag spine — broken at the centre for a fret seal, like a ribbon through a document seal */}
        <div className="relative z-10 px-4 sm:px-8">
          {/* Two halves that grow inward from the edges to the seal */}
          <div className="relative h-px" aria-hidden>
            {[
              { side: "left-0 right-[calc(50%+16px)] origin-left", id: "l" },
              { side: "right-0 left-[calc(50%+16px)] origin-right", id: "r" },
            ].map(({ side, id }) => (
              <motion.div
                key={`${location.pathname}-${id}`}
                className={`absolute top-0 h-px bg-text-primary ${side}`}
                initial={reduced ? false : { scaleX: 0, opacity: 0.2 }}
                animate={{
                  scaleX: 1,
                  opacity: solidRibbon ? 0.5 : 0.22,
                }}
                transition={{ duration: reduced ? 0 : 0.55, ease: easePage }}
              />
            ))}
          </div>
          <motion.svg
            viewBox="0 0 32 32"
            className="pointer-events-none absolute top-0 left-1/2 size-6 -translate-x-1/2 -translate-y-1/2 overflow-visible text-text-primary"
            aria-hidden
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: solidRibbon ? 0.6 : 0.3 }}
            transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.35 }}
          >
            <FretDiamond />
          </motion.svg>
        </div>
      </nav>

      {/* Chapter Sidebar — volume page, not a card menu */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="chapter-drawer"
            id={drawerId}
            role="dialog"
            aria-modal="true"
            aria-label="Chapter contents"
            className="fixed inset-0 z-40 flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.28 }}
          >
            <motion.button
              type="button"
              className="absolute inset-0 bg-background/70"
              aria-label="Close chapter"
              onClick={closeDrawer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.aside
              ref={drawerPanelRef}
              className="relative h-full w-full max-w-md bg-background border-l border-tertiary/20 flex flex-col overflow-hidden"
              initial={reduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduced ? undefined : { x: "100%" }}
              transition={
                reduced ? { duration: 0 } : { duration: 0.42, ease: easePage }
              }
            >
              {!reduced && (
                <motion.div
                  className="pointer-events-none absolute inset-0 mist-wash"
                  aria-hidden
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 0.45, x: 0 }}
                  transition={{ duration: 0.75, ease: easePage }}
                />
              )}

              <header className="relative px-6 sm:px-10 pt-24 sm:pt-28 pb-8">
                <div className="flex items-center gap-3 mb-5">
                  <motion.div
                    initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: reduced ? 0 : 0.1,
                      ease: easePage,
                    }}
                  >
                    <DragonSeal size={40} className="seal-stamp" />
                  </motion.div>
                  <motion.p
                    className="font-cinzel text-text-primary text-2xl tracking-wide"
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: reduced ? 0 : 0.16,
                      ease: easePage,
                    }}
                  >
                    Chapter
                  </motion.p>
                </div>
                <motion.div
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: reduced ? 0 : 0.26, duration: 0.2 }}
                >
                  <FlagBar widthClassName="w-20" animate={!reduced} />
                </motion.div>
              </header>

              <div className="relative flex-1 overflow-y-auto px-6 sm:px-10 pb-14">
                {/* Anatomy: Contents always */}
                <nav aria-label="Contents" className="mb-12">
                  <SectionLabel delay={reduced ? 0 : 0.22} reduced={reduced}>
                    Contents
                  </SectionLabel>
                  <ul className="space-y-1">
                    <VolumeLink
                      to="/"
                      reduced={reduced}
                      delay={reduced ? 0 : 0.26}
                      onClick={goHome}
                    >
                      Home
                    </VolumeLink>
                    {primaryItems.map((item, i) => (
                      <VolumeLink
                        key={item.path}
                        to={item.path}
                        reduced={reduced}
                        delay={reduced ? 0 : 0.3 + i * 0.04}
                        onClick={closeDrawer}
                      >
                        {item.name}
                      </VolumeLink>
                    ))}
                  </ul>
                </nav>

                <nav aria-label="Also in this volume" className="mb-12">
                  <SectionLabel delay={reduced ? 0 : 0.48} reduced={reduced}>
                    Also in this volume
                  </SectionLabel>
                  <ul className="space-y-1">
                    {chapterItems.map((item, i) => (
                      <VolumeLink
                        key={item.path}
                        to={item.path}
                        reduced={reduced}
                        delay={reduced ? 0 : 0.52 + i * 0.045}
                        onClick={closeDrawer}
                      >
                        {item.name}
                      </VolumeLink>
                    ))}
                  </ul>
                </nav>

                <motion.p
                  className="font-cinzel text-sm text-text-secondary tracking-wide"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: reduced ? 0 : 0.68 }}
                >
                  Leadership Among Men
                </motion.p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
