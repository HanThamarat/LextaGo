/** Client-safe post types + helpers (no server-only imports). Data fetching lives in `lib/posts.ts`. */
export const POST_CATEGORIES = ["case-study", "guide", "fastwork", "ux-ui", "engineering"] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];

/** TipTap / ProseMirror JSON — sanitized by the CMS on save. */
export interface PostNode {
  type: string;
  attrs?: Record<string, string | number | boolean | null>;
  content?: PostNode[];
  marks?: { type: string; attrs?: Record<string, string> }[];
  text?: string;
}

/** Shape of `GET /api/posts` (published, date reached). */
export interface CmsPostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  tags: string[];
  coverUrl: string | null;
  publishedAt: string;
  readMinutes: number;
  authorName: string;
  featured: boolean;
}
/** Shape of `GET /api/posts/:slug`. */
export interface CmsPost extends CmsPostSummary {
  body: { type: "doc"; content: PostNode[] };
  showFastworkCta: boolean;
}

export const formatPostDate = (iso: string, htmlLang: string) =>
  new Intl.DateTimeFormat(htmlLang, { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Bangkok" }).format(new Date(iso));
