import type { Project } from "./Project";

/** Port — the landing site only reads projects; the CMS writes them. */
export interface ProjectRepository {
  /** Published + featured projects, ordered by `sortOrder`. */
  findFeaturedPublished(): Promise<Project[]>;
}
