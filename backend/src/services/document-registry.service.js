import fs from "node:fs/promises";
import path from "node:path";

const registryPath = path.resolve(process.cwd(), "src/data/documents.json");

const safeRead = async () => {
  try {
    const raw = await fs.readFile(registryPath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

const safeWrite = async (docs) => {
  await fs.mkdir(path.dirname(registryPath), { recursive: true });
  await fs.writeFile(registryPath, JSON.stringify(docs, null, 2));
};

export const registerDocument = async (doc) => {
  const docs = await safeRead();
  docs.push(doc);
  await safeWrite(docs);
  return doc;
};

export const listDocuments = async () => safeRead();

export const removeDocument = async (documentId) => {
  const docs = await safeRead();
  const target = docs.find((d) => d.documentId === documentId);
  await safeWrite(docs.filter((d) => d.documentId !== documentId));
  return target;
};
