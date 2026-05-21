import { getPineconeIndex } from "../config/pinecone.js";

export const upsertVectors = async (vectors) => {
  const index = getPineconeIndex();
  await index.upsert(vectors);
};

export const similaritySearch = async ({ vector, topK = 5, documentIds = [] }) => {
  const index = getPineconeIndex();
  const filter = documentIds.length ? { documentId: { $in: documentIds } } : undefined;

  const result = await index.query({
    vector,
    topK,
    includeMetadata: true,
    includeValues: false,
    filter
  });

  return result.matches || [];
};

export const deleteVectorsByDocument = async (documentId) => {
  const index = getPineconeIndex();
  await index.deleteMany({ filter: { documentId: { $eq: documentId } } });
};
