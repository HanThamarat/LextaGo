import type { Request, Response } from "express";
import type { ListPublicProjects } from "../../../application/project/ListPublicProjects";

export class ProjectController {
  constructor(private readonly listPublic: ListPublicProjects) {}

  /** GET /api/projects — public */
  list = async (_req: Request, res: Response) => {
    res.json({ projects: await this.listPublic.execute() });
  };
}
