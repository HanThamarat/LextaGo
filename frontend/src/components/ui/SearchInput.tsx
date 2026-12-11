import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { SearchIcon } from "./Icon";

/** Rounded-full search field with a leading magnifier. `label` is the accessible name (visually hidden). */
export function SearchInput({ label, className, ...props }: Omit<ComponentProps<"input">, "type"> & { label: string }) {
  return (
    <label className={cn("relative block", className)}>
      <span className="sr-only">{label}</span>
      <SearchIcon size={16} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-400" />
      <input
        type="search"
        className="h-11 w-full rounded-full border border-ink-700 bg-ink-900 pr-4 pl-11 text-body-s text-paper-50 outline-none placeholder:text-ink-400 focus:border-indigo-500 focus:shadow-[0_0_0_4px_rgb(91_75_255/0.35)]"
        {...props}
      />
    </label>
  );
}
