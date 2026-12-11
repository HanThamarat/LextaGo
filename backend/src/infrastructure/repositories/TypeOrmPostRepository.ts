import type { DataSource, Repository } from "typeorm";
import type { Post, PostCategory, PostSummary } from "../../domain/post/Post";
import type { PostRepository } from "../../domain/post/PostRepository";
import { PostSchema } from "../database/schemas/PostSchema";

const LIVE = `post.status = 'published' AND post.published_at <= now()`;

export class TypeOrmPostRepository implements PostRepository {
  private readonly repo: Repository<Post>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(PostSchema);
  }

  findLive(filter: { category?: PostCategory; limit?: number } = {}): Promise<PostSummary[]> {
    const qb = this.repo.createQueryBuilder("post").where(LIVE);
    if (filter.category) qb.andWhere("post.category = :category", { category: filter.category });
    qb.orderBy("post.published_at", "DESC").addOrderBy("post.created_at", "DESC");
    if (filter.limit) qb.limit(filter.limit);
    return qb.getMany();
  }

  findLiveBySlug(slug: string): Promise<Post | null> {
    return this.repo
      .createQueryBuilder("post")
      .addSelect("post.body")
      .where(LIVE)
      .andWhere("post.slug = :slug", { slug })
      .getOne();
  }
}
