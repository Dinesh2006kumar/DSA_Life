"use client";

import { useState } from "react";
import { PRACTICE_PROBLEMS } from "@/data/practiceProblems";
import CodeBlock from "@/components/code/CodeBlock";
import {
  Code,
  Search,
  Filter,
  HelpCircle,
  Clock,
  HardDrive,
  ArrowRight,
  X,
  ChevronRight,
  Sparkles,
  ExternalLink
} from "lucide-react";

export default function PracticePage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProblem, setActiveProblem] = useState(null);
  const [showHintIndex, setShowHintIndex] = useState(null);

  const filteredProblems = PRACTICE_PROBLEMS.filter((p) => {
    const matchesDiff =
      selectedDifficulty === "all" || p.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
    const matchesQuery =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.pattern.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDiff && matchesQuery;
  });

  const getDifficultyBadge = (diff) => {
    switch (diff) {
      case "Easy":
        return "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200/60";
      case "Medium":
        return "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200/60";
      case "Hard":
        return "bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-200/60";
      default:
        return "bg-cream text-ink-muted border-lavender-200";
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Practice Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200 dark:border-lavender-800 text-lavender-700 dark:text-lavender-200 text-xs font-mono mb-2 font-semibold">
          <Code className="w-3.5 h-3.5" /> Problem Solving Practice
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink dark:text-white tracking-tight">
          DSA Practice Problems
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-ink-muted dark:text-zinc-300 max-w-3xl leading-relaxed font-sans">
          Curated interview problems categorized by algorithmic pattern and difficulty. Review constraints, check hints, and examine clean Java implementations.
        </p>

        {/* Search & Filters */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-ink-muted dark:text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, pattern (e.g. Two Pointers, Stacks)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#1E1B2E] border border-lavender-200 dark:border-zinc-800 text-sm text-ink dark:text-zinc-100 placeholder-ink-muted focus:outline-none focus:border-lavender-500 font-sans shadow-xs"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono text-ink-muted dark:text-zinc-400 mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Difficulty:
            </span>
            {["all", "Easy", "Medium", "Hard"].map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDifficulty(d)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition border font-sans cursor-pointer ${
                  selectedDifficulty.toLowerCase() === d.toLowerCase()
                    ? "bg-lavender-600 text-white border-lavender-600 shadow-xs"
                    : "bg-white dark:bg-[#1E1B2E] text-ink-muted dark:text-zinc-300 border-lavender-200/80 dark:border-zinc-800 hover:border-lavender-400"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Problems List */}
      <div className="space-y-3">
        {filteredProblems.map((prob) => (
          <div
            key={prob.id}
            onClick={() => setActiveProblem(prob)}
            className="p-5 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 hover:border-lavender-400 dark:hover:border-lavender-600 cursor-pointer transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 group shadow-xs hover:shadow-md"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5 mb-1.5">
                <span
                  className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase border ${getDifficultyBadge(
                    prob.difficulty
                  )}`}
                >
                  {prob.difficulty}
                </span>
                <span className="text-xs font-mono text-ink-muted dark:text-zinc-400">
                  {prob.category}
                </span>
                <span className="text-lavender-300 dark:text-zinc-600">•</span>
                <span className="text-xs font-mono text-lavender-700 dark:text-lavender-300 font-semibold">
                  {prob.pattern}
                </span>
              </div>

              <h3 className="font-display text-base font-bold text-ink dark:text-white group-hover:text-lavender-700 dark:group-hover:text-lavender-300 transition-colors">
                {prob.title}
              </h3>

              <p className="text-xs text-ink-muted dark:text-zinc-300 mt-1 line-clamp-2 leading-relaxed font-sans">
                {prob.description}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right hidden sm:block text-xs font-mono">
                <div className="text-ink-muted dark:text-zinc-400 flex items-center justify-end gap-1">
                  <Clock className="w-3.5 h-3.5 text-lavender-500" /> {prob.timeComplexity}
                </div>
                <div className="text-ink-muted dark:text-zinc-400 flex items-center justify-end gap-1 mt-0.5">
                  <HardDrive className="w-3.5 h-3.5 text-emerald-500" /> {prob.spaceComplexity}
                </div>
              </div>

              <button className="px-4 py-2 rounded-xl bg-cream dark:bg-zinc-800 group-hover:bg-lavender-600 text-ink dark:text-zinc-200 group-hover:text-white font-medium text-xs transition flex items-center gap-1.5 shadow-xs cursor-pointer">
                Solve & Code <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Problem Solver Modal */}
      {activeProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 dark:bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#1E1B2E] rounded-3xl border border-lavender-200/80 dark:border-lavender-900/60 shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-lavender-200/50 dark:border-zinc-800 bg-cream-dark/40 dark:bg-zinc-800/60">
              <div className="flex items-center gap-3">
                <span
                  className={`px-3 py-1 rounded-md text-xs font-mono font-bold uppercase border ${getDifficultyBadge(
                    activeProblem.difficulty
                  )}`}
                >
                  {activeProblem.difficulty}
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-ink dark:text-white">
                    {activeProblem.title}
                  </h2>
                  <span className="text-xs font-mono text-lavender-700 dark:text-lavender-300 font-semibold">
                    {activeProblem.pattern}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveProblem(null);
                  setShowHintIndex(null);
                }}
                className="p-2 rounded-xl text-ink-muted dark:text-zinc-400 hover:text-ink dark:hover:text-white hover:bg-cream dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 font-sans">
              <div>
                <h3 className="font-mono text-xs uppercase text-ink-muted dark:text-zinc-400 font-bold mb-2">
                  Problem Description
                </h3>
                <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed">
                  {activeProblem.description}
                </p>
              </div>

              {/* Examples */}
              <div>
                <h3 className="font-mono text-xs uppercase text-ink-muted dark:text-zinc-400 font-bold mb-2">
                  Examples
                </h3>
                <div className="space-y-3">
                  {activeProblem.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800 font-mono text-xs space-y-1.5"
                    >
                      <div>
                        <span className="text-ink-muted dark:text-zinc-400">Input: </span>
                        <span className="text-ink dark:text-zinc-100">{ex.input}</span>
                      </div>
                      <div>
                        <span className="text-ink-muted dark:text-zinc-400">Output: </span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">{ex.output}</span>
                      </div>
                      {ex.explanation && (
                        <div className="text-[11px] text-ink-muted dark:text-zinc-400 pt-1 border-t border-lavender-100 dark:border-zinc-800">
                          Explanation: {ex.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Constraints */}
              <div>
                <h3 className="font-mono text-xs uppercase text-ink-muted dark:text-zinc-400 font-bold mb-2">
                  Constraints
                </h3>
                <ul className="list-disc list-inside space-y-1 text-xs font-mono text-ink-muted dark:text-zinc-300">
                  {activeProblem.constraints.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>

              {/* Hints */}
              {activeProblem.hints && (
                <div>
                  <h3 className="font-mono text-xs uppercase text-ink-muted dark:text-zinc-400 font-bold mb-2">
                    Hints
                  </h3>
                  <div className="space-y-2">
                    {activeProblem.hints.map((hint, idx) => (
                      <div key={idx} className="rounded-xl border border-lavender-200/60 dark:border-zinc-800 overflow-hidden">
                        <button
                          onClick={() => setShowHintIndex(showHintIndex === idx ? null : idx)}
                          className="w-full px-4 py-2 text-left bg-cream dark:bg-zinc-800/80 hover:bg-lavender-50 dark:hover:bg-zinc-700 flex items-center justify-between text-xs font-medium text-ink dark:text-zinc-200 transition"
                        >
                          <span className="flex items-center gap-2">
                            <HelpCircle className="w-3.5 h-3.5 text-lavender-500" /> Hint {idx + 1}
                          </span>
                          <span className="text-[10px] text-ink-muted">
                            {showHintIndex === idx ? "Hide" : "Reveal"}
                          </span>
                        </button>
                        {showHintIndex === idx && (
                          <div className="p-3 bg-white dark:bg-[#1E1B2E] text-xs text-ink-muted dark:text-zinc-300 border-t border-lavender-200/50 dark:border-zinc-800">
                            {hint}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Java Implementation Solution */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-mono text-xs uppercase text-lavender-700 dark:text-lavender-300 font-bold">
                    Java Reference Solution
                  </h3>
                </div>
                <CodeBlock code={activeProblem.javaSolution} language="java" title={`${activeProblem.title}.java`} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
