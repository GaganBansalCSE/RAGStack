import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const estimateTokens = (text) => Math.ceil(text.length / 4);

export const splitIntoChunks = async ({ text, minTokens = 500, maxTokens = 900, overlapTokens = 120 }) => {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: maxTokens * 4,
    chunkOverlap: overlapTokens * 4,
    separators: ["\n\n", "\n", ". ", " "]
  });

  const docs = await splitter.createDocuments([text]);
  const filtered = docs
    .map((doc) => doc.pageContent.trim())
    .filter(Boolean)
    .filter((chunk) => estimateTokens(chunk) >= minTokens || docs.length === 1);

  return filtered.map((content, index) => ({
    id: `chunk_${index}`,
    content,
    tokenEstimate: estimateTokens(content),
    chunkIndex: index
  }));
};
