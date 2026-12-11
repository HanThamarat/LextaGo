import { Router } from "express";
import type { PostController } from "../controllers/PostController";

export function postsRoutes(controller: PostController) {
  const router = Router();
  router.get("/", controller.list); // public
  router.get("/:slug", controller.get); // public
  return router;
}
