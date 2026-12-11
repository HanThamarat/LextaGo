import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Figma: Marquee (4:634). Infinite horizontal loop — the track is duplicated once
 * for a seamless wrap; pauses on hover.
 */
export function Marquee<T = string>({
  items,
  renderItem,
  getKey = String,
  separator,
  duration = 40,
  reverse = false,
  pauseOnHover = true,
  repeat = 1,
  className,
  trackClassName,
}: {
  items: readonly T[];
  renderItem?: (item: T) => ReactNode;
  /** Stable key per item (defaults to the item itself — strings only). */
  getKey?: (item: T) => string;
  separator?: ReactNode;
  /** Seconds per loop. */
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  /** Repeat the items inside each half so the track is wider than the viewport. */
  repeat?: number;
  className?: string;
  trackClassName?: string;
}) {
  const track = Array.from({ length: repeat }, () => items).flat();
  const group = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className={cn("flex shrink-0 items-center", trackClassName)}>
      {track.map((item, i) => (
        <li key={`${getKey(item)}-${i}`} className="flex shrink-0 items-center">
          {renderItem ? renderItem(item) : (item as ReactNode)}
          {separator}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn("group/marquee flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max animate-marquee",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover/marquee:[animation-play-state:paused]",
        )}
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
