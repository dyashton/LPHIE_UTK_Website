/**
 * Ornamental frame for brother cards (Brothers page, Home strip and spotlight).
 * Each corner is one of five ornaments (stepped fret, triple arcs, cloud curls, lotus bloom, lotus bud), picked from `seed`
 * so a card always gets the same mix. Broken outer rules, white line.
 *
 * Geometry is drawn in a 48-unit corner box where the frame line sits at 5 and the card corner at 10,
 * so the same art scales cleanly to the 30px mobile box (frame 3px out, card 6px in).
 * Place inside a positioned box the size of the card.
 */

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, vectorEffect: "non-scaling-stroke", strokeLinecap: "square" };

/** Top-left orientation; other corners are mirrors. */
function FretCorner() {
  return (
    <>
      <path d="M0.75 0.75h8.5v8.5h-8.5z" {...STROKE} />
      <path d="M5 26H14V14H26V5" {...STROKE} />
    </>
  );
}

function CloudCorner() {
  const round = { ...STROKE, strokeLinecap: "round" };
  return (
    <>
      <path d="M5 30C14 30 19 27 19 21C19 16 14 15 12.5 18C11.4 20.2 13.5 22 15 20.5" {...round} />
      <path d="M30 5C30 14 27 19 21 19C16 19 15 14 18 12.5C20.2 11.4 22 13.5 20.5 15" {...round} />
    </>
  );
}

/** Open lotus: centre petal, two inner and two outer petals. Drawn upright from its base, turned to open along the diagonal. */
function LotusBloomCorner() {
  const round = { ...STROKE, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <g transform="translate(11 11) rotate(135)">
      <path d="M0 0C-3.5 -4 -3.2 -10 0 -14C3.2 -10 3.5 -4 0 0Z" {...round} />
      <path d="M-0.8 -0.8C-5 -2.5 -7.5 -6.5 -7.5 -11.5C-4 -10 -2 -6.5 -1 -2.5" {...round} />
      <path d="M0.8 -0.8C5 -2.5 7.5 -6.5 7.5 -11.5C4 -10 2 -6.5 1 -2.5" {...round} />
      <path d="M-1.5 0.3C-6 0.5 -9.5 -2 -11 -6.5C-7.5 -6.5 -4.5 -4.5 -2 -1.5" {...round} />
      <path d="M1.5 0.3C6 0.5 9.5 -2 11 -6.5C7.5 -6.5 4.5 -4.5 2 -1.5" {...round} />
    </g>
  );
}

/** Closed lotus bud with its midline, held by two sepals. Drawn upright from its base, turned to open along the diagonal. */
function LotusBudCorner() {
  const round = { ...STROKE, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <g transform="translate(10 10) rotate(135)">
      <path d="M0 0C-6 -3 -6.5 -11 0 -16C6.5 -11 6 -3 0 0Z" {...round} />
      <path d="M0 -3V-13" {...round} />
      <path d="M-1.2 0.4C-6 0 -9 -3.5 -9.5 -8C-6 -7 -3.5 -4.5 -2.2 -1.6" {...round} />
      <path d="M1.2 0.4C6 0 9 -3.5 9.5 -8C6 -7 3.5 -4.5 2.2 -1.6" {...round} />
    </g>
  );
}

const ORNAMENTS = [FretCorner, ArcCorner, CloudCorner, LotusBloomCorner, LotusBudCorner];

/** FNV-1a: a stable small hash so the same seed always picks the same corners. */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function ArcCorner() {
  return (
    <>
      <path d="M5 17A12 12 0 0 0 17 5" {...STROKE} />
      <path d="M5 22A17 17 0 0 0 22 5" {...STROKE} />
      <path d="M5 27A22 22 0 0 0 27 5" {...STROKE} />
    </>
  );
}

const CORNER_POS = {
  tl: "top-0 left-0",
  tr: "top-0 right-0 -scale-x-100",
  bl: "bottom-0 left-0 -scale-y-100",
  br: "bottom-0 right-0 -scale-100",
};

