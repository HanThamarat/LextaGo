"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/** [lat, lng]. Bangkok is the hub; arcs fan out to the other cities. */
const HUB: [number, number] = [13.7563, 100.5018];
const CITIES: [number, number][] = [
  [1.3521, 103.8198], // Singapore
  [35.6762, 139.6503], // Tokyo
  [-33.8688, 151.2093], // Sydney
  [25.2048, 55.2708], // Dubai
  [51.5072, -0.1276], // London
  [40.7128, -74.006], // New York
];

// WebGL wants 0–1 RGB, so these mirror theme tokens: lime-400 · indigo-300 · ink-700 · indigo-500.
const LIME: [number, number, number] = [0.839, 1, 0.29];
const INDIGO: [number, number, number] = [0.663, 0.631, 1];
const LAND: [number, number, number] = [0.17, 0.18, 0.25];
const GLOW: [number, number, number] = [0.357, 0.294, 1];

/** Real-world dotted Earth (cobe) — slowly rotating, with Lextago's Bangkok hub and routes to world cities. */
export function Globe({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let phi = 4.2; // starts facing Asia
    let raf = 0;
    let visible = true;

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      width: canvas.offsetWidth * 2,
      height: canvas.offsetHeight * 2,
      phi,
      theta: 0.25,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 16000,
      mapBrightness: 7,
      baseColor: LAND,
      markerColor: LIME,
      glowColor: GLOW,
      markerElevation: 0.02,
      markers: [{ location: HUB, size: 0.07 }, ...CITIES.map((location) => ({ location, size: 0.035 }))],
      arcs: CITIES.map((to) => ({ from: HUB, to })),
      arcColor: INDIGO,
      arcWidth: 0.5,
      arcHeight: 0.3,
    });

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const tick = () => {
      if (visible && !reduce) {
        phi += 0.004;
        globe.update({ phi });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      globe.destroy();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none aspect-square", className)} />;
}
