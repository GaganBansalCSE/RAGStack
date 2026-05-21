import { answerWithContext } from "../services/rag.service.js";
import { ok } from "../utils/response.js";

export const queryDocuments = async (req, res, next) => {
  try {
    const { question, topK, documentIds } = req.validated.body;
    const result = await answerWithContext({ question, topK, documentIds });
    return ok(res, result);
  } catch (error) {
    return next(error);
  }
};
