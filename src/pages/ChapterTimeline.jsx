import Title from "../components/Title"
import { useEffect, useState, useContext, useMemo } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Link } from "react-router-dom"
import PageContainer from "../components/PageContainer"
import FlagBar from "../components/FlagBar"
import SealFrame from "../components/SealFrame"
import SealLoading from "../components/SealLoading"
import FretMarker from "../components/FretMarker"
import { BrothersContext } from "../providers/BrothersContext"
import { eraKeyFromTitle, parseTimelineCsv } from "../utils/eras"

const MotionDiv = motion.div;

/** Group events into eras: each crossing class opens one; events before the first class are Origins. */
function groupByEra(events) {
  const eras = [];
  for (const item of events) {
    const key = eraKeyFromTitle(item.title);
    if (key) {
      eras.push({ id: key, label: item.title, eraKey: key, item, events: [] });
    } else {
      if (!eras.length) eras.push({ id: "origins", label: "Origins", eraKey: null, item: null, events: [] });
      eras[eras.length - 1].events.push(item);
    }
  }
  return eras;
}

function EventMedia({ item, galleryImages }) {
  const media =
    item.imageIndex != null && Number.isFinite(item.imageIndex) ? galleryImages?.[item.imageIndex] : null;
  if (!media) return null;
  return (
    <SealFrame size="sm" className="mt-3 max-w-xs aspect-video">
      <img src={media} alt="" className="h-full w-full object-cover bg-primary" loading="lazy" />
    </SealFrame>
  );
}

function hasMedia(item, galleryImages) {
  return item.imageIndex != null && Number.isFinite(item.imageIndex) && Boolean(galleryImages?.[item.imageIndex]);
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
        if (!cancelled) {
          setTimelineEvents(parseTimelineCsv(payload.csvText));
          setStatus("ok");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  const eras = useMemo(() => groupByEra(timelineEvents), [timelineEvents]);

  const toggle = (id) => setExpanded((cur) => (cur === id ? null : id));

  return (
    <PageContainer className="pb-16" maxWidthClassName="max-w-4xl">
      <Title as="h1" variant="page" text="Chapter Timeline" />
      <FlagBar className="mt-6" />

      {status === "loading" && <SealLoading label="Loading timeline…" className="mt-8" />}
      {status === "error" && <p className="mt-8 text-text-secondary">Couldn’t load the timeline. Try refreshing.</p>}

      {status === "ok" && (
        <div className="timeline-container mt-10 relative">
          {/* Starts at the first era marker's center: py-3 (12px) + half the era label's line height (leading-5 / sm:leading-6). */}
          <div className="absolute left-[7px] top-[22px] sm:top-6 bottom-2 w-px bg-secondary/50" aria-hidden />
          <div className="pb-6">
            {eras.map((era, ei) => {
              const head = era.item;
              const headOpen = expanded === `era:${era.id}`;
              return (
                <section key={era.id} className={ei === 0 ? "" : "mt-10"} aria-label={era.label}>
                  <div className="relative mist-wash mist-wash-left -mx-2 pl-12 pr-2 py-3">
                    {/* Marker centered on the label line, same offset as the rule's start */}
                    <FretMarker variant="era" className="absolute left-[calc(0.5rem+7.5px)] top-[22px] sm:top-6 -translate-x-1/2 -translate-y-1/2" />
                    <h2 className="text-accent text-sm leading-5 sm:text-base sm:leading-6 font-medium tracking-[0.16em] uppercase">
                      {era.label}
                    </h2>
                    {head && (
                      <>
                        <p className="mt-1 text-xs sm:text-sm text-text-secondary tracking-wide">{head.date}</p>
                        <p className="mt-1 text-sm text-text-secondary leading-relaxed">{head.description}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                          <Link
                            to={`/brothers#era-${era.eraKey}`}
                            className="text-sm text-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                          >
                            Brothers of the {era.eraKey} class →
                          </Link>
                          {hasMedia(head, galleryImages) && (
                            <button
                              type="button"
                              className="text-xs text-text-secondary underline underline-offset-4 hover:text-text-primary"
                              onClick={() => toggle(`era:${era.id}`)}
                              aria-expanded={headOpen}
                            >
                              {headOpen ? "Hide photo" : "Photo"}
                            </button>
                          )}
                        </div>
                        {headOpen && <EventMedia item={head} galleryImages={galleryImages} />}
                      </>
                    )}
                  </div>

                  {era.events.length > 0 && (
                    <div className="mt-2 space-y-2">
                      {era.events.map((item) => {
                        const id = `${item.date}-${item.title}`;
                        const isOpen = expanded === id;
                        const media = hasMedia(item, galleryImages);
                        return (
                          <div key={id} className="timeline-event relative pl-10 py-3">
                            <MotionDiv
                              initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                              whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
                              viewport={{ once: true, margin: "-20px" }}
                              transition={{ duration: 0.35 }}
                              className="absolute top-5 left-[2px] leading-none"
                            >
                              <FretMarker className="block" />
                            </MotionDiv>
                            <MotionDiv
                              initial={reduced ? false : { opacity: 0, y: 8 }}
                              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: "-20px" }}
                              transition={{ duration: 0.4 }}
                            >
                              <p className="text-xs sm:text-sm text-text-secondary tracking-wide">{item.date}</p>
                              <h3 className="mt-1 text-base sm:text-lg font-medium text-text-primary leading-snug">
                                {item.title}
                              </h3>
                              <p className="mt-1 text-sm text-text-secondary leading-relaxed">{item.description}</p>
                              {media && (
                                <button
                                  type="button"
                                  className="mt-1 text-xs text-accent underline underline-offset-4"
                                  onClick={() => toggle(id)}
                                  aria-expanded={isOpen}
                                >
                                  {isOpen ? "Hide photo" : "Photo"}
                                </button>
                              )}
                              {isOpen && <EventMedia item={item} galleryImages={galleryImages} />}
                            </MotionDiv>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      )}
    </PageContainer>
  );
}
