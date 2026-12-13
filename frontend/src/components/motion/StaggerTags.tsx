"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** List of tags that rise in one after another when it enters view. Each child is one <li>. */
export function StaggerTags({ children, className }: { children: ReactNode[]; className?: string }) {
  return (
    <ul className={className}>
      {children.map((child, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, y: 14, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.25 + i * 0.07 }}
          className="transition-transform duration-200 ease-out-expo hover:-translate-y-0.5"
        >
          {child}
        </motion.li>
      ))}
    </ul>
  );
}
