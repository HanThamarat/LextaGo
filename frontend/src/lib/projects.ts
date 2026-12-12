import { cacheLife } from "next/cache";
import { CMS_UNAVAILABLE } from "@/lib/cmsCache";
import { API_INTERNAL_URL } from "@/lib/site";
import type { Accent } from "@/data/home";
import type { Locale } from "@/i18n/config";

type Localized = Record<Locale, string>;

/** Shape of `GET /api/projects` (published + featured in the CMS). */
export interface CmsProject {
  id: string;
  slug: string;
  title: string;
  subtitle: Localized;
  category: Localized;
  summary: Localized;
  tags: string[];
  link: string | null;
  coverUrl: string | null;
  accent: Accent;
}

/** `th` / `ru` may be "" in the CMS — fall back to English. */
export const localized = (text: Localized, locale: Locale) => text[locale] || text.en;

/**
 * Projects the CMS marks "Feature on homepage". `null` = the API was unreachable
 * (the caller falls back to the bundled copy) — cached only briefly so it recovers fast.
 */
export async function getFeaturedProjects(): Promise<CmsProject[] | null> {
  "use cache";
  try {
    const res = await fetch(`${API_INTERNAL_URL}/api/projects`);
    if (!res.ok) throw new Error(`GET /api/projects → ${res.status}`);
    const { projects } = (await res.json()) as { projects: CmsProject[] };
    cacheLife("minutes");
    return projects;
  } catch (error) {
    console.error("[projects] could not load from the CMS:", error);
    cacheLife(CMS_UNAVAILABLE);
    return null;
  }
}
