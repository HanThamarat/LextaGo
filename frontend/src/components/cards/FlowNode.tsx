import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const tones = {
  source: "border-ink-700 bg-ink-900 hover:border-ink-500",
  output: "border-ink-700 bg-ink-900 hover:border-indigo-500",
} as const;

/** One endpoint of the integrations flow diagram (a system we connect to, or something we ship). */
export function FlowNode({
  title,
  caption,
  tone,
  className,
  style,
}: {
  title: string;
  caption: string;
  tone: keyof typeof tones;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      style={style}
      className={cn(
        "flex items-center gap-4 rounded-lg border px-5 py-4 transition-colors duration-200",
        tones[tone],
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("size-2.5 shrink-0 rounded-full", tone === "source" ? "bg-lime-400" : "bg-indigo-400")}
      />
      <div className="min-w-0">
        <p className="text-label-m truncate text-paper-50">{title}</p>
        <p className="text-mono-tag mt-1 truncate text-ink-400">{caption}</p>
      </div>
    </div>
  );
}
