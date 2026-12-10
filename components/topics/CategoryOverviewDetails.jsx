import Link from "next/link";
import { Clock, Layers, ShieldAlert, Code, ArrowLeft, ArrowRight, Play } from "lucide-react";

export default function CategoryOverviewDetails({
  topic,
  overview,
  prevTopic,
  nextTopic
}) {
  if (!overview) return null;

  const firstSub = topic?.subtopics?.[0];

  return (
    <div className="space-y-8 mb-12">
      {/* Core Concepts */}
      {overview.coreConcepts && overview.coreConcepts.length > 0 && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="w-4 h-4 text-lavender-600 dark:text-lavender-300" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-ink dark:text-white">
              Core Concepts in {topic.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {overview.coreConcepts.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800"
              >
                <h3 className="font-sans font-bold text-sm text-ink dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-muted dark:text-zinc-300 leading-relaxed font-sans">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* How It Works + Java Example */}
      {overview.howItWorks && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <Code className="w-4 h-4 text-lavender-600 dark:text-lavender-300" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-ink dark:text-white">
              How It Works
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-ink dark:text-zinc-200 leading-relaxed font-sans mb-4">
            {overview.howItWorks.explanation}
          </p>

          {overview.howItWorks.code && (
            <div className="rounded-2xl bg-[#182926] border border-lavender-900/50 overflow-hidden">
              {overview.howItWorks.exampleTitle && (
                <div className="px-4 py-2 border-b border-lavender-900/40 text-[11px] font-mono font-semibold text-lavender-200 flex items-center justify-between">
                  <span>{overview.howItWorks.exampleTitle}</span>
                  <span className="text-lavender-400 uppercase">Java</span>
                </div>
              )}
              <pre className="p-4 text-xs font-mono text-zinc-100 overflow-x-auto leading-relaxed">
                <code>{overview.howItWorks.code}</code>
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Time & Space Complexity Summary */}
      {overview.complexityTable && overview.complexityTable.length > 0 && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-lavender-600 dark:text-lavender-300" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-ink dark:text-white">
              Time &amp; Space Complexity Overview
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-lavender-200/70 dark:border-zinc-800 font-mono text-[11px] uppercase text-ink-muted dark:text-zinc-400">
                  <th className="py-2.5 pr-4">Operation / Algorithm</th>
                  <th className="py-2.5 pr-4">Time</th>
                  <th className="py-2.5 pr-4">Aux Space</th>
                  <th className="py-2.5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-lavender-100 dark:divide-zinc-800/80 font-sans">
                {overview.complexityTable.map((row) => (
                  <tr key={row.operation}>
                    <td className="py-2.5 pr-4 font-semibold text-ink dark:text-zinc-100 whitespace-nowrap">
                      {row.operation}
                    </td>
                    <td className="py-2.5 pr-4 font-mono font-bold text-lavender-700 dark:text-lavender-300 whitespace-nowrap">
                      {row.time}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                      {row.space}
                    </td>
                    <td className="py-2.5 text-ink-muted dark:text-zinc-300">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Common Mistakes */}
      {overview.commonMistakes && overview.commonMistakes.length > 0 && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#152E2A] border border-rose-200/60 dark:border-rose-900/30 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="w-4 h-4 text-rose-500" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-ink dark:text-white">
              Common Mistakes &amp; Misconceptions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {overview.commonMistakes.map((cm, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/30 text-xs font-sans space-y-1.5"
              >
                <p className="font-semibold text-rose-700 dark:text-rose-300">
                  Mistake: {cm.mistake}
                </p>
                <p className="text-ink dark:text-zinc-300 leading-relaxed">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">How to avoid:</span>{" "}
                  {cm.fix}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Module Learning Navigation */}
      <div className="p-5 rounded-2xl bg-cream-dark/40 dark:bg-zinc-900/40 border border-lavender-200/60 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        {prevTopic ? (
          <Link
            href={`/${prevTopic.slug}`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#152E2A] border border-lavender-200/70 dark:border-zinc-700 hover:border-lavender-400 text-ink dark:text-zinc-200 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-lavender-600" />
            <span>Prev: {prevTopic.title}</span>
          </Link>
        ) : (
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#152E2A] border border-lavender-200/70 dark:border-zinc-700 hover:border-lavender-400 text-ink dark:text-zinc-200 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-lavender-600" />
            <span>All Modules</span>
          </Link>
        )}

        {firstSub && (
          <Link
            href={`/${topic.slug}/${firstSub.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white font-semibold transition shadow-xs"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Start Lesson 1: {firstSub.title}</span>
          </Link>
        )}

        {nextTopic ? (
          <Link
            href={`/${nextTopic.slug}`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#152E2A] border border-lavender-200/70 dark:border-zinc-700 hover:border-lavender-400 text-ink dark:text-zinc-200 transition"
          >
            <span>Next: {nextTopic.title}</span>
            <ArrowRight className="w-3.5 h-3.5 text-lavender-600" />
          </Link>
        ) : (
          <Link
            href="/practice"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#152E2A] border border-lavender-200/70 dark:border-zinc-700 hover:border-lavender-400 text-ink dark:text-zinc-200 transition"
          >
            <span>Practice Problems</span>
            <ArrowRight className="w-3.5 h-3.5 text-lavender-600" />
          </Link>
        )}
      </div>
    </div>
  );
}
