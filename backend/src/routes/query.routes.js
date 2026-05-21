import { Router } from "express";
import { queryDocuments } from "../controllers/query.controller.js";
import { validate } from "../middleware/validate.js";
import { querySchema } from "../schemas/request.schemas.js";

const router = Router();
router.post("/query", validate(querySchema), queryDocuments);

export default router;
