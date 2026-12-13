import type { CSSProperties } from "react";
import {
  flowFeatureIcons,
  flowHub,
  flowNodeWidth,
  flowOutputs,
  flowSources,
  flowViewBox,
} from "@/data/home";
import { getDictionary } from "@/i18n/getDictionary";
import { FlowNode } from "@/components/cards/FlowNode";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { FlowIcon } from "@/components/ui/FlowIcon";
import { FlowPath, flowCurve } from "@/components/ui/FlowPath";
import { LogoMark } from "@/components/ui/Logo";
import { SectionHeader } from "@/components/ui/SectionHeader";

const { w, h } = flowViewBox;
const hubL = flowHub.x;
const hubR = flowHub.x + flowHub.w;
const pct = (n: number, total: number) => `${(n / total) * 100}%`;

const inbound = flowSources.map((s) => flowCurve(flowNodeWidth, s.y, hubL, flowHub.y));
const outbound = flowOutputs.map((o) => flowCurve(hubR, flowHub.y, w - flowNodeWidth, o.y));

/** Stripe-style "Connect to existing systems" flow: your systems → Lextago workflow → what we ship. */
export async function Integrations() {
  const t = (await getDictionary()).connect;
  return (
    <section id="connect" className="scroll-mt-24 py-24 lg:py-[120px]">
      <Container className="flex flex-col gap-14">
        <Reveal>
          <SectionHeader eyebrow={t.eyebrow} title={t.title} accent={t.accent} subtitle={t.subtitle} />
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-xl border border-ink-700 bg-ink-900/60 p-6 lg:p-10">
            {/* faint dot grid, fades toward the edges */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-ink-600)_1px,transparent_0)] bg-[length:24px_24px] opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]"
            />
            <div className="text-mono-tag relative mb-6 hidden justify-between text-ink-400 lg:flex">
              <span>{t.sourcesLabel}</span>
              <span>{t.outputsLabel}</span>
            </div>

            <div
              className="relative flex flex-col gap-3 lg:block lg:aspect-[1000/460] lg:gap-0">
              <div className="flex flex-col gap-3 lg:contents">
                {t.sources.map((s, i) => (
                  <FlowNode
                    key={s.title}
                    tone="source"
                    icon={flowSources[i].icon}
                    {...s}
                    className="lg:absolute lg:top-(--y) lg:left-0 lg:w-(--w) lg:-translate-y-1/2"
                    style={{ "--y": pct(flowSources[i].y, h), "--w": pct(flowNodeWidth, w) } as CSSProperties}
                  />
                ))}
              </div>

              <svg
                viewBox={`0 0 ${w} ${h}`}
                aria-hidden
                className="pointer-events-none absolute inset-0 hidden size-full lg:block"
              >
                {inbound.map((d, i) => (
                  <FlowPath key={d} d={d} delay={i * 0.6} tone="lime" />
                ))}
                {outbound.map((d, i) => (
                  <FlowPath key={d} d={d} delay={(i + 4) * 0.6} tone="indigo" />
                ))}
              </svg>

              {/* Hub: the workflow engine. Rings ping outward like a signal; the three steps light in turn. */}
              <div
                className="relative flex flex-col items-center gap-3 lg:absolute lg:top-(--y) lg:left-(--x) lg:w-(--w) lg:-translate-y-1/2"
                style={{ "--x": pct(flowHub.x, w), "--w": pct(flowHub.w, w), "--y": pct(flowHub.y, h) } as CSSProperties}
              >
                <span aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
                  {[0, 1.6].map((delay) => (
                    <span
                      key={delay}
                      className="absolute inset-0 rounded-lg border border-indigo-400/60 motion-safe:animate-[hub-ring_3.2s_var(--ease-out-expo)_infinite]"
                      style={{ animationDelay: `${delay}s` }}
                    />
                  ))}
                </span>
                <div className="relative flex w-full flex-col items-center gap-3 rounded-lg border border-indigo-400 bg-indigo-500 px-5 py-6 text-center">
                  <span className="grid size-12 place-items-center rounded-md bg-ink-950/35">
                    <LogoMark size={28} />
                  </span>
                  <p className="text-h4 text-white">{t.hub.title}</p>
                  <p className="text-mono-tag text-indigo-100">{t.hub.caption}</p>
                  <ul className="flex flex-wrap justify-center gap-1.5">
                    {t.hub.steps.map((step, i) => (
                      <li
                        key={step}
                        className="text-label-s rounded-full bg-ink-950/35 px-2.5 py-1 text-white motion-safe:animate-[step-on_3.6s_ease-in-out_infinite]"
                        style={{ animationDelay: `${i * 1.2}s` }}
                      >
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:contents">
                {t.outputs.map((o, i) => (
                  <FlowNode
                    key={o.title}
                    tone="output"
                    icon={flowOutputs[i].icon}
                    {...o}
                    className="lg:absolute lg:top-(--y) lg:right-0 lg:w-(--w) lg:-translate-y-1/2"
                    style={{ "--y": pct(flowOutputs[i].y, h), "--w": pct(flowNodeWidth, w) } as CSSProperties}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-3">
          {t.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="flex gap-4 border-t border-ink-700 pt-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-md border border-ink-700 bg-ink-900 text-lime-ink">
                  <FlowIcon kind={flowFeatureIcons[i]} size={20} />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-h4 text-paper-50">{f.title}</h3>
                  <p className="text-body-m text-ink-300">{f.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
