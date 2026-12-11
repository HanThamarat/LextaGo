/** Mirrors lextago-cms/backend — the CMS owns the schema; keep both in sync. */
import { EntitySchema } from "typeorm";
import { POST_CATEGORIES, POST_LIMITS, POST_STATUSES, type Post } from "../../../domain/post/Post";

/** `body` is jsonb and `select: false` so lists stay light — load it with `addSelect("post.body")`. */
export const PostSchema = new EntitySchema<Post>({
  name: "Post",
  tableName: "posts",
  columns: {
    id: { type: "uuid", primary: true, generated: "uuid" },
    slug: { type: "varchar", length: POST_LIMITS.slug, unique: true },
    title: { type: "varchar", length: POST_LIMITS.title },
    excerpt: { type: "varchar", length: POST_LIMITS.excerpt, default: "" },
    body: { type: "jsonb", select: false },
    category: { type: "enum", enum: POST_CATEGORIES, enumName: "post_category", default: "guide" },
    tags: { type: "text", array: true, default: () => "'{}'" },
    coverUrl: { name: "cover_url", type: "varchar", length: 300, nullable: true },
    status: { type: "enum", enum: POST_STATUSES, enumName: "post_status", default: "draft" },
    publishedAt: { name: "published_at", type: "timestamptz", nullable: true },
    wordCount: { name: "word_count", type: "integer", default: 0 },
    showFastworkCta: { name: "show_fastwork_cta", type: "boolean", default: true },
    featured: { type: "boolean", default: false },
    projectId: { name: "project_id", type: "uuid", nullable: true },
    authorId: { name: "author_id", type: "uuid", nullable: true },
    authorName: { name: "author_name", type: "varchar", length: 120 },
    createdAt: { name: "created_at", type: "timestamptz", createDate: true },
    updatedAt: { name: "updated_at", type: "timestamptz", updateDate: true },
  },
});
