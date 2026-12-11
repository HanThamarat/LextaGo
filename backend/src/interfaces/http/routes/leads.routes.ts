import { Router } from "express";
import type { LeadController } from "../controllers/LeadController";

export function leadsRoutes(controller: LeadController) {
  const router = Router();
  router.post("/", controller.create);
  return router;
}
