import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
      <Link className="text-xl font-semibold" to="/">RAGStack</Link>
      <div className="flex items-center gap-3">
        <Link to="/dashboard" className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white dark:bg-zinc-200 dark:text-slate-900">Start Querying</Link>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>
    </nav>
  );
}
