import { uploadPdfToCloudinary } from "../services/cloudinary.service.js";
import { parsePdf } from "../services/pdf.service.js";
import { splitIntoChunks } from "../services/chunking.service.js";
import { embedDocuments } from "../services/embedding.service.js";
import { upsertVectors } from "../services/vector.service.js";
import { registerDocument } from "../services/document-registry.service.js";
import { ok } from "../utils/response.js";
import { newId } from "../utils/ids.js";

export const uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) {
      const err = new Error("PDF file is required");
      err.status = 400;
      throw err;
    }

    const documentId = newId("doc");
    const cloudinaryResult = await uploadPdfToCloudinary({
      buffer: req.file.buffer,
      filename: `${documentId}.pdf`
    });

    const parsed = await parsePdf(req.file.buffer);
    const chunks = await splitIntoChunks({ text: parsed.text });
    const embeddings = await embedDocuments(chunks.map((c) => c.content));

    const vectors = chunks.map((chunk, index) => ({
      id: `${documentId}_${chunk.chunkIndex}`,
      values: embeddings[index],
      metadata: {
        documentId,
        source: req.file.originalname,
        page: Math.min(parsed.numPages, Math.max(1, Math.floor((chunk.chunkIndex / chunks.length) * parsed.numPages) + 1)),
        chunkIndex: chunk.chunkIndex,
        text: chunk.content
      }
    }));

    await upsertVectors(vectors);
    await registerDocument({
      documentId,
      filename: req.file.originalname,
      cloudinaryPublicId: cloudinaryResult.public_id,
      createdAt: new Date().toISOString(),
      chunkCount: chunks.length
    });

    return ok(res, {
      message: "Document uploaded and indexed",
      documentId,
      chunkCount: chunks.length,
      source: req.file.originalname
    }, 201);
  } catch (error) {
    return next(error);
  }
};
