import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { chatModel } from "../config/openai.js";
import { embedQuery } from "./embedding.service.js";
import { similaritySearch } from "./vector.service.js";

const prompt = ChatPromptTemplate.fromTemplate(`You are a helpful document assistant. Use only provided context.

Question: {question}

Context:
{context}

Return a concise answer and avoid hallucinations.`);

export const answerWithContext = async ({ question, topK = 5, documentIds = [] }) => {
  const queryVector = await embedQuery(question);
  const matches = await similaritySearch({ vector: queryVector, topK, documentIds });

  const context = matches
    .map((m, i) => `[${i + 1}] ${m.metadata?.text || ""}`)
    .join("\n\n");

  const chain = prompt.pipe(chatModel).pipe(new StringOutputParser());
  const answer = await chain.invoke({ question, context: context || "No relevant context found." });

  const sources = matches.map((m) => ({
    id: m.id,
    score: m.score,
    documentId: m.metadata?.documentId,
    source: m.metadata?.source,
    page: m.metadata?.page,
    chunkIndex: m.metadata?.chunkIndex
  }));

  return {
    answer,
    sources,
    matches: sources
  };
};
