import { serviceCards } from "@/data/home";
import { getDictionary } from "@/i18n/getDictionary";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { BlurIn } from "@/components/motion/BlurIn";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Services — bento grid modelled on codelabdev.co "Our service". */
export async function Services() {
  const t = (await getDictionary()).services;
  return (
    <section id="services" className="scroll-mt-24 py-24 lg:py-[120px]">
      <Container className="flex flex-col gap-14">
        <Reveal>
          <SectionHeader
            eyebrow={t.eyebrow}
            title={<BlurIn text={t.title} />}
            accent={t.accent}
            subtitle={t.subtitle}
            action={
              <Button href="#quote" variant="ghost" size="md">
                {t.action}
              </Button>
            }
          />
        </Reveal>
        <div className="grid gap-5 min-[1300px]:grid-cols-12">
          {t.items.map((item, i) => {
            const c = serviceCards[i];
            return (
              <Reveal key={c.kind} delay={(i % 3) * 80} className={c.span}>
                <ServiceCard kind={c.kind} visual={c.visual} className={c.height} {...item} />
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
