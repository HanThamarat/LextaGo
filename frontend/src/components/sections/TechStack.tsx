import { techStack, techVisuals } from "@/data/home";
import { getDictionary } from "@/i18n/getDictionary";
import { TechCard } from "@/components/cards/TechCard";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Technology we use — grouped by area. */
export async function TechStack() {
  const t = (await getDictionary()).tech;
  return (
    <section id="tech" className="scroll-mt-24 py-24 lg:py-[120px]">
      <Container className="flex flex-col gap-14">
        <Reveal>
          <SectionHeader eyebrow={t.eyebrow} title={t.title} accent={t.accent} subtitle={t.subtitle} />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 80} className={i === 3 ? "lg:col-span-2" : undefined}>
              <TechCard
                items={techStack[i]}
                visual={techVisuals[i]}
                {...group}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
