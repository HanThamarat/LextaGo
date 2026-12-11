import Image from "next/image";
import type { ReactNode } from "react";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { cn } from "@/lib/cn";
import type { PostNode } from "@/lib/postTypes";

export interface PostBodyLabels {
  copy: string;
  copied: string;
  plain: string;
}

const alignClass = (node: PostNode) =>
  node.attrs?.textAlign === "center" ? "text-center" : node.attrs?.textAlign === "right" ? "text-right" : undefined;

/** Marks apply innermost-first: code → bold → italic → underline → link. */
function renderText(node: PostNode, key: number): ReactNode {
  let out: ReactNode = node.text;
  for (const mark of node.marks ?? []) {
    if (mark.type === "code") out = <code className="rounded-sm bg-ink-800 px-1.5 py-0.5 font-mono text-[0.9em] text-lime-300">{out}</code>;
    else if (mark.type === "bold") out = <strong className="font-semibold text-paper-50">{out}</strong>;
    else if (mark.type === "italic") out = <em>{out}</em>;
    else if (mark.type === "underline") out = <u>{out}</u>;
    else if (mark.type === "link" && mark.attrs?.href) {
      const href = mark.attrs.href;
      const external = /^https?:\/\//.test(href);
      out = (
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="text-indigo-300 underline underline-offset-4 transition-colors hover:text-indigo-100"
        >
          {out}
        </a>
      );
    }
  }
  return <span key={key} className="contents">{out}</span>;
}

function inline(nodes: PostNode[] | undefined): ReactNode[] {
  return (nodes ?? []).map((n, i) => (n.type === "hardBreak" ? <br key={i} /> : renderText(n, i)));
}

function Block({ node, labels }: { node: PostNode; labels: PostBodyLabels }) {
  const children = () => (node.content ?? []).map((n, i) => <Block key={i} node={n} labels={labels} />);

  switch (node.type) {
    case "paragraph":
      // empty paragraphs are editor spacing — skip them
      if (!node.content?.length) return null;
      return <p className={cn("text-body-l text-ink-200", alignClass(node))}>{inline(node.content)}</p>;
    case "heading": {
      const level = Number(node.attrs?.level);
      const Tag = level === 1 ? "h2" : level === 2 ? "h2" : "h3"; // the article title is the page's h1
      return (
        <Tag className={cn("mt-6 text-paper-50", level === 3 ? "text-h4" : "text-h3", alignClass(node))}>{inline(node.content)}</Tag>
      );
    }
    case "bulletList":
      return <ul className="flex list-none flex-col gap-3 text-body-l text-ink-200">{children()}</ul>;
    case "orderedList":
      return (
        <ol start={Number(node.attrs?.start) || 1} className="flex list-decimal flex-col gap-3 pl-6 text-body-l text-ink-200 marker:text-lime-400">
          {children()}
        </ol>
      );
    case "listItem":
      return (
        <li className="flex flex-col gap-3 [ul>&]:relative [ul>&]:pl-6 [ul>&]:before:absolute [ul>&]:before:top-[0.7em] [ul>&]:before:left-1 [ul>&]:before:size-1.5 [ul>&]:before:rounded-full [ul>&]:before:bg-lime-400">
          {children()}
        </li>
      );
    case "blockquote":
      return (
        <blockquote className="my-4 flex flex-col gap-3 border-l-[3px] border-lime-400 pl-6 text-h4 text-paper-50 italic [&_p]:text-inherit">
          {children()}
        </blockquote>
      );
    case "horizontalRule":
      return <hr className="my-6 border-ink-700" />;
    case "codeBlock": {
      const code = (node.content ?? []).map((n) => n.text ?? "").join("");
      return (
        <CodeBlock
          code={code}
          language={typeof node.attrs?.language === "string" ? node.attrs.language : null}
          copyLabel={labels.copy}
          copiedLabel={labels.copied}
          plainLabel={labels.plain}
        />
      );
    }
    case "image": {
      const src = String(node.attrs?.src ?? "");
      const caption = typeof node.attrs?.caption === "string" ? node.attrs.caption : null;
      return (
        <figure className={cn("my-6 flex flex-col gap-3", node.attrs?.full && "lg:-mx-16")}>
          <div className="overflow-hidden rounded-xl border border-ink-700 bg-ink-900">
            {/* CMS images live on R2 / the CMS host — not a configured next/image domain, hence unoptimized */}
            <Image
              src={src}
              alt={typeof node.attrs?.alt === "string" ? node.attrs.alt : ""}
              width={1600}
              height={1000}
              unoptimized
              className="h-auto w-full"
            />
          </div>
          {caption && <figcaption className="text-center text-body-s text-ink-400">{caption}</figcaption>}
        </figure>
      );
    }
    default:
      return null;
  }
}

/** Renders the CMS editor's TipTap JSON (server component — no editor code is shipped to the browser). */
export function PostBody({ nodes, labels }: { nodes: PostNode[]; labels: PostBodyLabels }) {
  return (
    <div className="flex flex-col gap-5">
      {nodes.map((node, i) => (
        <Block key={i} node={node} labels={labels} />
      ))}
    </div>
  );
}
