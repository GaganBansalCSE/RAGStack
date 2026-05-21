import { Pinecone } from "@pinecone-database/pinecone";
import { env } from "./env.js";

const pinecone = new Pinecone({ apiKey: env.pineconeApiKey });

export const getPineconeIndex = () => pinecone.index(env.pineconeIndex).namespace(env.pineconeNamespace);
