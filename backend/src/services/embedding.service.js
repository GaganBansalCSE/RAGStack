import { embeddingClient } from "../config/openai.js";

export const embedDocuments = async (texts) => embeddingClient.embedDocuments(texts);
export const embedQuery = async (text) => embeddingClient.embedQuery(text);
