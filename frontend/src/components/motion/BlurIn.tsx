"use client";

import { motion } from "motion/react";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";

/** Grapheme-by-grapheme blur→sharp reveal on enter (Thai-safe via Intl.Segmenter). */
export function BlurIn({ text, className }: { text: string; className?: string }) {
  const chars = Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), (s) => s.segment);
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {chars.map((c, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: DURATION.slow, ease: EASE_OUT_EXPO, delay: i * 0.03 }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}
