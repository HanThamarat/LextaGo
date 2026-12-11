import { Router } from "express";
import type { ClientController } from "../controllers/ClientController";

export function clientsRoutes(controller: ClientController) {
  const router = Router();
  router.get("/", controller.list); // public
  return router;
}
