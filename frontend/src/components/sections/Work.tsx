import { projectAccents } from "@/data/home";
import { getFeaturedProjects, localized } from "@/lib/projects";
import { getDictionary, getLocale } from "@/i18n/getDictionary";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { ViewCaseCursor } from "@/components/motion/ViewCaseCursor";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Figma: 04 Work (4:780) */
export async function Work() {
  const t = (await getDictionary()).work;
  const locale = await getLocale();
  const cms = await getFeaturedProjects();
  // CMS is the source of truth; the bundled copy only shows if the API is unreachable.
  const items = cms
    ? cms.map((p) => ({
        key: p.id,
        title: p.title,
        meta: `${localized(p.category, locale)} · ${localized(p.summary, locale)}`,
        tag: p.tags[0] ?? localized(p.category, locale),
        accent: p.accent,
        coverUrl: p.coverUrl,
      }))
    : t.items.map((p, i) => ({ key: p.title, ...p, accent: projectAccents[i], coverUrl: null }));
  return (
    <section id="work" className="scroll-mt-24 py-24 lg:py-[120px]">
      <Container className="flex flex-col gap-14">
        <Reveal>
          <SectionHeader
            eyebrow={t.eyebrow}
            title={t.title}
            accent={t.accent}
            action={
              <Button href="#quote" variant="ghost" size="md">
                {t.action}
              </Button>
            }
          />
        </Reveal>
        <ViewCaseCursor label={t.viewCase} className="grid gap-x-6 gap-y-14 md:grid-cols-2">
          {items.map(({ key, ...p }, i) => (
            <Reveal key={key} delay={(i % 2) * 80}>
              <ProjectCard {...p} viewCaseLabel={t.viewCase} />
            </Reveal>
          ))}
        </ViewCaseCursor>
      </Container>
    </section>
  );
}
