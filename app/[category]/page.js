import Link from "next/link";
import { notFound } from "next/navigation";
import { DSA_TOPICS } from "@/data/topics";
import { ALGORITHMS } from "@/data/algorithms";
import {
  ArrowRight,
  PlaySquare,
  BookOpen,
  ChevronRight,
  Sparkles
} from "lucide-react";

export function generateStaticParams() {
  return DSA_TOPICS.map((topic) => ({
    category: topic.slug
  }));
}

export default function CategoryOverviewPage({ params }) {
  const { category } = params;
  const topic = DSA_TOPICS.find((t) => t.slug === category);

  if (!topic) {
    notFound();
  }

  const categoryAlgos = Object.values(ALGORITHMS).filter(
    (a) => a.category === topic.id || a.category === topic.slug
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-mono text-ink-muted dark:text-zinc-400 mb-6">
        <Link href="/" className="hover:text-lavender-600 dark:hover:text-white transition">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-lavender-300 dark:text-zinc-600" />
        <Link href="/explore" className="hover:text-lavender-600 dark:hover:text-white transition">
          Modules
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-lavender-300 dark:text-zinc-600" />
        <span className="text-lavender-700 dark:text-lavender-300 font-semibold">{topic.title}</span>
      </nav>

      {/* Header Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 shadow-sm mb-12">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-lavender-100 dark:bg-lavender-900/40 text-lavender-700 dark:text-lavender-200 border border-lavender-200 dark:border-lavender-800">
            Module {topic.number}
          </span>
          <span className="text-xs font-mono text-ink-muted dark:text-zinc-400">
            {topic.subtopics?.length || 0} Core Topics
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink dark:text-white tracking-tight">
          {topic.title}
        </h1>

        <p className="mt-3 text-sm sm:text-base text-ink-muted dark:text-zinc-300 max-w-3xl leading-relaxed font-sans">
          {topic.description}
        </p>
      </div>

      {/* Algorithms with Visualizers Section */}
      {categoryAlgos.length > 0 && (
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-xl font-bold text-ink dark:text-white flex items-center gap-2">
                <PlaySquare className="w-5 h-5 text-lavender-600 dark:text-lavender-300" />
                <span>Interactive Algorithm Deep-Dives</span>
              </h2>
              <p className="text-xs text-ink-muted dark:text-zinc-400 mt-1 font-sans">
                Explore comprehensive theory, step-by-step interactive animations, and Java implementations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryAlgos.map((algo) => (
              <Link
                key={algo.id}
                href={`/${category}/${algo.slug}`}
                className="p-6 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 hover:border-lavender-400 dark:hover:border-lavender-600 transition flex flex-col justify-between group shadow-xs hover:shadow-md hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-cream dark:bg-zinc-800 text-ink-muted dark:text-zinc-300 border border-lavender-200/50 dark:border-zinc-700">
                      {algo.subcategory}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase ${
                        algo.difficulty === "Easy"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : algo.difficulty === "Medium"
                          ? "text-amber-600 dark:text-amber-400"
                          : "text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {algo.difficulty}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-ink dark:text-white group-hover:text-lavender-700 dark:group-hover:text-lavender-300 transition-colors">
                    {algo.title}
                  </h3>

                  <p className="text-xs text-ink-muted dark:text-zinc-400 mt-2 line-clamp-3 leading-relaxed font-sans">
                    {algo.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-lavender-100 dark:border-zinc-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-ink-muted dark:text-zinc-400">
                    Time: {algo.timeComplexity.average}
                  </span>
                  <span className="text-lavender-700 dark:text-lavender-300 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Study Algorithm <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* All Subtopics in this module */}
      <div>
        <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-2 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-lavender-600 dark:text-lavender-300" />
          <span>Curriculum Breakdown</span>
        </h2>
        <p className="text-xs text-ink-muted dark:text-zinc-400 mb-6 font-sans">
          Topics covered in this module ranging from foundational concepts to advanced patterns.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topic.subtopics?.map((sub, idx) => (
            <Link
              key={sub.id}
              href={`/${category}/${sub.slug}`}
              className="p-4 rounded-2xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 hover:border-lavender-400 dark:hover:border-lavender-600 transition flex items-start gap-3 group shadow-xs hover:shadow-sm"
            >
              <div className="w-8 h-8 rounded-xl bg-cream dark:bg-zinc-800 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 border border-lavender-200/60 dark:border-zinc-700">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-ink dark:text-white group-hover:text-lavender-700 dark:group-hover:text-lavender-300 transition-colors truncate font-sans">
                  {sub.title}
                </h4>
                <p className="text-xs text-ink-muted dark:text-zinc-400 line-clamp-2 mt-1 leading-relaxed font-sans">
                  {sub.description || `Comprehensive concepts, step-by-step guidance, and code examples for ${sub.title}.`}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
