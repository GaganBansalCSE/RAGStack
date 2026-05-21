import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import { env } from "./env.js";

export const embeddingClient = new OpenAIEmbeddings({
  apiKey: env.openAIApiKey,
  model: "text-embedding-3-small"
});

export const chatModel = new ChatOpenAI({
  apiKey: env.openAIApiKey,
  model: env.openAIModel,
  temperature: 0.2
});
