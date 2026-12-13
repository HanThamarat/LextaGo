/** Curved connector path between two points, leaving/entering horizontally. */
export function flowCurve(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
}

const strokes = { lime: "var(--color-lime-ink)", indigo: "var(--color-indigo-ink)" } as const;

/**
 * Animated connector for use inside an <svg>: faint rail + dashed flow + two data packets
 * that travel along the curve (rotated to follow it). `delay` (seconds) staggers the packets;
 * reduced-motion users get the static rail only.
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
  const dur = 3.6;
  return (
    <g>
      <path d={d} fill="none" stroke="var(--color-ink-600)" strokeWidth="1" />
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeDasharray="3 13"
        strokeLinecap="round"
        className="motion-safe:animate-[dash_1.4s_linear_infinite]"
      />
      {[0, dur / 2].map((offset) => (
        <g key={offset} className="motion-reduce:hidden">
          <rect x="-7" y="-2" width="14" height="4" rx="2" fill={stroke} opacity="0">
            <animateMotion
              dur={`${dur}s`}
              begin={`${delay + offset}s`}
              repeatCount="indefinite"
              path={d}
              rotate="auto"
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="spline"
              keySplines="0.45 0 0.55 1"
            />
            <animate
              attributeName="opacity"
              values="0;0.95;0.95;0"
              keyTimes="0;0.12;0.85;1"
              dur={`${dur}s`}
              begin={`${delay + offset}s`}
              repeatCount="indefinite"
            />
          </rect>
        </g>
      ))}
    </g>
  );
}
