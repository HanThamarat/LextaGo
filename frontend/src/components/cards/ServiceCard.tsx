import type { ServiceKind } from "@/data/home";
import { cn } from "@/lib/cn";
import { ServiceVisual } from "./ServiceVisual";

/** Bento service card (ref: codelabdev.co "Our service"). `visual` cards are mock-UI only (text is sr-only). */
export function ServiceCard({
  kind,
  title,
  description,
  points,
  visual = false,
  className,
}: {
  kind: ServiceKind;
  title: string;
  description: string;
  points: string[];
  visual?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group/card relative flex h-full min-h-[260px] overflow-hidden rounded-xl border border-ink-700 bg-ink-900 transition-[translate,border-color] duration-[450ms] ease-out-expo hover:-translate-y-1.5 hover:border-indigo-500",
        visual ? "flex-col" : "flex-col p-6 sm:flex-row sm:gap-6",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-indigo-500)/0.18,transparent_60%)]" />
      {visual ? (
        <>
          <h3 className="sr-only">{title}</h3>
          <p className="sr-only">{description}</p>
        </>
      ) : (
        <div className="relative flex min-w-0 flex-col gap-4 sm:w-[42%] sm:shrink-0">
          <div className="flex flex-col gap-1.5">
            <h3 className="text-h4 text-paper-50">{title}</h3>
            <p className="text-body-s text-ink-400">{description}</p>
          </div>
          <ul className="flex flex-col">
            {points.map((p) => (
              <li key={p} className="border-b border-ink-700 py-2 text-body-s text-ink-200 last:border-0">
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}
      <ServiceVisual kind={kind} />
    </article>
  );
}
