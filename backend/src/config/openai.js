import { ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { env } from "./env.js";

const apiKey = process.env.GEMINI_API_KEY;
console.log("Key present?", !!apiKey);

export const embeddingClient = new GoogleGenerativeAIEmbeddings({
  apiKey: env.geminiApiKey,
  model: "embedding-001"
});

export const chatModel = new ChatGoogleGenerativeAI({
  apiKey: env.geminiApiKey,
  model: env.geminiModel,
  temperature: 0.2
});