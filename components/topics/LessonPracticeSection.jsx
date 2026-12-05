"use client";

import { useState } from "react";
import CodeBlock from "@/components/code/CodeBlock";
import {
  Sparkles,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  Code,
  Clock,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function LessonPracticeSection({ problems = [] }) {
  const [expandedProblem, setExpandedProblem] = useState(null);
  const [revealedHints, setRevealedHints] = useState({});
  const [revealedBrute, setRevealedBrute] = useState({});
  const [revealedOptimized, setRevealedOptimized] = useState({});
  const [revealedCode, setRevealedCode] = useState({});

  const toggleMap = (setter, key) => {
    setter((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (!problems || problems.length === 0) return null;

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="font-display text-xl font-bold text-ink dark:text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-lavender-600 dark:text-lavender-300" />
          <span>11. Practice Problems</span>
        </h2>
        <span className="text-xs font-mono text-ink-muted dark:text-zinc-400">
          Reveal hints &amp; solutions progressively
        </span>
      </div>

      <div className="space-y-3">
        {problems.map((prob, idx) => {
          const isRich = Boolean(prob.statement || prob.hints || prob.javaSolution || prob.bruteForce);
          const isExpanded = expandedProblem === idx;
          const diffBadge =
            prob.difficulty === "Easy"
              ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
              : prob.difficulty === "Medium"
              ? "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
              : "bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800";

          if (!isRich) {
            return (
              <a
                key={idx}
                href={prob.link || "https://leetcode.com/problemset/all/"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-cream/40 dark:bg-zinc-900/40 hover:bg-lavender-50/60 dark:hover:bg-lavender-950/30 border border-lavender-200/60 dark:border-zinc-800 hover:border-lavender-400 dark:hover:border-lavender-600 transition group"
              >
                <div className="min-w-0 pr-2">
                  <span className="font-sans font-semibold text-sm text-ink dark:text-zinc-200 group-hover:text-lavender-700 dark:group-hover:text-lavender-300 block truncate">
                    {prob.title}
                  </span>
                  <span className="text-[11px] font-mono text-ink-muted dark:text-zinc-500 flex items-center gap-1 mt-0.5">
                    LeetCode <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase shrink-0 border ${diffBadge}`}>
                  {prob.difficulty}
                </span>
              </a>
            );
          }

          return (
            <div
              key={idx}
              className="rounded-2xl border border-lavender-200/70 dark:border-zinc-800 bg-cream/30 dark:bg-zinc-900/30 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedProblem(isExpanded ? null : idx)}
                className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-lavender-50/50 dark:hover:bg-zinc-800/40 transition cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${diffBadge}`}>
                      {prob.difficulty}
                    </span>
                    {prob.pattern && (
                      <span className="text-[11px] font-mono font-semibold text-lavender-700 dark:text-lavender-300">
                        {prob.pattern}
                      </span>
                    )}
                  </div>
                  <h3 className="font-sans font-bold text-sm text-ink dark:text-white">
                    {prob.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {prob.link && (
                    <a
                      href={prob.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-lg text-ink-muted hover:text-lavender-700 dark:hover:text-lavender-300 transition"
                      title="Open on LeetCode"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-ink-muted" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-ink-muted" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="p-4 pt-0 space-y-4 border-t border-lavender-200/50 dark:border-zinc-800">
                  {prob.statement && (
                    <div className="pt-3">
                      <span className="text-[11px] font-mono font-bold uppercase text-ink-muted dark:text-zinc-400 block mb-1">
                        Problem Statement
                      </span>
                      <p className="text-xs sm:text-sm text-ink dark:text-zinc-200 leading-relaxed font-sans">
                        {prob.statement}
                      </p>
                    </div>
                  )}

                  {prob.constraints && prob.constraints.length > 0 && (
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase text-ink-muted dark:text-zinc-400 block mb-1">
                        Constraints
                      </span>
                      <ul className="list-disc list-inside text-xs font-mono text-ink-muted dark:text-zinc-300 space-y-0.5">
                        {prob.constraints.map((c, cIdx) => (
                          <li key={cIdx}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Progressive Reveal Controls */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {prob.hints && prob.hints.length > 0 && (
                      <button
                        type="button"
                        onClick={() => toggleMap(setRevealedHints, idx)}
                        className="px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border border-lavender-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-ink dark:text-zinc-200 hover:border-lavender-400 flex items-center gap-1.5 cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-lavender-600" />
                        {revealedHints[idx] ? "Hide Hints" : `Show Hints (${prob.hints.length})`}
                      </button>
                    )}

                    {prob.bruteForce && (
                      <button
                        type="button"
                        onClick={() => toggleMap(setRevealedBrute, idx)}
                        className="px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border border-amber-200 dark:border-amber-800/60 bg-white dark:bg-zinc-800 text-amber-700 dark:text-amber-300 hover:border-amber-400 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        {revealedBrute[idx] ? "Hide Brute Force" : "Reveal Brute-Force Approach"}
                      </button>
                    )}

                    {prob.optimized && (
                      <button
                        type="button"
                        onClick={() => toggleMap(setRevealedOptimized, idx)}
                        className="px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border border-emerald-200 dark:border-emerald-800/60 bg-white dark:bg-zinc-800 text-emerald-700 dark:text-emerald-300 hover:border-emerald-400 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        {revealedOptimized[idx] ? "Hide Optimized" : "Reveal Optimized Approach"}
                      </button>
                    )}

                    {prob.javaSolution && (
                      <button
                        type="button"
                        onClick={() => toggleMap(setRevealedCode, idx)}
                        className="px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border border-lavender-400 dark:border-lavender-700 bg-lavender-600 text-white hover:bg-lavender-700 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Code className="w-3.5 h-3.5" />
                        {revealedCode[idx] ? "Hide Java Solution" : "Reveal Java Solution"}
                      </button>
                    )}
                  </div>

                  {revealedHints[idx] && prob.hints && (
                    <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-lavender-200/60 dark:border-zinc-800 space-y-1.5">
                      <span className="text-[11px] font-mono font-bold uppercase text-lavender-700 dark:text-lavender-300 block">
                        Hints
                      </span>
                      {prob.hints.map((h, hIdx) => (
                        <p key={hIdx} className="text-xs font-sans text-ink dark:text-zinc-300">
                          <span className="font-mono font-bold text-lavender-600 mr-1.5">#{hIdx + 1}</span>
                          {h}
                        </p>
                      ))}
                    </div>
                  )}

                  {revealedBrute[idx] && prob.bruteForce && (
                    <div className="p-3.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40">
                      <span className="text-[11px] font-mono font-bold uppercase text-amber-700 dark:text-amber-300 block mb-1">
                        Brute-Force Approach
                      </span>
                      <p className="text-xs font-sans text-ink dark:text-zinc-300 leading-relaxed">
                        {prob.bruteForce}
                      </p>
                    </div>
                  )}

                  {revealedOptimized[idx] && prob.optimized && (
                    <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/40 space-y-1">
                      <span className="text-[11px] font-mono font-bold uppercase text-emerald-700 dark:text-emerald-300 block">
                        Optimized Approach
                      </span>
                      <p className="text-xs font-sans text-ink dark:text-zinc-300 leading-relaxed">
                        {prob.optimized}
                      </p>
                      {prob.complexity && (
                        <p className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 pt-1">
                          Complexity: {prob.complexity}
                        </p>
                      )}
                    </div>
                  )}

                  {revealedCode[idx] && prob.javaSolution && (
                    <CodeBlock code={prob.javaSolution} language="java" title={`${prob.title}.java`} />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