function Corner({ at, children }) {
  return (
    <svg viewBox="0 0 48 48" className={`absolute size-[30px] sm:size-[48px] overflow-visible ${CORNER_POS[at]}`} aria-hidden="true">
      {children}
    </svg>
  );
}

/**
 * Small connected fret bracket for the nav's current-page marker — the hero corner's construction
 * (frame line through the corner, square on it, step landing on the frame line) drawn in whole px
 * at 1px so it stays crisp at nav size. Top-left orientation; flip with `-scale-100`.
 */
export function FretBracket({ className = "" }) {
  const line = { fill: "none", stroke: "currentColor", strokeWidth: 1, strokeLinecap: "square" };
  return (
    <svg width="22" height="15" viewBox="0 0 22 15" className={`overflow-visible ${className}`} aria-hidden="true">
      <path d="M21.5 2.5H2.5V14.5" {...line} />
      <path d="M0.5 0.5h4v4h-4z" {...line} />
      <path d="M2.5 10.5H6.5V6.5H10.5V2.5" {...line} />
    </svg>
  );
}

/**
 * A large, quiet fret corner whose frame line runs on along both edges and fades out —
 * the card frame's corner blown up to frame a whole section (Home hero).
 * `at` is "tl" or "br". Place inside a positioned box.
 */
export function FretCornerMark({ at = "tl", className = "" }) {
  // One SVG in px units so every piece meets exactly. Card-frame geometry at 1.5x:
  // frame line at 7.5, fret square 1→13.75, step from (7.5,39) to (39,7.5), outer rule at 0.75 from 21.
  const W = 340;
  const H = 230;
  const flip = at === "br" ? "-scale-100" : "";
  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      className={`pointer-events-none absolute overflow-visible [mask-image:radial-gradient(ellipse_at_0_0,#000_22%,transparent_78%)] ${flip} ${className}`}
      aria-hidden="true"
    >
      {/* frame line: one continuous L through the corner */}
      <path d={`M${W} 7.5H7.5V${H}`} {...STROKE} />
      {/* fret square sitting on the frame corner */}
      <path d="M1 1h12.75v12.75H1z" {...STROKE} />
      {/* stepped fret, both ends landing on the frame line */}
      <path d="M7.5 39H21V21H39V7.5" {...STROKE} />
      {/* broken outer rules, offset outside the frame like the card's */}
      <path d={`M21 0.75H${W * 0.6}`} {...STROKE} />
      <path d={`M0.75 21V${H * 0.45}`} {...STROKE} />
    </svg>
  );
}

/** White frame plus the blue copy that spreads from the fret corners on hover of the nearest .group (or while lit). */
export function HoverFretFrame({ lit = false, seed = "" }) {
  return (
    <>
      <FretFrame seed={seed} />
      <FretFrame seed={seed} tone="text-accent" className={`fret-spread ${lit ? "is-lit" : ""}`} />
    </>
  );
}

export default function FretFrame({ className = "", tone = "text-text-primary/75", seed = "" }) {
  const pick = (at) => {
    const Ornament = ORNAMENTS[hash(`${seed}:${at}`) % ORNAMENTS.length];
    return <Corner at={at}><Ornament /></Corner>;
  };
  return (
    <div className={`pointer-events-none absolute -inset-1.5 sm:-inset-2.5 ${tone} ${className}`} aria-hidden="true">
      {/* frame line, ~5px outside the card */}
      <div className="absolute inset-[3px] sm:inset-[5px] border border-current" />
      {/* broken outer rules */}
      <div className="absolute top-0 left-[9px] sm:left-[14px] w-[48%] border-t border-current" />
      <div className="absolute bottom-0 right-[9px] sm:right-[14px] w-[48%] border-t border-current" />
      {pick("tl")}
      {pick("tr")}
      {pick("bl")}
      {pick("br")}
    </div>
  );
}
