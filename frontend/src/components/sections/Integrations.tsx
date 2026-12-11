import type { CSSProperties } from "react";
import {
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
import { FlowPath, flowCurve } from "@/components/ui/FlowPath";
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
          <div className="rounded-xl border border-ink-700 bg-ink-900/60 p-6 lg:p-10">
            <div className="text-mono-tag mb-6 hidden justify-between text-ink-400 lg:flex">
              <span>{t.sourcesLabel}</span>
              <span>{t.outputsLabel}</span>
            </div>

            <div
              className="flex flex-col gap-3 lg:relative lg:block lg:aspect-[1000/460] lg:gap-0">
              <div className="flex flex-col gap-3 lg:contents">
                {t.sources.map((s, i) => (
                  <FlowNode
                    key={s.title}
                    tone="source"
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

              {/* Hub */}
              <div
                className="flex flex-col items-center gap-3 rounded-lg border border-indigo-400 bg-indigo-500 px-6 py-6 text-center shadow-[0_0_80px_-8px] shadow-indigo-500/60 lg:absolute lg:top-(--y) lg:left-(--x) lg:w-(--w) lg:-translate-y-1/2"
                style={{ "--x": pct(flowHub.x, w), "--w": pct(flowHub.w, w), "--y": pct(flowHub.y, h) } as CSSProperties}
              >
                <p className="text-h4 text-paper-50">{t.hub.title}</p>
                <p className="text-mono-tag text-indigo-100">{t.hub.caption}</p>
                <ul className="flex flex-wrap justify-center gap-1.5">
                  {t.hub.steps.map((step) => (
                    <li key={step} className="text-label-s rounded-full bg-ink-950/40 px-2.5 py-1 text-paper-50">
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 lg:contents">
                {t.outputs.map((o, i) => (
                  <FlowNode
                    key={o.title}
                    tone="output"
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
              <div className="flex flex-col gap-3 border-t border-ink-700 pt-6">
                <h3 className="text-h4 text-paper-50">{f.title}</h3>
                <p className="text-body-m text-ink-300">{f.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
