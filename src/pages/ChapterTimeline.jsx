import Title from "../components/Title"
import { useEffect, useState, useContext, useMemo } from "react"
import { motion, useReducedMotion } from "framer-motion"
import Papa from "papaparse";
import { Link } from "react-router-dom"
import PageContainer from "../components/PageContainer"
import FlagBar from "../components/FlagBar"
import SealFrame from "../components/SealFrame"
import { BrothersContext } from "../providers/BrothersContext"

const MotionDiv = motion.div;

/** Map crossing-class titles → Brothers filter query */
function classLinkFromTitle(title) {
  const map = {
    "Charter Command Class": "Charter",
    "Alpha Avatar Class": "Alpha",
    "Beta Bankai Class": "Beta",
    "Gamma Ga Kill Class": "Gamma",
    "Delta Doraemon Class": "Delta",
    "Epsilon Evangelion Class": "Epsilon",
    "Zeta Z-Fighter Class": "Zeta",
    "Eta Edgerunner Class": "Eta",
    "Theta Titan Class": "Theta",
    "Iota Itachi Class": "Iota",
  };
  return map[title] || null;
}

function yearFromDate(date) {
  const m = String(date || "").match(/(19|20)\d{2}/);
  return m ? m[0] : null;
}

export default function ChapterTimeline() {
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [status, setStatus] = useState("loading");
  const [expanded, setExpanded] = useState(null);
  const { galleryImages } = useContext(BrothersContext);
  const reduced = useReducedMotion();

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/datasets/timeline");
        if (!res.ok) throw new Error("timeline");
        const payload = await res.json();
        const results = Papa.parse(payload.csvText, { header: true, skipEmptyLines: true });

        const events = results.data.map((item) => ({
          date: item.date,
          title: item.title,
          description: item.description,
          imageIndex:
            item.imageIndex !== undefined && item.imageIndex !== ""
              ? Number(item.imageIndex)
              : null,
        }));

        if (!cancelled) {
          setTimelineEvents(events);
          setStatus("ok");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  const grouped = useMemo(() => {
    const blocks = [];
    let currentYear = null;
    for (const item of timelineEvents) {
      const year = yearFromDate(item.date) || "—";
      if (year !== currentYear) {
        currentYear = year;
        blocks.push({ type: "year", year });
      }
      blocks.push({ type: "event", item });
    }
    return blocks;
  }, [timelineEvents]);

  // Stable event indexes for expand state (skip year markers)
  const eventIndexes = useMemo(() => {
    const map = new Map();
    let i = 0;
    for (const block of grouped) {
      if (block.type === "event") {
        map.set(`${block.item.date}-${block.item.title}`, i++);
      }
    }
    return map;
  }, [grouped]);

  return (
    <PageContainer className="pb-16" maxWidthClassName="max-w-4xl">
      <Title as="h1" variant="page" text="Chapter Timeline" />
      <FlagBar className="mt-6" />
      <p className="mt-4 text-text-secondary max-w-2xl text-base sm:text-lg">
        An archival scroll of Lambda Phi Epsilon — from national founding to Beta Kappa at UTK.
      </p>

      {status === "loading" && <p className="mt-8 text-text-secondary">Loading timeline…</p>}
      {status === "error" && <p className="mt-8 text-text-secondary">Couldn’t load the timeline. Try refreshing.</p>}

      {status === "ok" && (
        <div className="timeline-container mt-10 relative">
          {/* Starts at the first year marker's center: py-3 (12px) + half the year text's line height (leading-5 / sm:leading-6). */}
          <div className="absolute left-[7px] top-[22px] sm:top-6 bottom-2 w-px bg-secondary/50" aria-hidden />
          <div className="space-y-2 pb-6">
            {grouped.map((block, bi) => {
              if (block.type === "year") {
                return (
                  <div
                    key={`year-${block.year}-${bi}`}
                    className={`relative mist-wash -mx-2 pl-12 pr-2 py-3 ${bi === 0 ? "mt-0" : "mt-6"}`}
                  >
                    <span className="absolute left-[calc(0.5rem+7.5px)] top-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-text-primary bg-background" aria-hidden />
                    <p className="font-cinzel text-accent text-sm leading-5 sm:text-base sm:leading-6 tracking-[0.2em] uppercase">
                      {block.year}
                    </p>
                  </div>
                );
              }

              const item = block.item;
              const index = eventIndexes.get(`${item.date}-${item.title}`) ?? 0;
              const classKey = classLinkFromTitle(item.title);
              const media =
                item.imageIndex != null &&
                Number.isFinite(item.imageIndex) &&
                galleryImages?.[item.imageIndex]
                  ? galleryImages[item.imageIndex]
                  : null;
              const isOpen = expanded === index;

              return (
                <div key={`${item.date}-${item.title}`} className="timeline-event relative pl-10 py-3">
                  <MotionDiv
                    initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                    whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.35 }}
                    className="w-2.5 h-2.5 rounded-full bg-accent absolute top-5 left-[2.5px]"
                  />
                  <MotionDiv
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.4 }}
                  >
                    <button
                      type="button"
                      className="text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded-sm"
                      onClick={() => setExpanded(isOpen ? null : index)}
                      aria-expanded={isOpen}
                    >
                      <p className="text-xs sm:text-sm text-text-secondary tracking-wide">{item.date}</p>
                      <h3 className="mt-1 text-base sm:text-lg font-medium text-text-primary leading-snug">
                        {item.title}
                      </h3>
                    </button>
                    <p className="mt-1 text-sm text-text-secondary leading-relaxed">{item.description}</p>

                    {isOpen && (
                      <div className="mt-3 space-y-3">
                        {media && (
                          <SealFrame size="sm" className="max-w-xs aspect-video">
                            <img src={media} alt="" className="h-full w-full object-cover bg-primary" loading="lazy" />
                          </SealFrame>
                        )}
                        {classKey && (
                          <Link
                            to={`/brothers?class=${encodeURIComponent(classKey)}`}
                            className="inline-block text-sm text-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                          >
                            Meet the {classKey} class →
                          </Link>
                        )}
                      </div>
                    )}
                    {!isOpen && (media || classKey) && (
                      <button
                        type="button"
                        className="mt-1 text-xs text-accent underline underline-offset-4"
                        onClick={() => setExpanded(index)}
                      >
                        More
                      </button>
                    )}
                  </MotionDiv>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </PageContainer>
  );
}
