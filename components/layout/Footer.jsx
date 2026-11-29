import Link from "next/link";
import { Sparkles, GitBranch, PlaySquare, Code, BookOpen } from "lucide-react";
import { DSA_TOPICS } from "@/data/topics";

export default function Footer() {
  return (
    <footer className="border-t border-lavender-200/60 dark:border-lavender-900/40 bg-cream dark:bg-[#151221] text-ink-muted dark:text-zinc-400 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-3">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-7 h-7 rounded-lg bg-lavender-600 text-white flex items-center justify-center shadow-xs">
                <span className="font-display font-extrabold text-xs">D</span>
              </div>
              <span className="font-display font-bold text-base text-ink dark:text-white tracking-tight">
                DSA <span className="text-lavender-700 dark:text-lavender-300">Explorer</span>
              </span>
            </Link>
            <p className="text-xs text-ink-muted dark:text-zinc-400 leading-relaxed font-sans">
              Warm Cream & Lavender-Blue – Editorial Design System for learning Data Structures & Algorithms interactively with live state execution.
            </p>
            <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-md inline-block">
              ✓ Pure Browser Execution • No Backend Required
            </div>
          </div>

          {/* Navigation Col */}
          <div>
            <h4 className="font-mono text-xs font-bold text-ink dark:text-white uppercase tracking-wider mb-3">
              Platform
            </h4>
            <ul className="space-y-2 font-sans">
              <li>
                <Link href="/" className="hover:text-lavender-600 dark:hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/roadmap" className="hover:text-lavender-600 dark:hover:text-white transition text-lavender-700 dark:text-lavender-300 font-semibold flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5" />
                  Expandable Tree Roadmap
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-lavender-600 dark:hover:text-white transition flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  Curriculum Modules
                </Link>
              </li>
              <li>
                <Link href="/visualizers" className="hover:text-lavender-600 dark:hover:text-white transition flex items-center gap-1.5">
                  <PlaySquare className="w-3.5 h-3.5" />
                  Algorithm Visualizers
                </Link>
              </li>
              <li>
                <Link href="/practice" className="hover:text-lavender-600 dark:hover:text-white transition flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5" />
                  Practice Problems
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Col */}
          <div>
            <h4 className="font-mono text-xs font-bold text-ink dark:text-white uppercase tracking-wider mb-3">
              Core Topics
            </h4>
            <ul className="space-y-2 font-sans">
              {DSA_TOPICS.slice(0, 6).map((topic) => (
                <li key={topic.id}>
                  <Link
                    href={`/${topic.slug}`}
                    className="hover:text-lavender-600 dark:hover:text-white transition truncate block"
                  >
                    {topic.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Advanced Topics Col */}
          <div>
            <h4 className="font-mono text-xs font-bold text-ink dark:text-white uppercase tracking-wider mb-3">
              Advanced Modules
            </h4>
            <ul className="space-y-2 font-sans">
              {DSA_TOPICS.slice(6, 12).map((topic) => (
                <li key={topic.id}>
                  <Link
                    href={`/${topic.slug}`}
                    className="hover:text-lavender-600 dark:hover:text-white transition truncate block"
                  >
                    {topic.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-lavender-200/50 dark:border-lavender-900/30 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-ink-muted dark:text-zinc-500">
          <p>© 2026 DSA Explorer. Built with Next.js, Tailwind CSS & Framer Motion.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
              100% Client-Side Engine
            </span>
            <span>•</span>
            <span>Zero Backend Dependency</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
