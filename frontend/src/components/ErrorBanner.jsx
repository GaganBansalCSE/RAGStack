export default function ErrorBanner({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="mb-3 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
      <div className="flex items-center justify-between gap-3">
        <span>{message}</span>
        <button onClick={onClose} className="text-xs underline">Dismiss</button>
      </div>
    </div>
  );
}
