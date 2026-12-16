"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { MenuIcon } from "@/components/ui/Icon";

/** Hamburger menu (below lg). Native <details>; closes on any link tap, outside tap or Escape. */
export function MobileMenu({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const close = () => {
      el.open = false;
    };
    const onPointer = (e: PointerEvent) => {
      if (el.open && !el.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        close();
        el.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={ref} className="group lg:hidden">
      <summary
        aria-label={label}
        className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-ink-600 text-paper-50 [&::-webkit-details-marker]:hidden"
      >
        <MenuIcon size={20} />
      </summary>
      {/* links (nav, Get started, language) close the menu; the theme button stays open so you can cycle it */}
      <div
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a") && ref.current) ref.current.open = false;
        }}
        className="absolute inset-x-0 top-[calc(100%+8px)] flex w-full flex-col gap-1 rounded-lg border border-ink-700 bg-ink-900 p-3 shadow-2xl"
      >
        {children}
      </div>
    </details>
  );
}
