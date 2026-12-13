"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { PointerParallax } from "@/components/motion/PointerParallax";
import { cn } from "@/lib/cn";
import { EASE_OUT_EXPO } from "@/lib/motion";

/**
 * Hero visual: a tiny product that actually runs, on a loop.
 * idle → cursor glides to Deploy → click, pipeline New → In progress (revenue counts up, chart draws)
 * → Shipped (lime chip pops, code flips to go={true}) → reset.
 * Decorative, so aria-hidden. Reduced motion renders the finished state, static.
 */
type Phase = 0 | 1 | 2 | 3;
const PHASE_MS: Record<Phase, number> = { 0: 1500, 1: 1300, 2: 3200, 3: 4200 };

const CURSOR: Record<Phase, { left: string; top: string }> = {
  0: { left: "52%", top: "30%" },
  1: { left: "83%", top: "88%" },
  2: { left: "83%", top: "88%" },
  3: { left: "66%", top: "58%" },
};
const REVENUE: Record<Phase, number> = { 0: 12, 1: 12, 2: 38, 3: 38 };
const DRAWN: Record<Phase, number> = { 0: 0.3, 1: 0.3, 2: 1, 3: 1 };

export function HeroPanel({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(0);
  const shown: Phase = reduced ? 3 : phase;

  useEffect(() => {
    if (reduced) return;
    const id = setTimeout(() => setPhase(((phase + 1) % 4) as Phase), PHASE_MS[phase]);
    return () => clearTimeout(id);
  }, [phase, reduced]);

  const revenue = useMotionValue(REVENUE[shown]);
  const revenueText = useTransform(revenue, (v) => `+${Math.round(v)}%`);
  useEffect(() => {
    const controls = animate(revenue, REVENUE[shown], {
      duration: reduced ? 0 : shown === 2 ? 2.6 : shown === 0 ? 0.6 : 0.2,
      ease: EASE_OUT_EXPO,
    });
    return () => controls.stop();
  }, [shown, revenue, reduced]);

  const step = shown < 2 ? 0 : shown === 2 ? 1 : 2; // active pipeline step
  const deploying = shown === 2;
  const shipped = shown === 3;

  return (
    <div aria-hidden className={cn("relative mx-auto h-[400px] w-full max-w-[520px] sm:h-[460px]", className)}>
      <PointerParallax tilt={4} className="relative size-full">
        {/* product window */}
        <div className="absolute top-[8%] right-0 left-[6%] rounded-xl border border-ink-700 bg-ink-900">
          <div className="flex items-center justify-between border-b border-ink-700 px-5 py-3.5">
            <span className="text-mono-tag text-ink-300">lextago / booking-app</span>
            <span className="flex items-center gap-1.5 text-label-s text-ink-300">
              <span className="relative size-2 rounded-full bg-mint-500">
                <span className="absolute inset-0 animate-pulse-dot rounded-full bg-mint-500" />
              </span>
              {shipped ? "Live" : deploying ? "Building" : "Draft"}
            </span>
          </div>

          <div className="px-5 pt-5 pb-5">
            <p className="text-label-s text-ink-400">Revenue · 30 days</p>
            <motion.p className="mt-1 font-display text-[40px] leading-[1.1] font-semibold tracking-[-0.04em] text-paper-50 tabular-nums">
              {revenueText}
            </motion.p>

            <svg viewBox="0 0 240 80" fill="none" className="mt-4 h-24 w-full overflow-visible">
              <path d="M0 79.5 H240" stroke="var(--color-ink-700)" />
              <path d="M0 40 H240" stroke="var(--color-ink-700)" strokeDasharray="2 6" />
              <motion.path
                d="M2 70 L44 52 L88 58 L132 26 L176 32 L238 4"
                stroke="var(--color-lime-ink)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: DRAWN[shown] }}
                animate={{ pathLength: DRAWN[shown] }}
                transition={{ duration: reduced ? 0 : shown === 2 ? 2.6 : 0.6, ease: EASE_OUT_EXPO }}
              />
            </svg>

            <div className="mt-5 flex items-center justify-between gap-3">
              <ul className="flex flex-wrap gap-2">
                <StatusPill tone="indigo" state={pillState(0, step)}>
                  New
                </StatusPill>
                <StatusPill tone="amber" state={pillState(1, step)}>
                  In progress
                </StatusPill>
                <StatusPill tone="mint" state={pillState(2, step)}>
                  Shipped
                </StatusPill>
              </ul>
              <DeployButton phase={shown} />
            </div>
          </div>
        </div>

        {/* status chip: building → shipped */}
        <div className="absolute top-0 right-[-2%] h-[88px] w-[170px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {shipped ? (
              <motion.div
                key="shipped"
                initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 380, damping: 18 }}
                className="size-full rounded-lg bg-lime-400 p-4 text-on-lime"
              >
                <p className="text-mono-tag">Status</p>
                <p className="mt-2 font-display text-[26px] leading-8 font-semibold tracking-[-0.04em]">Shipped</p>
              </motion.div>
            ) : (
              <motion.div
                key="building"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                className="size-full rounded-lg border border-ink-600 bg-ink-800 p-4 text-paper-50"
              >
                <p className="text-mono-tag text-ink-300">Status</p>
                <p className="mt-2 flex items-center gap-2 font-display text-[26px] leading-8 font-semibold tracking-[-0.04em]">
                  <span className="size-2.5 rounded-full bg-amber-500" />
                  {deploying ? "Building" : "Ready"}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* code snippet: go flips to true */}
        <div className="absolute bottom-[2%] left-0 w-[210px] rounded-lg border border-indigo-400/40 bg-indigo-500 p-4">
          <pre className="font-mono text-sm leading-6 text-white">
            {"<Lextago\n  go={"}
            <GoValue on={shipped} />
            {"} />"}
          </pre>
        </div>

        {/* cursor */}
        <motion.div
          className="pointer-events-none absolute z-10"
          initial={false}
          animate={CURSOR[shown]}
          transition={{ duration: reduced ? 0 : shown === 1 ? 1 : 0.9, ease: EASE_OUT_EXPO }}
          style={{ left: CURSOR[0].left, top: CURSOR[0].top, display: reduced ? "none" : undefined }}
        >
          <motion.svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            animate={{ scale: deploying ? [1, 0.82, 1] : 1 }}
            transition={{ duration: 0.35, times: [0, 0.4, 1] }}
            className="origin-top-left drop-shadow-[0_2px_4px_rgb(0_0_0/0.5)]"
          >
            <path d="M3 2 L3 17 L7.2 13.2 L10 19.5 L12.6 18.3 L9.8 12.2 L15.5 12.2 Z" fill="#fbfaf7" stroke="#07080c" strokeWidth="1.4" strokeLinejoin="round" />
          </motion.svg>
        </motion.div>
      </PointerParallax>
    </div>
  );
}

