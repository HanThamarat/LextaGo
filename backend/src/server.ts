import { env } from "./config/env";
import { buildContainer } from "./container";
import { AppDataSource } from "./infrastructure/database/data-source";
import { createApp } from "./interfaces/http/app";

async function start() {
  try {
    await AppDataSource.initialize(); // also runs pending migrations
    const app = createApp(buildContainer(AppDataSource));
    app.listen(env.port, () => {
      console.log(`Server is running on port: ${env.port}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
    process.exit(1);
  }
}

start();
