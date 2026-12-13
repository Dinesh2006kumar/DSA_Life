"use client";

import { useState, useMemo, useEffect } from "react";
import { PRACTICE_PROBLEMS } from "@/data/practiceProblems";
import { DSA_TOPICS } from "@/data/topics";
import { filterPracticeProblems } from "@/lib/practiceHelpers";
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
  Lightbulb,
  Sparkles,
  BookOpen
} from "lucide-react";

export default function PracticePage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProblem, setActiveProblem] = useState(null);
  const [showHintIndex, setShowHintIndex] = useState(null);
  const [showBruteForce, setShowBruteForce] = useState(false);
  const [showOptimized, setShowOptimized] = useState(false);
  const [showJavaCode, setShowJavaCode] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const problemId = new URLSearchParams(window.location.search).get("problem");
    if (problemId) {
      const match = PRACTICE_PROBLEMS.find((p) => p.id === problemId);
      if (match) setActiveProblem(match);
    }
  }, []);

  useEffect(() => {
    if (!activeProblem) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveProblem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProblem]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const p of PRACTICE_PROBLEMS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const categories = useMemo(() => {
    const ordered = DSA_TOPICS.map((t) => t.title).filter((title) => categoryCounts[title] > 0);
    return ["all", ...ordered];
  }, [categoryCounts]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProblems = useMemo(
    () =>
      filterPracticeProblems(PRACTICE_PROBLEMS, {
        difficulty: selectedDifficulty,
        category: selectedCategory,
        query: searchQuery,
      }),
    [selectedDifficulty, selectedCategory, searchQuery]
  );

  const hasActiveFilters =
    selectedDifficulty !== "all" || selectedCategory !== "all" || normalizedQuery !== "";

  const resetFilters = () => {
    setSelectedDifficulty("all");
    setSelectedCategory("all");
    setSearchQuery("");
  };

  const openProblem = (prob) => {
    setActiveProblem(prob);
    setShowHintIndex(null);
    setShowBruteForce(false);
    setShowOptimized(false);
    setShowJavaCode(false);
  };

  const closeProblem = () => {
    setActiveProblem(null);
    setShowHintIndex(null);
    setShowBruteForce(false);
    setShowOptimized(false);
    setShowJavaCode(false);
  };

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
          <Code className="w-3.5 h-3.5" /> Problem Solving Practice ({PRACTICE_PROBLEMS.length} Problems)
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink dark:text-white tracking-tight">
          DSA Practice Problems
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-ink-muted dark:text-zinc-300 max-w-3xl leading-relaxed font-sans">
          Curated interview problems organized by topic, pattern, difficulty, and prerequisites. Reveal hints, brute-force ideas, optimized approaches, and Java solutions step by step.
        </p>

        {/* Search & Difficulty Filters */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-ink-muted dark:text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, pattern (e.g. Two Pointers, Monotonic)..."
              aria-label="Search practice problems"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#152E2A] border border-lavender-200 dark:border-zinc-800 text-sm text-ink dark:text-zinc-100 placeholder-ink-muted focus:outline-none focus:border-lavender-500 font-sans shadow-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-ink-muted hover:text-ink dark:hover:text-white transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-mono text-ink-muted dark:text-zinc-400 mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Difficulty:
            </span>
            {["all", "Easy", "Medium", "Hard"].map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDifficulty(d)}
                aria-pressed={selectedDifficulty.toLowerCase() === d.toLowerCase()}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition border font-sans cursor-pointer ${
                  selectedDifficulty.toLowerCase() === d.toLowerCase()
                    ? "bg-lavender-600 text-white border-lavender-600 shadow-xs"
                    : "bg-white dark:bg-[#152E2A] text-ink-muted dark:text-zinc-300 border-lavender-200/80 dark:border-zinc-800 hover:border-lavender-400"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Topic / Category Pills */}
        <div className="mt-3 flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-mono text-ink-muted dark:text-zinc-400 mr-1 flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" /> Topic:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition border cursor-pointer ${
                selectedCategory === cat
                  ? "bg-lavender-100 dark:bg-lavender-900/60 text-lavender-700 dark:text-lavender-200 border-lavender-400 font-bold"
                  : "bg-white dark:bg-[#152E2A] text-ink-muted dark:text-zinc-300 border-lavender-200/60 dark:border-zinc-800 hover:border-lavender-400"
              }`}
            >
              {cat === "all" ? `All Topics (${PRACTICE_PROBLEMS.length})` : `${cat} (${categoryCounts[cat] || 0})`}
            </button>
          ))}
        </div>

        {/* Live Filtered Count & Reset */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted dark:text-zinc-400">
          <span>
            Showing <strong className="text-ink dark:text-white">{filteredProblems.length}</strong> of{" "}
            <strong className="text-ink dark:text-white">{PRACTICE_PROBLEMS.length}</strong> problems
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-lavender-700 dark:text-lavender-300 font-semibold hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>
      </div>

      {/* Problems List */}
      {filteredProblems.length === 0 ? (
        <div className="p-10 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 text-center">
          <p className="text-sm font-sans text-ink dark:text-zinc-200 font-medium">
            No practice problems match your current filters.
          </p>
          <p className="text-xs text-ink-muted dark:text-zinc-400 mt-1 font-sans">
            Try clearing the search query or switching topic/difficulty filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 px-4 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-mono font-semibold transition cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
      <div className="space-y-3">
        {filteredProblems.map((prob) => (
          <div
            key={prob.id}
            onClick={() => openProblem(prob)}
            className="p-5 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-lavender-900/40 hover:border-lavender-400 dark:hover:border-lavender-600 cursor-pointer transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 group shadow-xs hover:shadow-md"
          >
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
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
                Solve &amp; Code <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
      )}

      {/* Problem Solver Modal */}
      {activeProblem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 dark:bg-black/70 backdrop-blur-sm animate-in fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={activeProblem.title}
          onClick={closeProblem}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#152E2A] rounded-3xl border border-lavender-200/80 dark:border-lavender-900/60 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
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
                    {activeProblem.category} • {activeProblem.pattern}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={closeProblem}
                aria-label="Close problem solver"
                className="p-2 rounded-xl text-ink-muted dark:text-zinc-400 hover:text-ink dark:hover:text-white hover:bg-cream dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 font-sans">
              {activeProblem.prerequisites && activeProblem.prerequisites.length > 0 && (
                <div className="text-xs font-mono text-ink-muted dark:text-zinc-300 bg-cream/60 dark:bg-zinc-900/40 px-3.5 py-2 rounded-xl border border-lavender-200/50 dark:border-zinc-800">
                  <span className="font-bold uppercase mr-2">Prerequisites:</span>
                  {activeProblem.prerequisites.join(" • ")}
                </div>
              )}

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
                    Hints (Progressive)
                  </h3>
                  <div className="space-y-2">
                    {activeProblem.hints.map((hint, idx) => (
                      <div key={idx} className="rounded-xl border border-lavender-200/60 dark:border-zinc-800 overflow-hidden">
                        <button
                          onClick={() => setShowHintIndex(showHintIndex === idx ? null : idx)}
                          className="w-full px-4 py-2 text-left bg-cream dark:bg-zinc-800/80 hover:bg-lavender-50 dark:hover:bg-zinc-700 flex items-center justify-between text-xs font-medium text-ink dark:text-zinc-200 transition cursor-pointer"
                        >
                          <span className="flex items-center gap-2">
                            <HelpCircle className="w-3.5 h-3.5 text-lavender-500" /> Hint {idx + 1}
                          </span>
                          <span className="text-[10px] text-ink-muted">
                            {showHintIndex === idx ? "Hide" : "Reveal"}
                          </span>
                        </button>
                        {showHintIndex === idx && (
                          <div className="p-3 bg-white dark:bg-[#152E2A] text-xs text-ink-muted dark:text-zinc-300 border-t border-lavender-200/50 dark:border-zinc-800">
                            {hint}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Progressive Reveal Buttons for Brute Force, Optimized & Java Solution */}
              <div className="flex flex-wrap gap-2.5 pt-2 border-t border-lavender-200/50 dark:border-zinc-800">
                {activeProblem.bruteForce && (
                  <button
                    onClick={() => setShowBruteForce(!showBruteForce)}
                    className="px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border border-amber-200 dark:border-amber-800/60 bg-white dark:bg-zinc-800 text-amber-700 dark:text-amber-300 hover:border-amber-400 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    {showBruteForce ? "Hide Brute Force" : "Reveal Brute-Force Approach"}
                  </button>
                )}

                <button
                  onClick={() => setShowOptimized(!showOptimized)}
                  className="px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border border-emerald-200 dark:border-emerald-800/60 bg-white dark:bg-zinc-800 text-emerald-700 dark:text-emerald-300 hover:border-emerald-400 flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {showOptimized ? "Hide Optimized Approach" : "Reveal Optimized Approach"}
                </button>

                <button
                  onClick={() => setShowJavaCode(!showJavaCode)}
                  className="px-3.5 py-2 rounded-xl text-xs font-mono font-semibold bg-lavender-600 hover:bg-lavender-700 text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <Code className="w-3.5 h-3.5" />
                  {showJavaCode ? "Hide Java Solution" : "Reveal Java Solution"}
                </button>
              </div>

              {showBruteForce && activeProblem.bruteForce && (
                <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40">
                  <span className="font-mono text-xs font-bold uppercase text-amber-700 dark:text-amber-300 block mb-1">
                    Brute-Force Approach
                  </span>
                  <p className="text-xs sm:text-sm text-ink dark:text-zinc-200 leading-relaxed">
                    {activeProblem.bruteForce}
                  </p>
                </div>
              )}

              {showOptimized && (
                <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/40 space-y-2">
                  <span className="font-mono text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300 block">
                    Optimized Approach
                  </span>
                  <p className="text-xs sm:text-sm text-ink dark:text-zinc-200 leading-relaxed">
                    {activeProblem.solutionExplanation}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                    <span>Time: {activeProblem.timeComplexity}</span>
                    <span>Space: {activeProblem.spaceComplexity}</span>
                  </div>
                </div>
              )}

              {showJavaCode && (
                <div>
                  <h3 className="font-mono text-xs uppercase text-lavender-700 dark:text-lavender-300 font-bold mb-2">
                    Java Reference Solution
                  </h3>
                  <CodeBlock code={activeProblem.javaSolution} language="java" title={`${activeProblem.title}.java`} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
