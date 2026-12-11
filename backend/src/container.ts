import type { DataSource } from "typeorm";
import { ListPublicClients } from "./application/client/ListPublicClients";
import { PublicPosts } from "./application/post/PublicPosts";
import { CreateLead } from "./application/lead/CreateLead";
import { ListPublicProjects } from "./application/project/ListPublicProjects";
import { env } from "./config/env";
import { TypeOrmClientRepository } from "./infrastructure/repositories/TypeOrmClientRepository";
import { TypeOrmLeadRepository } from "./infrastructure/repositories/TypeOrmLeadRepository";
import { TypeOrmPostRepository } from "./infrastructure/repositories/TypeOrmPostRepository";
import { TypeOrmProjectRepository } from "./infrastructure/repositories/TypeOrmProjectRepository";
import { ClientController } from "./interfaces/http/controllers/ClientController";
import { LeadController } from "./interfaces/http/controllers/LeadController";
import { PostController } from "./interfaces/http/controllers/PostController";
import { ProjectController } from "./interfaces/http/controllers/ProjectController";

/** Composition root: the only place that wires infrastructure → use cases → controllers. */
export function buildContainer(dataSource: DataSource) {
  const leadRepository = new TypeOrmLeadRepository(dataSource);

  const projectRepository = new TypeOrmProjectRepository(dataSource);

  const clientRepository = new TypeOrmClientRepository(dataSource);

  const postRepository = new TypeOrmPostRepository(dataSource);

  return {
    dataSource,
    leadController: new LeadController(new CreateLead(leadRepository)),
    clientController: new ClientController(new ListPublicClients(clientRepository, env.cmsUrl)),
    postController: new PostController(new PublicPosts(postRepository, env.cmsUrl)),
    projectController: new ProjectController(new ListPublicProjects(projectRepository, env.cmsUrl)),
  };
}

export type Container = ReturnType<typeof buildContainer>;
