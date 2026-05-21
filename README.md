# RAGStack

Context-Aware AI Document Assistant with LangChain, OpenAI, Pinecone, Cloudinary, Express, and React.

## Project Structure

- `backend/` - Express API, ingestion/query pipelines, MCP endpoint
- `frontend/` - React + Tailwind landing page and dashboard
- `shared/` - API constants and schemas

## Features

- PDF upload and parsing (`POST /api/upload`)
- Chunking with overlap, OpenAI embeddings, Pinecone storage
- Query flow with semantic retrieval and grounded answer generation (`POST /api/query`)
- Source attribution with similarity scores
- Multi-document filtering and delete support
- MCP JSON-RPC compatible endpoint (`POST /api/mcp`) with `query_docs`
- Light/dark SaaS-style UI with landing page + dashboard

## Environment Variables

Backend (`backend/.env`):

- `OPENAI_API_KEY`
- `PINECONE_API_KEY`
- `PINECONE_INDEX`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- Optional: `PORT`, `OPENAI_MODEL`, `PINECONE_NAMESPACE`, `CORS_ORIGIN`, `MAX_UPLOAD_MB`

Frontend (`frontend/.env`):

- `VITE_API_BASE_URL` (default `http://localhost:8080/api`)

## Run Locally

### 1) Backend

```bash
cd /home/runner/work/RAGStack/RAGStack/backend
cp .env.example .env
npm install
npm run dev
```

### 2) Frontend

```bash
cd /home/runner/work/RAGStack/RAGStack/frontend
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`.

## Validate Flow

- Health: `GET /api/health`
- Upload: `POST /api/upload` with `multipart/form-data` key `file`
- Query: `POST /api/query` with `{ "question": "...", "topK": 5, "documentIds": [] }`
- MCP: `POST /api/mcp` with:

```json
{
  "id": "1",
  "tool": "query_docs",
  "input": { "question": "Summarize the document" }
}
```

## Production Notes

- Build frontend with `npm run build` and serve static assets behind CDN/reverse proxy.
- Run backend with a process manager/container.
- Configure strict CORS, rate limits, and secret management.
