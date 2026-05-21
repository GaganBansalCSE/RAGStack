import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 text-center">
      <p className="mb-3 text-sm uppercase tracking-wider text-slate-500">Context-Aware AI Document Assistant</p>
      <h1 className="text-4xl font-bold md:text-6xl">Chat with Your Documents</h1>
      <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-zinc-300">Upload PDFs, run semantic search, and get grounded AI answers with source attribution.</p>
      <Link to="/dashboard" className="mt-8 inline-flex rounded-xl bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-500">Start Querying</Link>
    </section>
  );
}
