import { deleteVectorsByDocument } from "../services/vector.service.js";
import { deleteFromCloudinary } from "../services/cloudinary.service.js";
import { listDocuments, removeDocument } from "../services/document-registry.service.js";
import { ok } from "../utils/response.js";

export const getDocuments = async (_req, res, next) => {
  try {
    const docs = await listDocuments();
    return ok(res, { documents: docs });
  } catch (error) {
    return next(error);
  }
};

export const deleteDocument = async (req, res, next) => {
  try {
    const { documentId } = req.validated.params;
    const removed = await removeDocument(documentId);
    if (!removed) {
      const err = new Error("Document not found");
      err.status = 404;
      throw err;
    }

    await Promise.all([
      deleteVectorsByDocument(documentId),
      removed.cloudinaryPublicId ? deleteFromCloudinary(removed.cloudinaryPublicId) : Promise.resolve()
    ]);

    return ok(res, { message: "Document deleted", documentId });
  } catch (error) {
    return next(error);
  }
};
