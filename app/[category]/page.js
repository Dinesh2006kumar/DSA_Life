import Link from "next/link";
import { notFound } from "next/navigation";
import { DSA_TOPICS } from "@/data/topics";
import { ALGORITHMS } from "@/data/algorithms";
import { CATEGORY_OVERVIEWS } from "@/data/categoryOverviews";
import CategoryOverviewDetails from "@/components/topics/CategoryOverviewDetails";
import CategoryProgressTracker from "@/components/topics/CategoryProgressTracker";
import {
  ArrowRight,
  PlaySquare,
  BookOpen,
  ChevronRight,
  Lightbulb,
  Compass,
  GitBranch,
  Target
} from "lucide-react";

export function generateStaticParams() {
  return DSA_TOPICS.map((topic) => ({
    category: topic.slug
  }));
}

export function generateMetadata({ params }) {
  const topic = DSA_TOPICS.find((t) => t.slug === params.category);
  if (!topic) {
    return { title: "Topic Not Found" };
  }
  return {
    title: `${topic.title} – DSA Curriculum`,
    description: topic.description,
    alternates: { canonical: `/${topic.slug}` },
  };
}

export default function CategoryOverviewPage({ params }) {
  const { category } = params;
  const topicIndex = DSA_TOPICS.findIndex((t) => t.slug === category);
  const topic = topicIndex >= 0 ? DSA_TOPICS[topicIndex] : null;

  if (!topic) {
    notFound();
  }

  const prevTopic = topicIndex > 0 ? DSA_TOPICS[topicIndex - 1] : null;
  const nextTopic = topicIndex < DSA_TOPICS.length - 1 ? DSA_TOPICS[topicIndex + 1] : null;
  const overview = CATEGORY_OVERVIEWS[category];

  const categoryAlgos = (topic.subtopics || [])
    .map((sub) => ALGORITHMS[sub.slug])
    .filter(Boolean);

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

      {/* Header Banner: Introduction & Definition */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-lavender-900/40 shadow-sm mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-lavender-100 dark:bg-lavender-900/40 text-lavender-700 dark:text-lavender-200 border border-lavender-200 dark:border-lavender-800">
            Module {topic.number}
          </span>
          <span className="text-xs font-mono text-ink-muted dark:text-zinc-400">
            {topic.subtopics?.length || 0} Lessons
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink dark:text-white tracking-tight">
          {topic.title}
        </h1>

        <p className="mt-3 text-sm sm:text-base text-ink-muted dark:text-zinc-300 max-w-3xl leading-relaxed font-sans">
          {topic.description}
        </p>

        {topic.prerequisites && topic.prerequisites.length > 0 && (
          <div className="mt-5 pt-4 border-t border-lavender-100 dark:border-zinc-800 flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="font-bold uppercase text-ink-muted dark:text-zinc-400">Prerequisites:</span>
            {topic.prerequisites.map((pre, i) => (
              <span
                key={i}
                className="px-2.5 py-0.5 rounded-lg bg-cream dark:bg-zinc-800 text-ink dark:text-zinc-200 border border-lavender-200/60 dark:border-zinc-700"
              >
                {pre}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Category Overview Grid: Importance, Applications, Core Intuition & Learning Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {topic.importance && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
            <h2 className="font-mono text-xs font-bold uppercase text-lavender-700 dark:text-lavender-300 mb-2 flex items-center gap-2">
              <Target className="w-4 h-4" /> Why It Matters
            </h2>
            <p className="text-xs sm:text-sm text-ink dark:text-zinc-200 leading-relaxed font-sans">
              {topic.importance}
            </p>
            {topic.applications && (
              <p className="mt-3 pt-3 border-t border-lavender-100 dark:border-zinc-800 text-xs text-ink-muted dark:text-zinc-400 font-sans">
                <strong className="text-ink dark:text-zinc-200">Applications:</strong> {topic.applications}
              </p>
            )}
          </div>
        )}

        {topic.coreIntuition && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
            <h2 className="font-mono text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> Core Intuition
            </h2>
            <p className="text-xs sm:text-sm text-ink dark:text-zinc-200 leading-relaxed font-sans">
              {topic.coreIntuition}
            </p>
          </div>
        )}

        {topic.learningRoadmap && topic.learningRoadmap.length > 0 && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
            <h2 className="font-mono text-xs font-bold uppercase text-lavender-700 dark:text-lavender-300 mb-3 flex items-center gap-2">
              <GitBranch className="w-4 h-4" /> Learning Sequence
            </h2>
            <ol className="space-y-1.5 text-xs font-mono text-ink dark:text-zinc-200">
              {topic.learningRoadmap.map((step, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-lavender-100 dark:bg-lavender-900/50 text-lavender-700 dark:text-lavender-300 flex items-center justify-center font-bold text-[10px] shrink-0">
                    {idx + 1}
                  </span>
                  <span className="truncate font-sans">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {/* Unified Category Deep Overview (Core Concepts, How It Works, Complexity, Mistakes & Navigation) */}
      <CategoryOverviewDetails
        topic={topic}
        overview={overview}
        prevTopic={prevTopic}
        nextTopic={nextTopic}
      />

      {/* Category Progress Tracker */}
      <CategoryProgressTracker categoryTitle={topic.title} subtopics={topic.subtopics} />

      {/* Dedicated Subtopic Lessons */}
      {categoryAlgos.length > 0 && (
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-xl font-bold text-ink dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-lavender-600 dark:text-lavender-300" />
                <span>Subtopic Lessons ({categoryAlgos.length})</span>
              </h2>
              <p className="text-xs text-ink-muted dark:text-zinc-400 mt-1 font-sans">
                Open any lesson below for step-by-step intuition, dry runs, Java code, complexity analysis, and practice problems.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryAlgos.map((algo, idx) => (
              <Link
                key={algo.id}
                href={`/${category}/${algo.slug}`}
                className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-lavender-900/40 hover:border-lavender-400 dark:hover:border-lavender-600 transition flex flex-col justify-between group shadow-xs hover:shadow-md hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-cream dark:bg-zinc-800 text-ink-muted dark:text-zinc-300 border border-lavender-200/50 dark:border-zinc-700">
                      {String(idx + 1).padStart(2, "0")} • {algo.subcategory}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {algo.hasVisualizer && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-lavender-100 dark:bg-lavender-900/40 text-lavender-700 dark:text-lavender-300 flex items-center gap-1">
                          <PlaySquare className="w-2.5 h-2.5" /> Vis
                        </span>
                      )}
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
                  </div>

                  <h3 className="font-display text-lg font-bold text-ink dark:text-white group-hover:text-lavender-700 dark:group-hover:text-lavender-300 transition-colors">
                    {algo.title}
                  </h3>

                  <p className="text-xs text-ink-muted dark:text-zinc-400 mt-2 line-clamp-3 leading-relaxed font-sans">
                    {algo.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-lavender-100 dark:border-zinc-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-ink-muted dark:text-zinc-400 truncate pr-2">
                    Time: {algo.timeComplexity?.average || "O(n)"}
                  </span>
                  <span className="text-lavender-700 dark:text-lavender-300 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1 shrink-0">
                    Open Lesson <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
