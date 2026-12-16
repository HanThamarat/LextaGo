"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { MonitorIcon, MoonIcon, SunIcon } from "@/components/ui/Icon";
import { applyPreference, readPreference, savePreference, THEME_CHANGE_EVENT, type ThemePreference } from "@/lib/theme";

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const ORDER: ThemePreference[] = ["system", "light", "dark"];

/** Cycles System → Light → Dark. "System" follows the OS live; the choice is saved per browser. */
export function ThemeToggle({
  label,
  names,
  variant = "icon",
  className,
}: {
  label: string;
  names: Record<ThemePreference, string>;
  /** "icon" = round icon button (nav bar); "button" = full-width pill like the Get started button (mobile menu). */
  variant?: "icon" | "button";
  className?: string;
}) {
  const pref = useSyncExternalStore(subscribe, readPreference, () => "system" as ThemePreference);

  useEffect(() => {
    if (pref !== "system") return;
    const mq = matchMedia("(prefers-color-scheme: light)");
    const onChange = () => applyPreference("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  const next = ORDER[(ORDER.indexOf(pref) + 1) % ORDER.length];
  const text = `${label}: ${names[pref]}`;

  const icons = (
    <>
      <MonitorIcon size={18} className={pref === "system" ? "block" : "hidden"} />
      <SunIcon size={18} className={pref === "light" ? "block" : "hidden"} />
      <MoonIcon size={18} className={pref === "dark" ? "block" : "hidden"} />
    </>
  );

  if (variant === "button") {
    return (
      <Button
        variant="secondary"
        size="md"
        icon={icons}
        onClick={() => savePreference(next)}
        aria-label={text}
        className={className}
      >
        {text}
      </Button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => savePreference(next)}
      aria-label={text}
      title={text}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-ink-600 text-paper-50 transition-colors hover:border-lime-400 hover:bg-lime-400 hover:text-on-lime"
    >
      {icons}
    </button>
  );
}
