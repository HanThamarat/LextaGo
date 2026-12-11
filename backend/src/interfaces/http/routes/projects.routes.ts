import { Router } from "express";
import type { ProjectController } from "../controllers/ProjectController";

export function projectsRoutes(controller: ProjectController) {
  const router = Router();
  router.get("/", controller.list); // public
  return router;
}
