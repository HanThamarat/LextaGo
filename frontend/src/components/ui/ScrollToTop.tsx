"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useState } from "react";
import { ArrowUpIcon } from "@/components/ui/Icon";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";

/** Floating "back to top" button — appears after one viewport of scroll, glides up via Lenis. */
export function ScrollToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  const lenis = useLenis(({ scroll }) => {
    setVisible(scroll > window.innerHeight * 0.8);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label={label}
          title={label}
          onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.2 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
          initial={{ opacity: 0, y: 24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.8 }}
          transition={{ duration: DURATION.base, ease: EASE_OUT_EXPO }}
          className="fixed right-4 bottom-40 z-40 grid size-12 cursor-pointer place-items-center rounded-full border border-ink-600 bg-ink-900/80 text-paper-50 backdrop-blur-xl transition-colors hover:border-lime-400 hover:bg-lime-400 hover:text-on-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 sm:right-6 sm:bottom-6"
        >
          <ArrowUpIcon size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
