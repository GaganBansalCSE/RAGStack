import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <button onClick={onToggle} className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900">
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
