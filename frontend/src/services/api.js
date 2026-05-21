import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api"
});

export const uploadDocument = async (file) => {
  const form = new FormData();
  form.append("file", file);
  const { data } = await api.post("/upload", form, { headers: { "Content-Type": "multipart/form-data" } });
  return data;
};

export const queryDocuments = async (payload) => {
  const { data } = await api.post("/query", payload);
  return data;
};

export const fetchDocuments = async () => {
  const { data } = await api.get("/documents");
  return data.documents || [];
};

export const deleteDocument = async (documentId) => {
  const { data } = await api.delete(`/documents/${documentId}`);
  return data;
};

export default api;
