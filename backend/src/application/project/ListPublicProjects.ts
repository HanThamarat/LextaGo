import type { ProjectAccent } from "../../domain/project/Project";
import type { ProjectRepository } from "../../domain/project/ProjectRepository";
import type { Localized } from "../../domain/shared/Localized";

/** What the landing page may see — no status / ordering / timestamps. */
export interface PublicProject {
  id: string;
  slug: string;
  title: string;
  subtitle: Localized;
  category: Localized;
  summary: Localized;
  tags: string[];
  link: string | null;
  coverUrl: string | null;
  accent: ProjectAccent;
}

/** "Let the work speak" — published projects the CMS marked "Feature on homepage". */
export class ListPublicProjects {
  /** `uploadsBaseUrl`: where the CMS serves locally-stored covers (`/api/uploads/...`). R2 covers are already absolute. */
  constructor(
    private readonly projects: ProjectRepository,
    private readonly uploadsBaseUrl: string,
  ) {}

  async execute(): Promise<PublicProject[]> {
    const rows = await this.projects.findFeaturedPublished();
    return rows.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      subtitle: p.subtitle,
      category: p.category,
      summary: p.summary,
      tags: p.tags,
      link: p.link,
      coverUrl: p.coverUrl && !/^https?:\/\//.test(p.coverUrl) ? this.uploadsBaseUrl + p.coverUrl : p.coverUrl,
      accent: p.accent,
    }));
  }
}
