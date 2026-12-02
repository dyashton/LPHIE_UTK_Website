import PageContainer from "./PageContainer"

/**
 * Section divider in the brother-card frame style: a main rule, a broken offset rule above-left and
 * below-right (like the frame's broken outer rules), the frame's small fret squares as end caps,
 * and a centre ornament. `seed` picks the ornament so consecutive dividers vary, as card corners do.
 */

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, vectorEffect: "non-scaling-stroke" };

export function FretDiamond() {
  return (
    <>
      <path d="M16 5L27 16L16 27L5 16Z" {...STROKE} strokeLinejoin="miter" />
      <path d="M16 11L21 16L16 21L11 16Z" {...STROKE} strokeLinejoin="miter" />
    </>
  );
}

const BLOOM = [
  "M0 0C-3.5 -4 -3.2 -10 0 -14C3.2 -10 3.5 -4 0 0Z",
  "M-0.8 -0.8C-5 -2.5 -7.5 -6.5 -7.5 -11.5C-4 -10 -2 -6.5 -1 -2.5",
  "M0.8 -0.8C5 -2.5 7.5 -6.5 7.5 -11.5C4 -10 2 -6.5 1 -2.5",
  "M-1.5 0.3C-6 0.5 -9.5 -2 -11 -6.5C-7.5 -6.5 -4.5 -4.5 -2 -1.5",
  "M1.5 0.3C6 0.5 9.5 -2 11 -6.5C7.5 -6.5 4.5 -4.5 2 -1.5",
];

/** Lotus opening up, mirrored opening down, both from the rule. */
function LotusPair() {
  const round = { ...STROKE, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <>
      <g transform="translate(16 15)">{BLOOM.map((d) => <path key={d} d={d} {...round} />)}</g>
      <g transform="translate(16 17) scale(1 -1)">{BLOOM.map((d) => <path key={d} d={d} {...round} />)}</g>
    </>
  );
}

/** The card frame's twin cloud curls, turned to rise from the rule. */
function CloudRise() {
  const round = { ...STROKE, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <g transform="translate(0 32) scale(1 -1) translate(16 22) rotate(-135) translate(-17 -17)">
      <path d="M5 30C14 30 19 27 19 21C19 16 14 15 12.5 18C11.4 20.2 13.5 22 15 20.5" {...round} />
      <path d="M30 5C30 14 27 19 21 19C16 19 15 14 18 12.5C20.2 11.4 22 13.5 20.5 15" {...round} />
    </g>
  );
}

const ORNAMENTS = [FretDiamond, LotusPair, CloudRise];

export default function FretDivider({ className = "-mt-6 mb-10", seed = 0 }) {
  const Ornament = ORNAMENTS[Math.abs(seed) % ORNAMENTS.length];
  return (
    <PageContainer paddedTop={false} maxWidthClassName="max-w-7xl" className={className}>
      <div className="relative h-8 text-text-primary/60" aria-hidden="true">
        {/* main rule, broken around the centre ornament */}
        <div className="absolute top-1/2 left-[12px] right-[calc(50%+20px)] border-t border-current" />
        <div className="absolute top-1/2 right-[12px] left-[calc(50%+20px)] border-t border-current" />
        {/* broken offset rules: above on the left, below on the right */}
        <div className="absolute top-[calc(50%-5px)] left-[28px] w-[calc(50%-52px)] border-t border-current" />
        <div className="absolute top-[calc(50%+5px)] right-[28px] w-[calc(50%-52px)] border-t border-current" />
        {/* fret-square end caps */}
        <div className="absolute top-1/2 left-0 size-3 -translate-y-1/2 border border-current" />
        <div className="absolute top-1/2 right-0 size-3 -translate-y-1/2 border border-current" />
        <svg viewBox="0 0 32 32" className="absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 overflow-visible">
          <Ornament />
        </svg>
      </div>
    </PageContainer>
  );
}
