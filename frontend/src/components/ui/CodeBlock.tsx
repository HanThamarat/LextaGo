import bash from "highlight.js/lib/languages/bash";
import css from "highlight.js/lib/languages/css";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import python from "highlight.js/lib/languages/python";
import sql from "highlight.js/lib/languages/sql";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import { createLowlight } from "lowlight";
import type { ReactNode } from "react";
import { CopyButton } from "./CopyButton";
import { CodeIcon } from "./Icon";

// Same set as the CMS editor's language picker (`editor/codeLanguages.ts`).
const lowlight = createLowlight({ typescript, javascript, json, css, xml, bash, python, sql });

const LABELS: Record<string, string> = {
  typescript: "TypeScript",
  javascript: "JavaScript",
  json: "JSON",
  html: "HTML",
  css: "CSS",
  bash: "Bash",
  python: "Python",
  sql: "SQL",
};

type Hast = { type: string; value?: string; tagName?: string; properties?: { className?: string[] }; children?: Hast[] };

function toReact(nodes: Hast[]): ReactNode[] {
  return nodes.map((node, i) => {
    if (node.type === "text") return node.value;
    if (node.type === "element") {
      return (
        <span key={i} className={node.properties?.className?.join(" ")}>
          {toReact(node.children ?? [])}
        </span>
      );
    }
    return null;
  });
}

/** Figma "Code block": header (language · Copy), line-number gutter, syntax colours (`.code-card` in globals.css). */
export function CodeBlock({
  code,
  language,
  copyLabel,
  copiedLabel,
  plainLabel,
}: {
  code: string;
  language: string | null;
  copyLabel: string;
  copiedLabel: string;
  plainLabel: string;
}) {
  const known = language && lowlight.registered(language) ? language : null;
  const tree = known ? (lowlight.highlight(known, code) as { children: Hast[] }) : null;
  const lines = code.split("\n").length;

  return (
    <figure className="code-card theme-dark my-8 overflow-hidden rounded-md border border-ink-700 bg-ink-950">
      <div className="flex items-center justify-between gap-3 border-b border-ink-700 px-3 py-1.5 text-label-s text-ink-300">
        <span className="inline-flex items-center gap-2">
          <CodeIcon size={14} />
          {(language && LABELS[language]) || plainLabel}
        </span>
        <CopyButton text={code} label={copyLabel} doneLabel={copiedLabel} />
      </div>
      <div className="flex font-mono text-body-s">
        <div aria-hidden className="py-3 pr-3 pl-4 text-right text-ink-500 select-none">
          {Array.from({ length: lines }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre className="m-0 min-w-0 flex-1 overflow-x-auto py-3 pr-4 text-ink-100">
          <code>{tree ? toReact(tree.children) : code}</code>
        </pre>
      </div>
    </figure>
  );
}
