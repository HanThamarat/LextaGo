import { cn } from "@/lib/cn";

/** Figma: Logo/Mark (4:154 Primary) — "L" + forward slash. */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden className={className}>
      <rect width="120" height="120" rx="32" fill="#5B4BFF" />
      <path d="M40 30V86H86" stroke="white" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M64 64L86 30"
        stroke="#D6FF4A"
        strokeWidth="14"
        strokeLinecap="round"
        className="origin-[75px_47px] transition-transform duration-[800ms] ease-out-expo group-hover/logo:rotate-360"
      />
    </svg>
  );
}

/** Figma: Logo/Lockup · On Dark (4:174). */
export function Logo({
  size = "md",
  tagline = false,
  className,
}: {
  size?: "md" | "lg";
  tagline?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("group/logo inline-flex items-center gap-3", className)}>
      <LogoMark size={size === "lg" ? 52 : 36} />
      <span className="flex flex-col">
        <span
          className={cn(
            "font-display font-semibold tracking-[-0.04em] text-paper-50",
            size === "lg" ? "text-[30px] leading-8" : "text-2xl leading-7",
          )}
        >
          lextago
        </span>
        {tagline && <span className="text-[9px] leading-3 tracking-[0.3em] text-ink-400 font-mono">SOFTWARE STUDIO</span>}
      </span>
    </span>
  );
}
