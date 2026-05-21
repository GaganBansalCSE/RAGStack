const items = [
  { title: "RAG", description: "Retrieval-Augmented Generation with LangChain + OpenAI." },
  { title: "Semantic Search", description: "Pinecone vector retrieval with top-k relevant chunks." },
  { title: "Source Attribution", description: "Every answer links back to document chunks and pages." }
];

export default function Features() {
  return (
    <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-16 md:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-zinc-300">{item.description}</p>
        </article>
      ))}
    </section>
  );
}
