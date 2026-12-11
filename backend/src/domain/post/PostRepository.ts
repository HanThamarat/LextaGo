import type { Post, PostCategory, PostSummary } from "./Post";

/** Port — the landing site only reads posts; the CMS writes them. "Live" = published with a date in the past. */
export interface PostRepository {
  /** Live posts, newest first, without bodies. */
  findLive(filter?: { category?: PostCategory; limit?: number }): Promise<PostSummary[]>;
  /** One live post with its body. */
  findLiveBySlug(slug: string): Promise<Post | null>;
}
