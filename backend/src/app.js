import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import { requestContext } from "./middleware/request-context.js";
import { notFoundHandler, errorHandler } from "./middleware/error-handler.js";
import healthRoutes from "./routes/health.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import queryRoutes from "./routes/query.routes.js";
import documentRoutes from "./routes/document.routes.js";
import mcpRoutes from "./routes/mcp.routes.js";

export const createApp = () => {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json({ limit: "2mb" }));
  app.use(requestContext);
  app.use(morgan("combined"));
  app.use(rateLimit({ windowMs: 60 * 1000, max: 120 }));

  app.use("/api", healthRoutes);
  app.use("/api", uploadRoutes);
  app.use("/api", queryRoutes);
  app.use("/api", documentRoutes);
  app.use("/api", mcpRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
};
