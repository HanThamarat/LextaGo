/**
 * Non-translatable landing-page data (Figma "Home · Desktop 1440", node 4:647).
 * All copy lives in src/i18n/dictionaries/*; arrays here line up by index with
 * the matching dictionary arrays (e.g. services[i] ↔ dict.services.items[i]).
 */
import { CONTACT_EMAIL, FASTWORK_URL } from "@/lib/site";

/** Anchors on the landing page; "/blog" is a route (the Insights link). */
export const navHrefs = ["#services", "#work", "#process", "/blog", "#fastwork"] as const;


export const clientLogos = ["Northwind", "Fleetly", "Kinfolk", "Siam Pay", "Datawave", "Orbit Labs"];

/** Tech stack groups — brand names stay in English; titles/blurbs live in dict.tech.groups (same order). */
export const techNames = [
  "React", "Next.js", "Node.js", "Go", "Flutter", "React Native",
  "PostgreSQL", "MongoDB", "MQTT", "RabbitMQ", "AWS", "Docker",
] as const;
export type TechName = (typeof techNames)[number];
export const techStack: TechName[][] = [
  ["React", "Next.js"],
  ["Node.js", "Go"],
  ["Flutter", "React Native"],
  ["PostgreSQL", "MongoDB", "MQTT", "RabbitMQ"],
  ["AWS", "Docker"],
];

/** Animated mini visual per tech group, same order as techStack / dict.tech.groups. */
export const techVisuals = ["frontend", "backend", "mobile", "data", "cloud"] as const;
export type TechVisualKind = (typeof techVisuals)[number];

export type ServiceKind =
  | "development" | "security" | "site" | "accessibility" | "deployment" | "consultant"
  | "design" | "cloud" | "social" | "marketing" | "application" | "analytics";
/** Bento grid, lined up by index with dict.services.items. `visual` = mock UI only (no text list). */
export const serviceCards: { kind: ServiceKind; span: string; height: string; visual?: boolean }[] = [
  { kind: "development", span: "min-[1300px]:col-span-4", height: "min-[1300px]:h-[300px]" },
  { kind: "security", span: "min-[1300px]:col-span-8", height: "min-[1300px]:h-[300px]" },
  { kind: "site", span: "min-[1300px]:col-span-6", height: "min-[1300px]:h-[400px]", visual: true },
  { kind: "accessibility", span: "min-[1300px]:col-span-3", height: "min-[1300px]:h-[400px]", visual: true },
  { kind: "deployment", span: "min-[1300px]:col-span-3", height: "min-[1300px]:h-[400px]", visual: true },
  { kind: "consultant", span: "min-[1300px]:col-span-4", height: "min-[1300px]:h-[310px]" },
  { kind: "design", span: "min-[1300px]:col-span-4", height: "min-[1300px]:h-[310px]" },
  { kind: "cloud", span: "min-[1300px]:col-span-4", height: "min-[1300px]:h-[310px]" },
  { kind: "social", span: "min-[1300px]:col-span-8", height: "min-[1300px]:h-[400px]" },
  { kind: "marketing", span: "min-[1300px]:col-span-4", height: "min-[1300px]:h-[400px]" },
  { kind: "application", span: "min-[1300px]:col-span-4", height: "min-[1300px]:h-[300px]" },
  { kind: "analytics", span: "min-[1300px]:col-span-8", height: "min-[1300px]:h-[300px]" },
];

export const fastworkPackages = [
  { priceFrom: 4000, featured: true },
  { priceFrom: 4500, featured: false },
  { priceFrom: 1500, featured: false },
];

export type Accent = "indigo" | "coral" | "mint" | "lime";
export const projectAccents: Accent[] = ["indigo", "coral", "mint", "lime"];

export const testimonialAuthor = "Nattaya K.";

export const contactLinks = {
  email: { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  phone: { label: "+66 92 994 3715", href: "tel:+66929943715" },
  map: "https://maps.google.com/?q=Bangkok",
  fastwork: { label: "Fastwork · @webdevelopments", href: FASTWORK_URL },
};

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "GitHub", href: "https://github.com" },
];

/**
 * "Connect to existing systems" flow diagram (desktop). Coordinates are in a 1000×460 viewBox;
 * `y` is each node's vertical centre. Nodes line up by index with dict.connect.sources / outputs.
 */
export const flowViewBox = { w: 1000, h: 460 } as const;
export const flowHub = { x: 410, w: 180, y: 230 } as const;
export const flowNodeWidth = 260;
export const flowSources = [
  { y: 58, icon: "erp" },
  { y: 172, icon: "payments" },
  { y: 288, icon: "database" },
  { y: 402, icon: "api" },
] as const;
export const flowOutputs = [
  { y: 77, icon: "web" },
  { y: 230, icon: "dashboard" },
  { y: 383, icon: "mobile" },
] as const;
/** Icons for dict.connect.features, by index. */
export const flowFeatureIcons = ["api", "plug", "workflow"] as const;
