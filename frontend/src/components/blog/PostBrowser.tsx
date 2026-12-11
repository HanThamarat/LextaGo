"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { PostCard } from "@/components/cards/PostCard";
import { FilterChip } from "@/components/ui/FilterChip";
import { SearchInput } from "@/components/ui/SearchInput";
import { POST_CATEGORIES, type CmsPostSummary, type PostCategory } from "@/lib/postTypes";
import type { Dictionary } from "@/i18n/dictionaries/en";

const PAGE = 6;

/** Category chips + search + "Load more" over the posts the server already fetched. */
export function PostBrowser({
  posts,
  t,
  locale,
  htmlLang,
}: {
  posts: CmsPostSummary[];
  t: Dictionary["blog"];
  locale: string;
  htmlLang: string;
}) {
  const [category, setCategory] = useState<PostCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);
  const deferred = useDeferredValue(query);

  const present = useMemo(() => POST_CATEGORIES.filter((c) => posts.some((p) => p.category === c)), [posts]);
  const filtered = useMemo(() => {
    const q = deferred.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (!q || `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [posts, category, deferred]);
  const visible = filtered.slice(0, shown);
  const date = new Intl.DateTimeFormat(htmlLang, { day: "numeric", month: "short", timeZone: "Asia/Bangkok" });

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.eyebrow}>
          {(["all", ...present] as const).map((c) => (
            <FilterChip
              key={c}
              active={category === c}
              onClick={() => {
                setCategory(c);
                setShown(PAGE);
              }}
            >
              {c === "all" ? t.all : t.categories[c]}
            </FilterChip>
          ))}
        </div>
        <SearchInput
          label={t.search}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShown(PAGE);
          }}
          placeholder={t.search}
          className="w-full md:w-80"
        />
      </div>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-ink-700 bg-ink-900 p-10 text-center text-body-m text-ink-300">{t.empty}</p>
      ) : (
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <li key={post.id}>
              <PostCard
                post={post}
                href={`/${locale}/blog/${post.slug}`}
                categoryLabel={t.categoryOne[post.category]}
                date={date.format(new Date(post.publishedAt))}
                readTime={t.minRead.replace("{n}", String(post.readMinutes))}
                readLabel={t.read}
              />
            </li>
          ))}
        </ul>
      )}

      {filtered.length > 0 && (
        <div className="flex flex-col items-center gap-4">
          <p className="text-body-s text-ink-400">
            {t.showing.replace("{shown}", String(visible.length)).replace("{total}", String(filtered.length))}
          </p>
          {visible.length < filtered.length && (
            <button
              type="button"
              onClick={() => setShown((n) => n + PAGE)}
              className="h-11 rounded-full border border-ink-600 px-6 text-label-m text-paper-50 transition-colors hover:bg-ink-800"
            >
              {t.loadMore}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
