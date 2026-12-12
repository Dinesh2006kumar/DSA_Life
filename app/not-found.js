import Link from "next/link";
import { Compass, BookOpen, GitBranch } from "lucide-react";

export const metadata = {
  title: "Page Not Found",
  description: "The requested DSA topic or lesson page could not be found.",
};

export default function NotFound() {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/70 dark:border-zinc-800 shadow-sm">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-lavender-100 dark:bg-lavender-950/60 text-lavender-700 dark:text-lavender-300 mb-4">
          404 • Not Found
        </span>
        <h1 className="font-display font-bold text-3xl text-ink dark:text-white mb-3">
          Topic or Lesson Not Found
        </h1>
        <p className="text-sm text-ink-muted dark:text-zinc-300 font-sans mb-8">
          The page you are looking for does not exist or may have moved to a different module in the 18-category curriculum.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-semibold transition"
          >
            <Compass className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cream dark:bg-zinc-900 border border-lavender-200 dark:border-zinc-700 text-ink dark:text-zinc-100 text-xs font-semibold hover:border-lavender-500 transition"
          >
            <BookOpen className="w-4 h-4" />
            Explore Modules
          </Link>
          <Link
            href="/roadmap"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cream dark:bg-zinc-900 border border-lavender-200 dark:border-zinc-700 text-ink dark:text-zinc-100 text-xs font-semibold hover:border-lavender-500 transition"
          >
            <GitBranch className="w-4 h-4" />
            View Roadmap
          </Link>
        </div>
      </div>
    </div>
  );
}
