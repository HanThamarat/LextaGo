import type { Metadata } from "next";
import Link from "next/link";
import { PostBrowser } from "@/components/blog/PostBrowser";
import { PostCover } from "@/components/cards/PostCover";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Reveal } from "@/components/motion/Reveal";
import { Accent } from "@/components/ui/Accent";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { localeMeta } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/getDictionary";
import { formatPostDate, getPosts } from "@/lib/posts";

export async function generateMetadata(): Promise<Metadata> {
  const { blog } = await getDictionary();
  return { title: blog.metaTitle, description: blog.metaDesc };
}

/** Figma "Blog · Desktop 1440" (12:8897) — fed by the CMS (`GET /api/posts`). */
export default async function BlogPage() {
  const [dict, locale, posts] = await Promise.all([getDictionary(), getLocale(), getPosts()]);
  const t = dict.blog;
  const htmlLang = localeMeta[locale].htmlLang;
  const list = posts ?? [];
  const featured = list.find((p) => p.featured) ?? null;
  const rest = featured ? list.filter((p) => p.id !== featured.id) : list;

  return (
    <>
      <Navbar />
      <main className="pt-40 pb-24">
        <Container className="flex flex-col gap-16">
          <Reveal className="flex max-w-3xl flex-col gap-5">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h1 className="text-display-l text-paper-50">
              {t.title} <Accent tone="lime">{t.accent}</Accent>
            </h1>
            <p className="text-body-l text-ink-300">{t.subtitle}</p>
          </Reveal>

          {featured && (
            <Reveal>
              <article className="grid gap-8 rounded-xl border border-ink-700 bg-ink-900 p-4 md:p-6 lg:grid-cols-2 lg:items-center lg:gap-12">
                <PostCover
                  coverUrl={featured.coverUrl}
                  category={featured.category}
                  categoryLabel={t.categoryOne[featured.category]}
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-[16/10] rounded-lg"
                />
                <div className="flex flex-col items-start gap-5 lg:py-6">
                  <div className="flex flex-wrap gap-2">
                    <Tag active>{t.featured}</Tag>
                    <Tag>{t.categoryOne[featured.category]}</Tag>
                  </div>
                  <h2 className="text-h2 text-paper-50">
                    <Link href={`/${locale}/blog/${featured.slug}`}>{featured.title}</Link>
                  </h2>
                  {featured.excerpt && <p className="text-body-m text-ink-300">{featured.excerpt}</p>}
                  <p className="text-body-s text-ink-400">
                    {featured.authorName} · {formatPostDate(featured.publishedAt, htmlLang)} ·{" "}
                    {t.minRead.replace("{n}", String(featured.readMinutes))}
                  </p>
                  <Button href={`/${locale}/blog/${featured.slug}`}>{t.readArticle}</Button>
                </div>
              </article>
            </Reveal>
          )}

          {list.length === 0 ? (
            <p className="rounded-xl border border-ink-700 bg-ink-900 p-10 text-center text-body-m text-ink-300">{t.soon}</p>
          ) : (
            <section aria-labelledby="latest" className="flex flex-col gap-8">
              <h2 id="latest" className="text-h2 text-paper-50">
                {t.latest}
              </h2>
              <PostBrowser posts={rest} t={t} locale={locale} htmlLang={htmlLang} />
            </section>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
