/** Curved connector path between two points, leaving/entering horizontally. */
export function flowCurve(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
}

const strokes = { lime: "var(--color-lime-400)", indigo: "var(--color-indigo-400)" } as const;

/**
 * Animated connector for use inside an <svg>: faint rail + dashed flow + a travelling dot.
 * `delay` (seconds) staggers the dot; reduced-motion users get the static rail only.
 */
export function FlowPath({
  d,
  delay = 0,
  tone = "lime",
}: {
  d: string;
  delay?: number;
  tone?: keyof typeof strokes;
}) {
  const stroke = strokes[tone];
  return (
    <g>
      <path d={d} fill="none" stroke="var(--color-ink-600)" strokeWidth="1" />
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="4 12"
        strokeLinecap="round"
        className="motion-safe:animate-[dash_1.4s_linear_infinite]"
      />
      <circle r="4" fill={stroke} className="motion-reduce:hidden">
        <animateMotion dur="3.2s" begin={`${delay}s`} repeatCount="indefinite" path={d} />
      </circle>
    </g>
  );
}
