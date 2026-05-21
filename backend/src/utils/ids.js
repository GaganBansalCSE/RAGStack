import crypto from "node:crypto";

export const newId = (prefix = "id") => `${prefix}_${crypto.randomUUID()}`;
