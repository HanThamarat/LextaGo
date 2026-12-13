import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

/** Typed, validated environment. Import this instead of reading process.env directly. */
export const env = {
  port: Number(process.env.PORT ?? 3000),
  corsOrigins: (process.env.CORS_ORIGINS ?? "http://localhost:3001").split(","),
  /** Postgres owned by the lextago-cms stack, reached on localhost:5432 (host.docker.internal from Docker). */
  databaseUrl: required("DATABASE_URL"),
  /** Public base URL of the CMS API — prefixes covers stored locally by the CMS (dev). R2 covers are absolute. */
  cmsUrl: (process.env.CMS_PUBLIC_URL ?? "http://localhost:4000").replace(/\/$/, ""),
  /** Public URL of the CMS admin — the "Open Leads & Briefs" button in the mail points here. */
  cmsAdminUrl: (process.env.CMS_ADMIN_URL ?? "http://localhost:4001").replace(/\/$/, ""),
  /** Outgoing mail — use the same SMTP as the CMS. No SMTP_HOST → mails are only printed to the console (dev). */
  smtp: process.env.SMTP_HOST
    ? {
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT ?? 587),
        secure: process.env.SMTP_SECURE === "true",
        user: process.env.SMTP_USER || null,
        pass: process.env.SMTP_PASS || null,
        from: required("MAIL_FROM"),
      }
    : null,
  dbLogging: process.env.DB_LOGGING === "true",
} as const;
