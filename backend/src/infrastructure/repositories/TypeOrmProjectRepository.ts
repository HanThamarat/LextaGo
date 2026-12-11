import type { DataSource, Repository } from "typeorm";
import type { Project } from "../../domain/project/Project";
import type { ProjectRepository } from "../../domain/project/ProjectRepository";
import { ProjectSchema } from "../database/schemas/ProjectSchema";

export class TypeOrmProjectRepository implements ProjectRepository {
  private readonly repo: Repository<Project>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(ProjectSchema);
  }

  findFeaturedPublished(): Promise<Project[]> {
    return this.repo.find({
      where: { status: "published", featured: true },
      order: { sortOrder: "ASC", createdAt: "ASC" },
    });
  }
}
