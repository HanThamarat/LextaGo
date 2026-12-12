import { cacheLife } from "next/cache";
import { CMS_UNAVAILABLE } from "@/lib/cmsCache";
import { API_INTERNAL_URL } from "@/lib/site";
import type { CmsPost, CmsPostSummary } from "@/lib/postTypes";

export { formatPostDate } from "@/lib/postTypes";

/** Live posts, newest first. `null` = the API was unreachable (cached only briefly so it recovers fast). */
export async function getPosts(): Promise<CmsPostSummary[] | null> {
  "use cache";
  try {
    const res = await fetch(`${API_INTERNAL_URL}/api/posts`);
    if (!res.ok) throw new Error(`GET /api/posts → ${res.status}`);
    const { posts } = (await res.json()) as { posts: CmsPostSummary[] };
    cacheLife("minutes");
    return posts;
  } catch (error) {
    console.error("[posts] could not load from the CMS:", error);
    cacheLife(CMS_UNAVAILABLE);
    return null;
  }
}

/** One live post with its body; `null` = not found or the API is down. */
export async function getPost(slug: string): Promise<CmsPost | null> {
  "use cache";
  try {
    const res = await fetch(`${API_INTERNAL_URL}/api/posts/${encodeURIComponent(slug)}`);
    if (res.status === 404) {
      cacheLife(CMS_UNAVAILABLE);
      return null;
    }
    if (!res.ok) throw new Error(`GET /api/posts/${slug} → ${res.status}`);
    const { post } = (await res.json()) as { post: CmsPost };
    cacheLife("minutes");
    return post;
  } catch (error) {
    console.error("[posts] could not load post:", error);
    cacheLife(CMS_UNAVAILABLE);
    return null;
  }
}
