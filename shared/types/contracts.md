# RAGStack API Contracts

## POST /api/query
Request:
- question: string
- topK?: number
- documentIds?: string[]

Response:
- answer: string
- sources: Array<{id, score, documentId, source, page, chunkIndex}>
- matches: same as sources

## POST /api/mcp
Request:
- id?: string | number
- tool: "query_docs"
- input: { question: string, topK?: number, documentIds?: string[] }

Response:
- id: string | number | null
- result: query response
