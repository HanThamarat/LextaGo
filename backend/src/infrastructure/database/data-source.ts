import { DataSource } from "typeorm";
import { env } from "../../config/env";
import { LeadSchema } from "./schemas/LeadSchema";
import { ClientSchema } from "./schemas/ClientSchema";
import { NotificationSettingsSchema } from "./schemas/NotificationSettingsSchema";
import { PostSchema } from "./schemas/PostSchema";
import { ProjectSchema } from "./schemas/ProjectSchema";

/**
 * TypeORM DataSource for the shared Postgres of the lextago-cms stack (localhost:5432).
 * The CMS backend owns the schema and its migrations — this service never migrates or synchronizes,
 * it only reads/writes through the entity schemas listed here.
 */
export const AppDataSource = new DataSource({
  type: "postgres",
  url: env.databaseUrl,
  entities: [LeadSchema, NotificationSettingsSchema, ProjectSchema, ClientSchema, PostSchema],
  synchronize: false,
  migrationsRun: false,
  logging: env.dbLogging,
});
