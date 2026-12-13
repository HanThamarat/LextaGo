import { getDictionary } from "@/i18n/getDictionary";
import { FASTWORK_URL } from "@/lib/site";
import { HeroHeadline } from "@/components/motion/HeroHeadline";
import { PointerParallax } from "@/components/motion/PointerParallax";
import { HeroMascot } from "@/components/cards/HeroMascot";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

/** Figma: 01 Hero (4:648) — reworked: left-aligned copy + one composed product cluster. */
export async function Hero() {
  const t = (await getDictionary()).hero;
  return (
    <section className="relative overflow-hidden bg-ink-950 pt-32 pb-20 sm:pt-[150px] lg:pb-28">
      {/* single indigo glow behind the cluster, follows the cursor */}
      <PointerParallax shift={40} className="pointer-events-none absolute top-[-300px] right-[-300px]">
        <div
          aria-hidden
          className="h-[900px] w-[1000px] bg-[radial-gradient(closest-side,rgb(92_74_255/0.45),transparent)]"
        />
      </PointerParallax>

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-5 sm:px-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-start lg:col-span-7">
          <p className="flex items-center gap-2.5 rounded-full border border-ink-600 bg-ink-900 py-2 pr-4 pl-3 text-label-s text-ink-300">
            <span className="relative size-2.5 rounded-full bg-mint-500">
              <span className="absolute inset-0 animate-pulse-dot rounded-full bg-mint-500" />
            </span>
            {t.pill}
          </p>

          <HeroHeadline
            line1={t.line1}
            before={t.before}
            accent={t.accent}
            after={t.after}
            className="text-display-l text-balance"
          />

          <p className="mt-7 max-w-[560px] text-body-l text-ink-300">{t.subtitle}</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="#quote">{t.ctaPrimary}</Button>
            <Button href={FASTWORK_URL} variant="secondary">
              {t.ctaFastwork}
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2.5">
            {t.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <HeroMascot alt={t.mascotAlt} />
        </div>
      </div>
    </section>
  );
}
