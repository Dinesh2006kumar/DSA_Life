"use client";

import { useState } from "react";
import {
  HelpCircle,
  Lightbulb,
  Cpu,
  Footprints,
  Calendar,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronDown
} from "lucide-react";
import { getExplanationForAlgorithm } from "@/data/visualizerExplanations";

export default function VisualizerExplanation({ algorithmId, title, explanation: precomputedExplanation = null }) {
  const explanation = precomputedExplanation || getExplanationForAlgorithm(algorithmId, title);
  const [activeTab, setActiveTab] = useState("overview"); // overview, walkthrough, complexity, proscons

  return (
    <div className="w-full mt-6 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 shadow-sm overflow-hidden transition-colors">
      {/* Header Bar */}
      <div className="px-6 py-4 bg-cream-dark/40 dark:bg-zinc-800/60 border-b border-lavender-200/50 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-lavender-100 dark:bg-lavender-900/50 text-lavender-700 dark:text-lavender-300 border border-lavender-200 dark:border-lavender-800">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-ink dark:text-white">
              Algorithm In-Depth Explanation
            </h3>
            <p className="text-xs text-ink-muted dark:text-zinc-400 font-sans">
              Structured theory, step trace, when to use, and complexity breakdowns
            </p>
          </div>
        </div>

        {/* Tab Pills */}
        <div className="inline-flex p-1 rounded-xl bg-cream dark:bg-zinc-800 border border-lavender-200/50 dark:border-zinc-700 text-xs font-mono">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              activeTab === "overview"
                ? "bg-white dark:bg-[#1E1B2E] text-lavender-700 dark:text-lavender-200 font-bold shadow-xs border border-lavender-200 dark:border-lavender-800"
                : "text-ink-muted dark:text-zinc-400 hover:text-ink"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("walkthrough")}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              activeTab === "walkthrough"
                ? "bg-white dark:bg-[#1E1B2E] text-lavender-700 dark:text-lavender-200 font-bold shadow-xs border border-lavender-200 dark:border-lavender-800"
                : "text-ink-muted dark:text-zinc-400 hover:text-ink"
            }`}
          >
            Walkthrough
          </button>
          <button
            onClick={() => setActiveTab("complexity")}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              activeTab === "complexity"
                ? "bg-white dark:bg-[#1E1B2E] text-lavender-700 dark:text-lavender-200 font-bold shadow-xs border border-lavender-200 dark:border-lavender-800"
                : "text-ink-muted dark:text-zinc-400 hover:text-ink"
            }`}
          >
            Complexity
          </button>
          <button
            onClick={() => setActiveTab("proscons")}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              activeTab === "proscons"
                ? "bg-white dark:bg-[#1E1B2E] text-lavender-700 dark:text-lavender-200 font-bold shadow-xs border border-lavender-200 dark:border-lavender-800"
                : "text-ink-muted dark:text-zinc-400 hover:text-ink"
            }`}
          >
            Pros & Cons
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 sm:p-8 space-y-6">
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. What is this algorithm? */}
            <div className="p-5 rounded-2xl bg-cream/40 dark:bg-zinc-800/40 border border-lavender-200/50 dark:border-zinc-800">
              <div className="flex items-center gap-2 mb-2 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" />
                <span>1. What is this algorithm?</span>
              </div>
              <p className="text-sm font-sans text-ink dark:text-zinc-200 leading-relaxed">
                {explanation.what}
              </p>
            </div>

            {/* 2. Why do we use it? */}
            <div className="p-5 rounded-2xl bg-cream/40 dark:bg-zinc-800/40 border border-lavender-200/50 dark:border-zinc-800">
              <div className="flex items-center gap-2 mb-2 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold uppercase tracking-wider">
                <Lightbulb className="w-4 h-4" />
                <span>2. Why do we use it?</span>
              </div>
              <p className="text-sm font-sans text-ink dark:text-zinc-200 leading-relaxed">
                {explanation.why}
              </p>
            </div>

            {/* 3. How does it work? */}
            <div className="p-5 rounded-2xl bg-cream/40 dark:bg-zinc-800/40 border border-lavender-200/50 dark:border-zinc-800 md:col-span-2">
              <div className="flex items-center gap-2 mb-3 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold uppercase tracking-wider">
                <Cpu className="w-4 h-4" />
                <span>3. How does it work internally?</span>
              </div>
              <pre className="text-xs font-mono text-ink-muted dark:text-zinc-300 whitespace-pre-wrap leading-relaxed bg-white dark:bg-[#151221] p-4 rounded-xl border border-lavender-100 dark:border-zinc-800">
                {explanation.how}
              </pre>
            </div>

            {/* 5. When to use & Edge Cases */}
            <div className="p-5 rounded-2xl bg-cream/40 dark:bg-zinc-800/40 border border-lavender-200/50 dark:border-zinc-800">
              <div className="flex items-center gap-2 mb-2 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold uppercase tracking-wider">
                <Calendar className="w-4 h-4" />
                <span>5. When to use this algorithm</span>
              </div>
              <p className="text-sm font-sans text-ink dark:text-zinc-200 leading-relaxed">
                {explanation.whenToUse}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-cream/40 dark:bg-zinc-800/40 border border-lavender-200/50 dark:border-zinc-800">
              <div className="flex items-center gap-2 mb-2 text-rose-600 dark:text-rose-400 font-mono text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>6. Edge cases to consider</span>
              </div>
              <ul className="space-y-1.5 text-xs font-sans text-ink-muted dark:text-zinc-300">
                {explanation.edgeCases?.map((edge, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{edge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "walkthrough" && (
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-lavender-50/50 dark:bg-lavender-950/20 border border-lavender-200 dark:border-lavender-900/60">
              <div className="flex items-center gap-2 mb-2 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold uppercase tracking-wider">
                <Footprints className="w-4 h-4" />
                <span>4. Step-by-Step Walkthrough (Active Visualizer Example)</span>
              </div>
              <p className="text-sm font-sans text-ink dark:text-zinc-200 leading-relaxed">
                {explanation.walkthrough}
              </p>
            </div>
          </div>
        )}

        {activeTab === "complexity" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-800/50 border border-lavender-200/50 dark:border-zinc-800">
                <span className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                  Best Time
                </span>
                <p className="font-mono text-sm font-bold text-ink dark:text-white mt-1">
                  {explanation.timeComplexity?.best || "O(1)"}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-800/50 border border-lavender-200/50 dark:border-zinc-800">
                <span className="text-[11px] font-mono font-bold text-lavender-600 dark:text-lavender-300 uppercase">
                  Average Time
                </span>
                <p className="font-mono text-sm font-bold text-ink dark:text-white mt-1">
                  {explanation.timeComplexity?.average || "O(n)"}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-800/50 border border-lavender-200/50 dark:border-zinc-800">
                <span className="text-[11px] font-mono font-bold text-rose-600 dark:text-rose-400 uppercase">
                  Worst Time
                </span>
                <p className="font-mono text-sm font-bold text-ink dark:text-white mt-1">
                  {explanation.timeComplexity?.worst || "O(n)"}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-cream/50 dark:bg-zinc-800/50 border border-lavender-200/50 dark:border-zinc-800">
              <div className="flex items-center gap-2 mb-2 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold uppercase tracking-wider">
                <Clock className="w-4 h-4" />
                <span>Space Complexity Analysis</span>
              </div>
              <p className="text-sm font-sans text-ink dark:text-zinc-200 leading-relaxed font-mono">
                {explanation.spaceComplexity}
              </p>
            </div>
          </div>
        )}

        {activeTab === "proscons" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/40">
              <div className="flex items-center gap-2 mb-3 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Advantages</span>
              </div>
              <ul className="space-y-2 text-xs font-sans text-ink dark:text-zinc-200">
                {explanation.advantages?.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/50 dark:border-rose-900/40">
              <div className="flex items-center gap-2 mb-3 text-rose-700 dark:text-rose-400 font-mono text-xs font-bold uppercase tracking-wider">
                <XCircle className="w-4 h-4" />
                <span>Limitations</span>
              </div>
              <ul className="space-y-2 text-xs font-sans text-ink dark:text-zinc-200">
                {explanation.limitations?.map((lim, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">✗</span>
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
