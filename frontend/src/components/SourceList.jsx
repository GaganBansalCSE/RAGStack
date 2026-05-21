export default function SourceList({ sources = [] }) {
  if (!sources.length) return null;
  return (
    <ul className="mt-3 space-y-1 text-xs text-slate-500 dark:text-zinc-400">
      {sources.map((src) => (
        <li key={src.id} className="rounded-md bg-zinc-100 px-2 py-1 dark:bg-slate-800">
          {src.source || src.documentId} • page {src.page ?? "-"} • chunk {src.chunkIndex ?? "-"} • score {Number(src.score || 0).toFixed(3)}
        </li>
      ))}
    </ul>
  );
}
