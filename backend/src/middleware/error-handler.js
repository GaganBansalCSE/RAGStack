import { logger } from "../utils/logger.js";

export const notFoundHandler = (_req, res) => {
  res.status(404).json({ error: { message: "Route not found", code: "NOT_FOUND" } });
};

export const errorHandler = (err, req, res, _next) => {
  const status = err.status || 500;
  logger.error("Unhandled error", { requestId: req.requestId, error: err.message, stack: err.stack });
  res.status(status).json({
    error: {
      message: status >= 500 ? "Internal server error" : err.message,
      code: err.code || "INTERNAL_ERROR",
      requestId: req.requestId
    }
  });
};
