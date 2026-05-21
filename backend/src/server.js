import { createApp } from "./app.js";
import { env, validateEnv } from "./config/env.js";
import { logger } from "./utils/logger.js";

const start = async () => {
  try {
    validateEnv();
    const app = createApp();
    app.listen(env.port, () => logger.info("Backend started", { port: env.port, env: env.nodeEnv }));
  } catch (error) {
    logger.error("Failed to start backend", { error: error.message });
    process.exit(1);
  }
};

start();
