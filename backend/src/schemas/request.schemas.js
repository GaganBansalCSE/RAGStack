import { z } from "zod";

export const querySchema = z.object({
  body: z.object({
    question: z.string().min(3),
    topK: z.number().int().min(1).max(20).optional().default(5),
    documentIds: z.array(z.string()).optional().default([])
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const deleteDocumentSchema = z.object({
  body: z.object({}).optional(),
  params: z.object({ documentId: z.string().min(1) }),
  query: z.object({}).optional()
});

export const mcpSchema = z.object({
  body: z.object({
    id: z.union([z.string(), z.number()]).optional(),
    tool: z.string().min(1),
    input: z.record(z.any()).default({})
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
