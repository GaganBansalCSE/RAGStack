import { useState } from "react";
import Loader from "./Loader";
import ErrorBanner from "./ErrorBanner";
import SourceList from "./SourceList";

export default function ChatWindow({ messages, onAsk, loading, error, clearError, docs }) {
  const [question, setQuestion] = useState("");
  const [selectedDocs, setSelectedDocs] = useState([]);

  const submit = (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    onAsk({ question: question.trim(), documentIds: selectedDocs });
    setQuestion("");
  };

  const toggleDoc = (id) => {
    setSelectedDocs((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
  };

  return (
    <section className="flex min-h-[70vh] flex-col rounded-2xl border border-zinc-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap gap-2">
        {docs.map((doc) => (
          <button
            key={doc.documentId}
            onClick={() => toggleDoc(doc.documentId)}
            className={`rounded-full border px-3 py-1 text-xs ${selectedDocs.includes(doc.documentId) ? "border-brand-600 bg-brand-600 text-white" : "border-zinc-300"}`}
          >
            {doc.filename}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((m, i) => (
          <article key={i} className={`max-w-3xl rounded-xl px-4 py-3 text-sm ${m.role === "user" ? "ml-auto bg-slate-900 text-white dark:bg-zinc-100 dark:text-slate-900" : "bg-zinc-100 dark:bg-slate-800"}`}>
            <p>{m.content}</p>
            {m.role === "assistant" ? <SourceList sources={m.sources} /> : null}
          </article>
        ))}
        {loading ? <Loader text="Thinking with context..." /> : null}
      </div>

      <ErrorBanner message={error} onClose={clearError} />
      <form onSubmit={submit} className="mt-4 flex gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about your documents..."
          className="flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm outline-none focus:border-brand-600 dark:border-slate-700 dark:bg-slate-950"
        />
        <button disabled={loading} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50">Send</button>
      </form>
    </section>
  );
}
