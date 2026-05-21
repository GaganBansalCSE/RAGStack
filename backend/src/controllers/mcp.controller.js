import { answerWithContext } from "../services/rag.service.js";

const tools = {
  query_docs: async (input) => {
    const question = input?.question;
    if (!question || typeof question !== "string") {
      const err = new Error("input.question is required");
      err.status = 400;
      throw err;
    }

    return answerWithContext({
      question,
      topK: Number(input?.topK || 5),
      documentIds: Array.isArray(input?.documentIds) ? input.documentIds : []
    });
  }
};

export const mcpHandler = async (req, res, next) => {
  try {
    const { id = null, tool, input } = req.validated.body;
    if (!tools[tool]) {
      return res.status(400).json({ id, error: { code: "UNKNOWN_TOOL", message: `Unsupported tool: ${tool}` } });
    }

    const result = await tools[tool](input || {});
    return res.json({ id, result });
  } catch (error) {
    return next(error);
  }
};
