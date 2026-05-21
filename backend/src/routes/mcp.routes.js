import { Router } from "express";
import { mcpHandler } from "../controllers/mcp.controller.js";
import { validate } from "../middleware/validate.js";
import { mcpSchema } from "../schemas/request.schemas.js";

const router = Router();
router.post("/mcp", validate(mcpSchema), mcpHandler);

export default router;
