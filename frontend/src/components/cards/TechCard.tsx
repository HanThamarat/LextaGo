import type { TechName } from "@/data/home";
import { Tag } from "@/components/ui/Tag";
import { TechIcon } from "@/components/ui/TechIcon";

/** Tech stack group: eyebrow index, title, blurb and the tools as Tags. */
export function TechCard({
  index,
  label,
  title,
  description,
  items,
}: {
  index: string;
  /** "Stack" eyebrow word. */
  label: string;
  title: string;
  description: string;
  items: TechName[];
}) {
  return (
    <article className="flex h-full flex-col gap-6 rounded-xl border border-ink-700 bg-ink-900 p-8 transition-[translate,border-color] duration-[450ms] ease-out-expo hover:-translate-y-1.5 hover:border-indigo-500">
      <div className="flex flex-col gap-3">
        <p className="text-mono-tag text-lime-ink">{index} — {label}</p>
        <h3 className="text-h3 text-paper-50">{title}</h3>
        <p className="text-body-m text-ink-300">{description}</p>
      </div>
      <ul className="mt-auto flex flex-wrap gap-2">
        {items.map((name) => (
          <li key={name}>
            <Tag icon={<TechIcon name={name} />}>{name}</Tag>
          </li>
        ))}
      </ul>
    </article>
  );
}
