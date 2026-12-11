import { isPostCategory, readMinutes, type Post, type PostBody, type PostNode, type PostSummary } from "../../domain/post/Post";
import type { PostRepository } from "../../domain/post/PostRepository";
import { AppError } from "../../shared/errors/AppError";

/** What the landing page may see of a post — no status / ids of authors / timestamps other than the publish date. */
export interface PublicPostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: Post["category"];
  tags: string[];
  coverUrl: string | null;
  publishedAt: string;
  readMinutes: number;
  authorName: string;
  featured: boolean;
}
export interface PublicPost extends PublicPostSummary {
  body: PostBody;
  showFastworkCta: boolean;
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Reads for the public Blog (`/api/posts`): only published posts whose date has passed. */
export class PublicPosts {
  /** `uploadsBaseUrl`: where the CMS serves locally-stored images (`/api/uploads/...`). R2 URLs are already absolute. */
  constructor(
    private readonly posts: PostRepository,
    private readonly uploadsBaseUrl: string,
  ) {}

  async list(query: { category?: unknown; limit?: unknown } = {}): Promise<PublicPostSummary[]> {
    const limit = Number(query.limit);
    const rows = await this.posts.findLive({
      category: isPostCategory(query.category) ? query.category : undefined,
      limit: Number.isInteger(limit) && limit > 0 ? Math.min(limit, 50) : undefined,
    });
    return rows.map((p) => this.summary(p));
  }

  async get(slug: string): Promise<PublicPost> {
    const post = SLUG_RE.test(slug) ? await this.posts.findLiveBySlug(slug) : null;
    if (!post) throw new AppError("Post not found", 404);
    return { ...this.summary(post), body: this.absolutize(post.body), showFastworkCta: post.showFastworkCta };
  }

  private url(value: string | null): string | null {
    return value && !/^https?:\/\//.test(value) ? this.uploadsBaseUrl + value : value;
  }

  private summary(p: PostSummary): PublicPostSummary {
    return {
      id: p.id,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      category: p.category,
      tags: p.tags,
      coverUrl: this.url(p.coverUrl),
      publishedAt: (p.publishedAt ?? p.createdAt).toISOString(),
      readMinutes: readMinutes(p.wordCount),
      authorName: p.authorName,
      featured: p.featured,
    };
  }

  /** Locally stored body images → absolute CMS URLs. */
  private absolutize(body: PostBody): PostBody {
    const walk = (node: PostNode): PostNode => ({
      ...node,
      ...(node.type === "image" && typeof node.attrs?.src === "string"
        ? { attrs: { ...node.attrs, src: this.url(node.attrs.src) } }
        : {}),
      ...(node.content ? { content: node.content.map(walk) } : {}),
    });
    return { type: "doc", content: body.content.map(walk) };
  }
}
