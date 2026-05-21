import { Router } from "express";
import { deleteDocument, getDocuments } from "../controllers/document.controller.js";
import { deleteDocumentSchema } from "../schemas/request.schemas.js";
import { validate } from "../middleware/validate.js";

const router = Router();
router.get("/documents", getDocuments);
router.delete("/documents/:documentId", validate(deleteDocumentSchema), deleteDocument);

export default router;
