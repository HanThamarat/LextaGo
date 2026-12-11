"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icon";

/** "Copy" action for code blocks — shows a check for ~2s after copying. */
export function CopyButton({ text, label, doneLabel }: { text: string; label: string; doneLabel: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
        } catch {
          /* clipboard blocked (insecure context / permissions) */
        }
      }}
      className="inline-flex items-center gap-1.5 rounded-sm px-1.5 py-1 transition-colors hover:bg-ink-800 hover:text-paper-50"
    >
      {copied ? <CheckIcon size={14} className="text-mint-500" /> : <CopyIcon size={14} />}
      {copied ? doneLabel : label}
    </button>
  );
}
