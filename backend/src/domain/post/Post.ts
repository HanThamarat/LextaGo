/** Mirrors lextago-cms/backend (subset) — the CMS owns the schema; keep both in sync. */
export const POST_STATUSES = ["draft", "published"] as const;
export type StoredPostStatus = (typeof POST_STATUSES)[number];

export const POST_CATEGORIES = ["case-study", "guide", "fastwork", "ux-ui", "engineering"] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];

export const POST_LIMITS = { title: 150, excerpt: 300, slug: 80 } as const;
export const WORDS_PER_MINUTE = 200;

/** TipTap / ProseMirror document — already sanitized by the CMS on save. */
export interface PostBody {
  type: "doc";
  content: PostNode[];
}
export interface PostNode {
  type: string;
  attrs?: Record<string, string | number | boolean | null>;
  content?: PostNode[];
  marks?: { type: string; attrs?: Record<string, string> }[];
  text?: string;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: PostBody;
  category: PostCategory;
  tags: string[];
  coverUrl: string | null;
  status: StoredPostStatus;
  publishedAt: Date | null;
  wordCount: number;
  showFastworkCta: boolean;
  featured: boolean;
  projectId: string | null;
  authorId: string | null;
  authorName: string;
  createdAt: Date;
  updatedAt: Date;
}

export type PostSummary = Omit<Post, "body">;

export const isPostCategory = (v: unknown): v is PostCategory =>
  typeof v === "string" && (POST_CATEGORIES as readonly string[]).includes(v);

export const readMinutes = (wordCount: number): number => Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