type PillState = "done" | "active" | "idle";
const pillState = (index: number, step: number): PillState =>
  index < step ? "done" : index === step ? "active" : "idle";

function DeployButton({ phase }: { phase: Phase }) {
  const deploying = phase === 2;
  const done = phase === 3;
  return (
    <motion.span
      animate={{ scale: deploying ? 0.95 : 1 }}
      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
      className={cn(
        "relative isolate inline-flex h-9 shrink-0 items-center gap-1.5 overflow-hidden rounded-full px-4 text-label-s transition-colors duration-300",
        done ? "bg-lime-400 text-on-lime" : "border border-ink-600 bg-ink-800 text-paper-50",
        phase === 1 && "border-indigo-400",
      )}
    >
      {/* progress fill while deploying */}
      <motion.span
        className="absolute inset-0 -z-10 origin-left bg-indigo-500"
        initial={false}
        animate={{ scaleX: deploying ? 1 : 0, opacity: deploying ? 1 : 0 }}
        transition={{ scaleX: { duration: deploying ? 2.6 : 0, ease: "linear" }, opacity: { duration: 0.2 } }}
      />
      {done && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2.5 7.5 L5.5 10.5 L11.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {done ? "Deployed" : deploying ? "Deploying" : "Deploy"}
    </motion.span>
  );
}

function GoValue({ on }: { on: boolean }) {
  const word = on ? "true" : "false";
  return (
    <span key={word} className={cn("inline-flex", on && "text-lime-400")}>
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={on ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: on ? 0.1 + i * 0.09 : 0, duration: 0.01 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

const tones = {
  indigo: { pill: "bg-indigo-500/16 text-indigo-ink", dot: "bg-indigo-ink" },
  amber: { pill: "bg-amber-500/16 text-amber-500", dot: "bg-amber-500" },
  mint: { pill: "bg-mint-500/16 text-mint-500", dot: "bg-mint-500" },
} as const;

function StatusPill({
  tone,
  state,
  children,
}: {
  tone: keyof typeof tones;
  state: PillState;
  children: string;
}) {
  const t = tones[tone];
  return (
    <motion.li
      initial={false}
      animate={{ opacity: state === "idle" ? 0.35 : 1, scale: state === "active" ? 1.06 : 1 }}
      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
      className={cn("inline-flex h-[26px] items-center gap-1.5 rounded-full px-2.5 text-label-s", t.pill)}
    >
      <span className={cn("size-1.5 rounded-full", t.dot)} />
      {children}
    </motion.li>
  );
}
