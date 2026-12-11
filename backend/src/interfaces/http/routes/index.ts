import { Router } from "express";
import type { Container } from "../../../container";
import { clientsRoutes } from "./clients.routes";
import { leadsRoutes } from "./leads.routes";
import { postsRoutes } from "./posts.routes";
import { projectsRoutes } from "./projects.routes";

export function apiRoutes(c: Container) {
  const router = Router();
  router.get("/health", (_req, res) => {
    res.json({ ok: true, db: c.dataSource.isInitialized });
  });
  router.use("/leads", leadsRoutes(c.leadController));
  router.use("/clients", clientsRoutes(c.clientController));
  router.use("/projects", projectsRoutes(c.projectController));
  router.use("/posts", postsRoutes(c.postController));
  return router;
}
