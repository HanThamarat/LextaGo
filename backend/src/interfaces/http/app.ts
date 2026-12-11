import cors from "cors";
import express from "express";
import { env } from "../../config/env";
import type { Container } from "../../container";
import { errorHandler, notFound } from "./middlewares/errorHandler";
import { apiRoutes } from "./routes";

export function createApp(container: Container) {
  const app = express();
  app.use(cors({ origin: env.corsOrigins }));
  app.use(express.json({ limit: "20kb" }));
  app.use("/api", apiRoutes(container));
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
