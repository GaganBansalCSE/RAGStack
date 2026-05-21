import dotenv from "dotenv";

dotenv.config();

const required = ["OPENAI_API_KEY", "PINECONE_API_KEY", "PINECONE_INDEX", "CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"];

export const env = {
  port: Number(process.env.PORT || 8080),
  nodeEnv: process.env.NODE_ENV || "development",
  openAIApiKey: process.env.OPENAI_API_KEY,
  openAIModel: process.env.OPENAI_MODEL || "gpt-4o-mini",
  pineconeApiKey: process.env.PINECONE_API_KEY,
  pineconeIndex: process.env.PINECONE_INDEX,
  pineconeNamespace: process.env.PINECONE_NAMESPACE || "ragstack",
  cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME,
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY,
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET,
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
  maxUploadMb: Number(process.env.MAX_UPLOAD_MB || 10)
};

export const validateEnv = () => {
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
};
