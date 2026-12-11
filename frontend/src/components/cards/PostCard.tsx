import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import type { CmsPostSummary } from "@/lib/postTypes";
import { PostCover } from "./PostCover";

/** Figma: Blog card — cover, category tag · date · read time, title, excerpt, "Read →". */
export function PostCard({
  post,
  href,
  categoryLabel,
  date,
  readTime,
  readLabel,
}: {
  post: CmsPostSummary;
  href: string;
  categoryLabel: string;
  date: string;
  readTime: string;
  readLabel: string;
}) {
  return (
    <article className="group/post relative flex flex-col gap-5">
      <div className="overflow-hidden rounded-xl">
        <PostCover
          coverUrl={post.coverUrl}
          category={post.category}
          categoryLabel={categoryLabel}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3] transition-transform duration-[800ms] ease-out-expo group-hover/post:scale-[1.04]"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3 text-body-s text-ink-400">
        <Tag className="px-3 py-1.5">{categoryLabel}</Tag>
        <span>
          {date} · {readTime}
        </span>
      </div>
      <h3 className="text-h4 text-paper-50">
        {/* stretched link: the whole card is clickable */}
        <Link href={href} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      {post.excerpt && <p className="line-clamp-3 text-body-s text-ink-300">{post.excerpt}</p>}
      <span className="inline-flex items-center gap-2 text-label-s text-indigo-300 transition-[gap] group-hover/post:gap-3">
        {readLabel} <ArrowRightIcon size={14} />
      </span>
    </article>
  );
}
