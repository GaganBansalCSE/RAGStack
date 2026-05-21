import { useState } from "react";
import { queryDocuments } from "../services/api";

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ask = async ({ question, documentIds = [], topK = 5 }) => {
    const user = { role: "user", content: question };
    setMessages((prev) => [...prev, user]);
    setLoading(true);
    setError("");

    try {
      const result = await queryDocuments({ question, documentIds, topK });
      const assistant = {
        role: "assistant",
        content: result.answer,
        sources: result.sources || []
      };
      setMessages((prev) => [...prev, assistant]);
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Query failed");
    } finally {
      setLoading(false);
    }
  };

  return { messages, ask, loading, error, setError };
};
