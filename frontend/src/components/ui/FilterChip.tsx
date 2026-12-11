import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Pill toggle used for category filters (Figma "FilterChip"). */
export function FilterChip({ active = false, className, ...props }: ComponentProps<"button"> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-label-s transition-colors",
        active ? "border-paper-50 bg-paper-50 text-ink-950" : "border-ink-600 text-ink-200 hover:bg-ink-800",
        className,
      )}
      {...props}
    />
  );
}
