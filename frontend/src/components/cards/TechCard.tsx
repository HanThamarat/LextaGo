import type { TechName, TechVisualKind } from "@/data/home";
import { TechVisual } from "@/components/cards/TechVisual";
import { StaggerTags } from "@/components/motion/StaggerTags";
import { Tag } from "@/components/ui/Tag";
import { TechIcon } from "@/components/ui/TechIcon";

/** Tech stack group: visual, title, blurb and the tools as Tags. */
export function TechCard({
  title,
  description,
  items,
  visual,
}: {
  title: string;
  description: string;
  items: TechName[];
  visual: TechVisualKind;
}) {
  return (
    <article className="flex h-full flex-col gap-6 rounded-xl border border-ink-700 bg-ink-900 p-8 transition-[translate,border-color] duration-[450ms] ease-out-expo hover:-translate-y-1.5 hover:border-indigo-500">
      <TechVisual kind={visual} />
      <div className="flex flex-col gap-3">
        <h3 className="text-h3 text-paper-50">{title}</h3>
        <p className="text-body-m text-ink-300">{description}</p>
      </div>
      <StaggerTags className="mt-auto flex flex-wrap gap-2">
        {items.map((name) => (
          <Tag key={name} icon={<TechIcon name={name} />}>
            {name}
          </Tag>
        ))}
      </StaggerTags>
    </article>
  );
}
