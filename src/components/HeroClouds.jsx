/**
 * Xiangyun line clouds drifting across the top of the Home hero.
 * Art: src/assets/heritage/clouds/line (white line on transparent, isolated from a supplied sheet).
 *
 * Each cloud drifts away from its tail. Tail on the right → drifts left:
 * 01 02 03 09 10 17. Tail on the left → drifts right: 04 06 11 14 15 16 18.
 * Left-movers sit to the left of right-movers on the same band, so neighbours drift apart, never into each other.
 */
import cloud02 from "../assets/heritage/clouds/line/cloud-02.webp"
import cloud10 from "../assets/heritage/clouds/line/cloud-10.webp"
import cloud14 from "../assets/heritage/clouds/line/cloud-14.webp"
import cloud16 from "../assets/heritage/clouds/line/cloud-16.webp"
import cloud17 from "../assets/heritage/clouds/line/cloud-17.webp"

const CLOUDS = [
  // dir: which way it drifts. Negative delay = already mid-drift on load.
  { src: cloud02, dir: "left", pos: "top-[8%] right-[3%]", size: "w-[52vw] sm:w-[36vw] lg:w-[28vw]", tone: "opacity-[0.45]", drift: "52s", delay: "-8s" },
  { src: cloud14, dir: "right", pos: "top-[26%] right-[22%] hidden sm:block", size: "w-[20vw] lg:w-[15vw]", tone: "opacity-[0.3]", drift: "44s", delay: "-22s" },
  { src: cloud10, dir: "left", pos: "top-[30%] right-[4%] sm:top-[37%]", size: "w-[22vw] sm:w-[12vw] lg:w-[9vw]", tone: "opacity-[0.28]", drift: "38s", delay: "-15s" },
  { src: cloud16, dir: "right", pos: "top-[2%] right-[36%] hidden lg:block", size: "w-[13vw]", tone: "opacity-[0.22]", drift: "46s", delay: "-30s" },
  { src: cloud17, dir: "left", pos: "top-[1%] right-[54%] hidden lg:block", size: "w-[11vw]", tone: "opacity-[0.18]", drift: "36s", delay: "-4s" },
];

export default function HeroClouds() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {CLOUDS.map((c, i) => (
        <div
          key={i}
          className={`hero-cloud ${c.dir === "right" ? "hero-cloud-right" : ""} absolute ${c.pos} ${c.size}`}
          style={{ animationDuration: c.drift, animationDelay: c.delay }}
        >
          <img src={c.src} alt="" draggable={false} className={`w-full h-auto select-none ${c.tone}`} />
        </div>
      ))}
    </div>
  );
}
