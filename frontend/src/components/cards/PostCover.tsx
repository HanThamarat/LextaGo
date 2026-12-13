import Image from "next/image";
import type { PostCategory } from "@/lib/postTypes";
import { cn } from "@/lib/cn";

const tone: Record<PostCategory, string> = {
  "case-study": "from-indigo-500 to-ink-900",
  guide: "from-indigo-600 to-ink-800",
  fastwork: "from-ink-700 to-ink-900",
  "ux-ui": "from-lime-400 to-lime-500 text-on-lime",
  engineering: "from-ink-800 to-ink-950",
};

/** Article cover: the CMS image, or a brand-coloured block with the category when none was uploaded. */
export function PostCover({
  coverUrl,
  category,
  categoryLabel,
  sizes,
  className,
  priority,
}: {
  coverUrl: string | null;
  category: PostCategory;
  categoryLabel: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-ink-800", className)}>
      {coverUrl ? (
        <Image src={coverUrl} alt="" fill unoptimized priority={priority} sizes={sizes} className="object-cover" />
      ) : (
        <div aria-hidden className={cn("absolute inset-0 grid place-items-center bg-gradient-to-br text-paper-50", tone[category])}>
          <span className="serif-accent text-h1 opacity-80">{categoryLabel}</span>
        </div>
      )}
    </div>
  );
}
