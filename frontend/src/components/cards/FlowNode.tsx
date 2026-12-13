import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { FlowIcon, type FlowIconKind } from "@/components/ui/FlowIcon";

const tones = {
  source: {
    card: "hover:border-lime-ink/50",
    tile: "text-lime-ink group-hover/node:border-lime-ink/50 group-hover/node:bg-lime-400/10",
    port: "right-0 translate-x-1/2 bg-lime-ink",
  },
  output: {
    card: "hover:border-indigo-ink/60",
    tile: "text-indigo-ink group-hover/node:border-indigo-ink/60 group-hover/node:bg-indigo-500/15",
    port: "left-0 -translate-x-1/2 bg-indigo-ink",
  },
} as const;

/** One endpoint of the integrations flow diagram (a system we connect to, or something we ship). */
export function FlowNode({
  title,
  caption,
  icon,
  tone,
  className,
  style,
}: {
  title: string;
  caption: string;
  icon: FlowIconKind;
  tone: keyof typeof tones;
  className?: string;
  style?: CSSProperties;
}) {
  const t = tones[tone];
  return (
    <div
      style={style}
      className={cn(
        "group/node relative flex items-center gap-4 rounded-lg border border-ink-700 bg-ink-900 p-3 pr-5 transition-colors duration-200",
        t.card,
        className,
      )}
    >
      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-md border border-ink-700 bg-ink-800 transition-colors duration-200",
          t.tile,
        )}
      >
        <FlowIcon kind={icon} />
      </span>
      <div className="min-w-0">
        <p className="text-label-m truncate text-paper-50">{title}</p>
        <p className="text-mono-tag mt-1 truncate text-ink-400">{caption}</p>
      </div>
      {/* connector port: where the line meets the card */}
      <span
        aria-hidden
        className={cn("absolute top-1/2 hidden size-2 -translate-y-1/2 rounded-full lg:block", t.port)}
      />
    </div>
  );
}
