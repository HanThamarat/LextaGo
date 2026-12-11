import {
  siDocker,
  siFlutter,
  siGo,
  siMongodb,
  siMqtt,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siRabbitmq,
  siReact,
} from "simple-icons";
import type { TechName } from "@/data/home";
import { cn } from "@/lib/cn";

const paths: Partial<Record<TechName, string>> = {
  React: siReact.path,
  "Next.js": siNextdotjs.path,
  "Node.js": siNodedotjs.path,
  Go: siGo.path,
  Flutter: siFlutter.path,
  // React Native's official mark is the React atom.
  "React Native": siReact.path,
  PostgreSQL: siPostgresql.path,
  MongoDB: siMongodb.path,
  MQTT: siMqtt.path,
  RabbitMQ: siRabbitmq.path,
  Docker: siDocker.path,
};

/** Monochrome brand glyph (simple-icons) in currentColor. AWS isn't in simple-icons → generic cloud. */
export function TechIcon({ name, size = 18, className }: { name: TechName; size?: number; className?: string }) {
  const path = paths[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("shrink-0", className)}
      {...(path
        ? { fill: "currentColor" }
        : { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" })}
    >
      {path ? <path d={path} /> : <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5Z" />}
    </svg>
  );
}
