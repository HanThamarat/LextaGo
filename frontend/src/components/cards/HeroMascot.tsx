"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useCallback, useState } from "react";
import { PointerParallax } from "@/components/motion/PointerParallax";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

// three.js is heavy: load it after first paint, client only.
const GogoCanvas = dynamic(() => import("./GogoCanvas"), { ssr: false });

/**
 * Hero visual: Gogo, the brand mascot, as a real 3D model (public/models/gogo.glb).
 * The Figma render is the poster: it paints instantly, then cross-fades to the live model
 * (turns and looks toward the cursor, waves, bobs). Reduced motion gets a still 3D pose.
 * The single lime chip is the hero's one lime focal point.
 */
export function HeroMascot({ alt, className }: { alt: string; className?: string }) {
  const reduced = useReducedMotion() ?? false;
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  return (
    <Reveal scale={0.94} className={cn("relative mx-auto w-full max-w-[520px] lg:-ml-[10%] lg:w-[125%] lg:max-w-none", className)}>
      <PointerParallax shift={14} className="relative">
        <div role="img" aria-label={alt} className="relative aspect-square w-full">
          <Image
            src="/images/gogo-hero.jpg"
            alt=""
            width={1410}
            height={1410}
            priority
            sizes="(min-width: 1024px) 650px, (min-width: 640px) 520px, 100vw"
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-[600ms] [mask-image:radial-gradient(closest-side,#000_62%,transparent_100%)]",
              ready ? "opacity-0" : "opacity-100",
            )}
          />
          <div className={cn("absolute inset-0 transition-opacity duration-[600ms]", ready ? "opacity-100" : "opacity-0")}>
            <GogoCanvas animated={!reduced} onReady={onReady} />
          </div>
        </div>
        <span
          aria-hidden
          className="absolute bottom-[16%] left-[12%] rounded-full bg-lime-400 px-4 py-2 text-mono-tag text-on-lime"
        >
          {"<Lextago go={true} />"}
        </span>
      </PointerParallax>
    </Reveal>
  );
}
