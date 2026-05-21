import { useEffect, useState } from "react";
import UploadPanel from "../components/UploadPanel";
import ChatWindow from "../components/ChatWindow";
import { useUpload } from "../hooks/useUpload";
import { useChat } from "../hooks/useChat";
import { fetchDocuments, deleteDocument } from "../services/api";

export default function Dashboard() {
  const [docs, setDocs] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const reloadDocs = async () => {
    setRefreshing(true);
    try {
      const data = await fetchDocuments();
      setDocs(data);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    reloadDocs();
  }, []);

  const upload = useUpload({ onSuccess: reloadDocs });
  const chat = useChat();

  const handleDelete = async (documentId) => {
    await deleteDocument(documentId);
    await reloadDocs();
  };

  return (
    <main className="mx-auto grid max-w-7xl gap-4 px-6 py-6 md:grid-cols-[320px,1fr]">
      <UploadPanel
        docs={docs}
        onUpload={upload.upload}
        onDelete={handleDelete}
        loading={upload.loading}
        error={upload.error}
        clearError={() => upload.setError("")}
        refreshing={refreshing}
      />
      <ChatWindow
        docs={docs}
        messages={chat.messages}
        onAsk={chat.ask}
        loading={chat.loading}
        error={chat.error}
        clearError={() => chat.setError("")}
      />
    </main>
  );
}
