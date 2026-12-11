import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PostBody } from "@/components/blog/PostBody";
import { PostCard } from "@/components/cards/PostCard";
import { PostCover } from "@/components/cards/PostCover";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowLeftIcon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { localeMeta } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/getDictionary";
import { formatPostDate, getPost, getPosts } from "@/lib/posts";
import { FASTWORK_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Lextago`,
    description: post.excerpt || undefined,
    openGraph: { title: post.title, description: post.excerpt || undefined, type: "article", images: post.coverUrl ? [post.coverUrl] : undefined },
  };
}

export default function ArticlePage({ params }: Props) {
  // `slug` is runtime data (not prerendered) → resolve it inside Suspense so the shell stays static.
  return (
    <>
      <Navbar />
      <main className="pt-36 pb-24">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Article params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

/** Figma "Blog Article · Desktop 1440" (12:9730) — body is the CMS editor's JSON. */
async function Article({ params }: { params: Props["params"] }) {
  const { slug } = await params;
  const [dict, locale, post, all] = await Promise.all([getDictionary(), getLocale(), getPost(slug), getPosts()]);
  if (!post) notFound();

  const t = dict.blog;
  const htmlLang = localeMeta[locale].htmlLang;
  const more = (all ?? []).filter((p) => p.id !== post.id).slice(0, 3);
  const date = new Intl.DateTimeFormat(htmlLang, { day: "numeric", month: "short", timeZone: "Asia/Bangkok" });

  return (
    <>
      <article className="flex flex-col gap-10">
        <Container className="flex max-w-[840px] flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3 text-body-s text-ink-400">
            <Link href={`/${locale}/blog`} className="inline-flex items-center gap-2 transition-colors hover:text-paper-50">
              <ArrowLeftIcon size={14} /> {t.back}
            </Link>
            <Tag active>{t.categoryOne[post.category]}</Tag>
            <span>
              {formatPostDate(post.publishedAt, htmlLang)} · {t.minRead.replace("{n}", String(post.readMinutes))}
            </span>
          </div>
          <h1 className="text-h1 text-paper-50">{post.title}</h1>
          {post.excerpt && <p className="text-body-l text-ink-300">{post.excerpt}</p>}
          <p className="text-label-m text-ink-200">
            {t.by} {post.authorName}
          </p>
        </Container>

        {post.coverUrl && (
          <Container className="max-w-[1120px]">
            <PostCover
              coverUrl={post.coverUrl}
              category={post.category}
              categoryLabel={t.categoryOne[post.category]}
              priority
              sizes="(min-width: 1120px) 1120px, 100vw"
              className="aspect-[16/8] rounded-xl"
            />
          </Container>
        )}

        <Container className="flex max-w-[840px] flex-col gap-10">
          <PostBody nodes={post.body.content} labels={{ copy: t.copy, copied: t.copied, plain: t.plain }} />

          {post.showFastworkCta && (
            <aside className="flex flex-col items-start justify-between gap-5 rounded-xl bg-indigo-500 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex flex-col gap-1.5">
                <p className="text-mono-tag text-lime-300">{t.ctaEyebrow}</p>
                <p className="text-h4 text-white">{t.ctaTitle}</p>
                <p className="text-body-s text-indigo-100">{t.ctaSub}</p>
              </div>
              <Button href={FASTWORK_URL} variant="accent" target="_blank" rel="noopener noreferrer">
                {t.ctaButton}
              </Button>
            </aside>
          )}

          {post.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </article>

      {more.length > 0 && (
        <Container className="mt-24 flex flex-col gap-8">
          <h2 className="text-h2 text-paper-50">{t.keepReading}</h2>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <li key={p.id}>
                <PostCard
                  post={p}
                  href={`/${locale}/blog/${p.slug}`}
                  categoryLabel={t.categoryOne[p.category]}
                  date={date.format(new Date(p.publishedAt))}
                  readTime={t.minRead.replace("{n}", String(p.readMinutes))}
                  readLabel={t.read}
                />
              </li>
            ))}
          </ul>
        </Container>
      )}
    </>
  );
}
