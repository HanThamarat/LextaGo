import type { TechVisualKind } from "@/data/home";
import { FlowPath, flowCurve } from "@/components/ui/FlowPath";
import { cn } from "@/lib/cn";

/**
 * Tiny looping mock per tech group: UI building itself, API log, app list, message flow, CI pipeline.
 * Decorative (aria-hidden), pure CSS/SVG so the section stays a server component. Everything loops on 6s.
 * Sample strings are technical placeholders, not UI copy.
 */
const LOOP = "6s";
const loopIn = (delay: number) => ({ animationDelay: `${delay}s` });
const anim = "motion-safe:animate-[loop-in_6s_var(--ease-out-expo)_infinite] motion-reduce:opacity-100";
const fill = "origin-left motion-safe:animate-[bar-fill_6s_var(--ease-out-expo)_infinite]";

export function TechVisual({ kind, className }: { kind: TechVisualKind; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative h-36 overflow-hidden rounded-lg border border-ink-700 bg-ink-950 [--loop:6s]",
        className,
      )}
    >
      {VISUALS[kind]}
    </div>
  );
}

const VISUALS: Record<TechVisualKind, React.ReactNode> = {
  // a landing page assembling itself: copy on the left, media on the right, then the button takes keyboard focus
  frontend: (
    <div className="absolute inset-3 flex flex-col overflow-hidden rounded-md border border-ink-700 bg-ink-900">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-ink-700 px-3 py-2">
        <span className="flex gap-1.5">
          <span className="size-1.5 rounded-full bg-ink-600" />
          <span className="size-1.5 rounded-full bg-ink-600" />
          <span className="size-1.5 rounded-full bg-ink-600" />
        </span>
        <span className="h-2 w-28 rounded-full bg-ink-700" />
        <span className="flex justify-end gap-1.5">
          <span className="h-1.5 w-5 rounded-full bg-ink-700" />
          <span className="h-1.5 w-5 rounded-full bg-ink-700" />
        </span>
      </div>
      <div className="grid flex-1 grid-cols-5 items-center gap-5 px-4">
        <div className="col-span-3 flex flex-col gap-2">
          <span className={cn("h-3 w-5/6 rounded-full bg-lime-400", fill)} />
          <span className={cn("h-1.5 w-full rounded-full bg-ink-600", fill)} style={loopIn(0.4)} />
          <span className={cn("h-1.5 w-3/4 rounded-full bg-ink-600", fill)} style={loopIn(0.7)} />
          <span
            className={cn(
              "mt-1 h-5 w-16 rounded-full bg-indigo-500 outline-2 outline-offset-2 outline-transparent",
              anim,
              "motion-safe:[animation-name:loop-in,focus-ring] motion-safe:[animation-duration:6s,6s]",
            )}
            style={loopIn(1.2)}
          />
        </div>
        <div
          className={cn(
            "relative col-span-2 h-full max-h-[64px] overflow-hidden rounded-md border border-ink-700 bg-ink-800",
            anim,
          )}
          style={loopIn(0.9)}
        >
          <span className="absolute -right-2 -bottom-3 size-12 rounded-full bg-indigo-500" />
          <span className="absolute bottom-2 left-2 size-5 rounded-md bg-lime-400" />
          <span className="absolute top-2 left-2 h-1.5 w-8 rounded-full bg-ink-600" />
        </div>
      </div>
    </div>
  ),

  // request log rolling in
  backend: (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 px-4 font-mono text-[11px] leading-4">
      {[
        ["GET", "/orders", "200", "12ms", "bg-mint-500"],
        ["POST", "/payments", "201", "48ms", "bg-mint-500"],
        ["GET", "/reports", "200", "31ms", "bg-mint-500"],
        ["PUT", "/stock/42", "204", "9ms", "bg-mint-500"],
      ].map(([verb, path, code, ms, dot], i) => (
        <p key={path} className={cn("flex items-center gap-2 text-ink-300", anim)} style={loopIn(i * 0.9)}>
          <span className={cn("size-1.5 rounded-full", dot)} />
          <span className="w-9 text-indigo-ink">{verb}</span>
          <span className="flex-1 truncate text-paper-50">{path}</span>
          <span className="text-ink-400">{code}</span>
          <span className="w-9 text-right text-ink-400">{ms}</span>
        </p>
      ))}
    </div>
  ),

  // phone: list items arrive, tab dots step through
  mobile: (
    <div className="absolute top-3 left-1/2 flex h-[148px] w-24 -translate-x-1/2 flex-col overflow-hidden rounded-xl border border-ink-600 bg-ink-900">
      <div className="mx-auto mt-1.5 h-1 w-8 rounded-full bg-ink-700" />
      <div className="flex flex-1 flex-col gap-1.5 p-2.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={cn("flex items-center gap-1.5 rounded-md bg-ink-800 p-1.5", anim)}
            style={loopIn(i * 0.5)}
          >
            <span className={cn("size-3 rounded-full", i === 0 ? "bg-lime-400" : "bg-ink-600")} />
            <span className="h-1.5 flex-1 rounded-full bg-ink-600" />
          </span>
        ))}
      </div>
      <div className="flex justify-center gap-2 border-t border-ink-700 py-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-2 rounded-full bg-ink-700 motion-safe:animate-[step-on_3.6s_ease-in-out_infinite]"
            style={{ animationDelay: `${i * 1.2}s` }}
          />
        ))}
      </div>
    </div>
  ),

  // publisher → broker → subscribers, packets flowing
  data: (
    <svg viewBox="0 0 400 128" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
      {[
        flowCurve(70, 64, 170, 64),
        flowCurve(230, 64, 330, 34),
        flowCurve(230, 64, 330, 94),
      ].map((d, i) => (
        <FlowPath key={d} d={d} delay={i * 0.7} tone={i === 0 ? "lime" : "indigo"} />
      ))}
      <Node x={20} y={46} label="IoT" tone="lime" />
      <rect x="170" y="40" width="60" height="48" rx="12" fill="var(--color-indigo-500)" />
      <text x="200" y="69" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="var(--font-mono)">
        MQ
      </text>
      <Node x={330} y={16} label="API" tone="indigo" />
      <Node x={330} y={76} label="DB" tone="indigo" />
    </svg>
  ),

  // CI/CD pipeline: stages complete in order, then it's live
  cloud: (
    <div className="absolute inset-0 flex flex-col justify-center gap-2.5 px-4 font-mono text-[11px]">
      {["build", "test", "deploy"].map((stage, i) => (
        <div key={stage} className="flex items-center gap-3 text-ink-300">
          <span className="w-12 uppercase">{stage}</span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-700">
            <span
              className={cn("block h-full w-full rounded-full", i === 2 ? "bg-lime-400" : "bg-indigo-400", fill)}
              style={{ animationDelay: `${i * 1.3}s` }}
            />
          </span>
          <span className="relative size-2 rounded-full bg-mint-500">
            <span
              className="absolute inset-0 rounded-full bg-mint-500 motion-safe:animate-[pulse-dot_2s_ease-out_infinite]"
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          </span>
        </div>
      ))}
    </div>
  ),
};

function Node({ x, y, label, tone }: { x: number; y: number; label: string; tone: "lime" | "indigo" }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="50"
        height="36"
        rx="10"
        fill="var(--color-ink-900)"
        stroke={tone === "lime" ? "var(--color-lime-ink)" : "var(--color-indigo-ink)"}
        strokeOpacity="0.6"
      />
      <text
        x={x + 25}
        y={y + 22}
        textAnchor="middle"
        fontSize="11"
        fill="var(--color-paper-50)"
        fontFamily="var(--font-mono)"
      >
        {label}
      </text>
    </g>
  );
}
