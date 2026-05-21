import { useState } from "react";
import Loader from "./Loader";
import ErrorBanner from "./ErrorBanner";

export default function UploadPanel({ docs, onUpload, onDelete, loading, error, clearError, refreshing }) {
  const [file, setFile] = useState(null);

  return (
    <aside className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-semibold">Upload PDF</h2>
      <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} className="block w-full text-sm" />
      <button
        disabled={!file || loading}
        onClick={() => file && onUpload(file)}
        className="w-full rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        Upload
      </button>
      {loading ? <Loader text="Indexing document..." /> : null}
      <ErrorBanner message={error} onClose={clearError} />

      <div className="space-y-2">
        <h3 className="text-sm font-medium">Documents</h3>
        {refreshing ? <Loader text="Refreshing documents..." /> : null}
        {docs.map((doc) => (
          <div key={doc.documentId} className="flex items-center justify-between rounded-lg border border-zinc-200 px-2 py-1 text-xs dark:border-slate-700">
            <div>
              <p className="font-medium">{doc.filename}</p>
              <p className="text-slate-500">{doc.chunkCount} chunks</p>
            </div>
            <button onClick={() => onDelete(doc.documentId)} className="text-red-600 hover:underline">Delete</button>
          </div>
        ))}
      </div>
    </aside>
  );
}
