import { useState } from "react";
import { uploadDocument } from "../services/api";

export const useUpload = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const upload = async (file) => {
    setLoading(true);
    setError("");
    try {
      const response = await uploadDocument(file);
      onSuccess?.(response);
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return { upload, loading, error, setError };
};
