"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Compass,
  ArrowRight,
  PlaySquare,
  Sparkles,
  Layers,
  Code,
  CheckCircle2,
  TrendingUp,
  Cpu,
  Bookmark,
  Zap,
  LayoutGrid,
  Type,
  Link2,
  ListOrdered,
  Hash,
  GitFork,
  Network,
  RotateCcw,
  GitBranch,
  Terminal,
  Clock,
  BookOpen
} from "lucide-react";
import { DSA_TOPICS, TOTAL_STATS } from "@/data/topics";
import AlgorithmVisualizerHub from "@/components/visualizers/AlgorithmVisualizerHub";

const ICON_MAP = {
  Compass,
  LayoutGrid,
  Type,
  Link2,
  Layers,
  ListOrdered,
  Hash,
  GitFork,
  Network,
  RotateCcw,
  Zap,
  Cpu
};

export default function HomePage() {
  const [activePreview, setActivePreview] = useState("binary-search");

  const featuredVisualizations = [
    { id: "binary-search", label: "Binary Search", category: "arrays" },
    { id: "two-pointers", label: "Two Pointers", category: "arrays" },
    { id: "sliding-window", label: "Sliding Window", category: "arrays" },
    { id: "dutch-national-flag", label: "Dutch National Flag", category: "arrays" },
    { id: "singly-linked-list", label: "Linked List", category: "linked-lists" },
    { id: "balanced-parentheses", label: "Balanced Parentheses", category: "stacks" },
    { id: "binary-tree-traversals", label: "Tree Traversal", category: "trees" },
    { id: "bfs-traversal", label: "BFS Graph", category: "graphs" },
    { id: "knapsack-01", label: "0/1 Knapsack", category: "dynamic-programming" }
  ];

  const roadmapPhases = [
    {
      phase: "Stage 01",
      title: "Foundations & Linear Structures",
      tag: "Beginner",
      description: "Master asymptotic Big O notation, memory layouts, arrays, strings, two pointers, and node pointers.",
      topics: ["Time & Space Complexity", "Two Pointers & Sliding Window", "Prefix Sum & Dutch Flag", "Singly & Doubly Linked Lists"]
    },
    {
      phase: "Stage 02",
      title: "Abstract Types & Hash Maps",
      tag: "Intermediate",
      description: "Explore LIFO call stacks, FIFO queues, circular buffers, hash functions, and monotonic structures.",
      topics: ["Balanced Parentheses", "Monotonic Stack & Queue", "Hash Tables & Collision Handling", "Subarray Sum Equals K"]
    },
    {
      phase: "Stage 03",
      title: "Hierarchical & Network Structures",
      tag: "Advanced",
      description: "Navigate recursive tree traversals, Binary Search Trees, graph representations, and shortest paths.",
      topics: ["Binary Trees & In/Pre/Post", "Binary Search Trees (BST)", "Graph BFS & DFS", "Dijkstra & Minimum Spanning Trees"]
    },
    {
      phase: "Stage 04",
      title: "Paradigms & Dynamic Programming",
      tag: "Expert",
      description: "Tackle combinatorial state spaces, search pruning, memoization tables, and tabulation transitions.",
      topics: ["Recursion Tree & Backtracking", "N-Queens & Permutations", "Greedy Intervals & Scheduling", "0/1 Knapsack & LCS"]
    }
  ];

  return (
    <div className="flex flex-col w-full bg-cream dark:bg-[#151221] transition-colors">
      {/* 1. Hero Section */}
      <section className="relative pt-16 pb-14 md:pt-24 md:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          {/* Editorial badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200 dark:border-lavender-800 text-ink dark:text-zinc-200 text-xs font-mono mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-lavender-600 animate-pulse" />
            <span className="font-semibold text-lavender-700 dark:text-lavender-300">Warm Cream & Lavender-Blue</span>
            <span className="text-ink-muted dark:text-zinc-500">•</span>
            <span>Interactive Data Structures & Algorithms Lab</span>
          </div>

          {/* Main Display Heading */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink dark:text-white leading-[1.08]">
            Understand DSA.{" "}
            <span className="text-lavender-700 dark:text-lavender-300 italic font-normal">
              Visualize Every Algorithm.
            </span>
          </h1>

          {/* Supporting Description */}
          <p className="mt-6 text-base sm:text-lg text-ink-muted dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed font-sans">
            Explore data structures, understand algorithms and watch every operation unfold through step-by-step interactive animations, executable Java implementations, and curated LeetCode problems.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/explore"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              Start Exploring <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/roadmap"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-[#1E1B2E] hover:bg-cream dark:hover:bg-zinc-800 text-ink dark:text-white border border-lavender-200/80 dark:border-lavender-900/60 font-medium text-sm transition-all shadow-xs cursor-pointer"
            >
              <GitBranch className="w-4 h-4 text-lavender-600 dark:text-lavender-300" /> Expandable Tree Roadmap
            </Link>
          </div>
        </div>

        {/* Visual Composition Representing Data Structures */}
        <div className="mt-14 max-w-5xl mx-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Visual element 1: Array pointers */}
            <div className="p-4 rounded-2xl bg-cream/40 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800">
              <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted dark:text-zinc-400 mb-3">
                <span>ARRAY TWO-POINTERS</span>
                <span className="text-lavender-700 dark:text-lavender-300 font-bold">left: 0 • right: 4</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                {[12, 24, 36, 48, 60].map((val, idx) => (
                  <div
                    key={idx}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono text-xs font-bold border transition ${
                      idx === 2
                        ? "bg-lavender-600 text-white border-lavender-600 shadow-sm scale-105"
                        : idx === 0 || idx === 4
                        ? "bg-lavender-100 dark:bg-lavender-950/60 text-lavender-700 dark:text-lavender-300 border-lavender-300 dark:border-lavender-800"
                        : "bg-white dark:bg-zinc-800 text-ink dark:text-zinc-200 border-lavender-200 dark:border-zinc-700"
                    }`}
                  >
                    {val}
                  </div>
                ))}
              </div>
              <div className="mt-3 text-center text-[10px] font-mono text-ink-muted dark:text-zinc-400">
                Logarithmic and linear search boundaries
              </div>
            </div>

            {/* Visual element 2: Linked List chain */}
            <div className="p-4 rounded-2xl bg-cream/40 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800">
              <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted dark:text-zinc-400 mb-3">
                <span>POINTER RE-LINKING</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">head ➔ next</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                {["10", "25", "40"].map((v, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-lavender-200 dark:border-zinc-700 font-mono text-xs font-bold text-ink dark:text-zinc-100 shadow-xs">
                      {v}
                    </div>
                    {i < 2 ? (
                      <span className="text-lavender-600 font-bold text-xs">➔</span>
                    ) : (
                      <span className="text-[10px] font-mono text-rose-500 font-semibold">null</span>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-3 text-center text-[10px] font-mono text-ink-muted dark:text-zinc-400">
                Constant-time O(1) dynamic pointer mutation
              </div>
            </div>

            {/* Visual element 3: Complexity Stamp */}
            <div className="p-4 rounded-2xl bg-cream/40 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800">
              <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted dark:text-zinc-400 mb-3">
                <span>ASYMPTOTIC ANALYSIS</span>
                <span className="text-lavender-700 dark:text-lavender-300 font-bold">Big O Bounds</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="p-2 rounded-lg bg-white dark:bg-zinc-800 border border-lavender-200 dark:border-zinc-700">
                  <div className="text-[9px] font-mono text-ink-muted dark:text-zinc-400 uppercase">Avg Time</div>
                  <div className="text-sm font-mono font-bold text-lavender-700 dark:text-lavender-300">O(n log n)</div>
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-zinc-800 border border-lavender-200 dark:border-zinc-700">
                  <div className="text-[9px] font-mono text-ink-muted dark:text-zinc-400 uppercase">Aux Space</div>
                  <div className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">O(1)</div>
                </div>
              </div>
              <div className="mt-3 text-center text-[10px] font-mono text-ink-muted dark:text-zinc-400">
                Rigorous time and space complexity models
              </div>
            </div>
          </div>
        </div>

        {/* Live Content Statistics Bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 shadow-xs text-center">
            <div className="text-3xl font-extrabold text-lavender-600 dark:text-lavender-300 font-display">
              {TOTAL_STATS.topicsCount}
            </div>
            <div className="text-[11px] text-ink-muted dark:text-zinc-400 mt-1 font-mono uppercase tracking-wider">
              Core Modules
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 shadow-xs text-center">
            <div className="text-3xl font-extrabold text-ink dark:text-white font-display">
              {TOTAL_STATS.algorithmsCount}+
            </div>
            <div className="text-[11px] text-ink-muted dark:text-zinc-400 mt-1 font-mono uppercase tracking-wider">
              Total Algorithms
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 shadow-xs text-center">
            <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-display">
              {TOTAL_STATS.visualizersCount}
            </div>
            <div className="text-[11px] text-ink-muted dark:text-zinc-400 mt-1 font-mono uppercase tracking-wider">
              Live Visualizers
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 shadow-xs text-center">
            <div className="text-3xl font-extrabold text-amber-600 dark:text-amber-400 font-display">
              {TOTAL_STATS.practiceProblemsCount}+
            </div>
            <div className="text-[11px] text-ink-muted dark:text-zinc-400 mt-1 font-mono uppercase tracking-wider">
              LeetCode Problems
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Visualizations Interactive Showcase */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-lavender-700 dark:text-lavender-300 uppercase tracking-wider mb-1 font-semibold">
              <PlaySquare className="w-4 h-4" /> Interactive Lab Preview
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-ink dark:text-white tracking-tight">
              Featured Algorithm Visualizations
            </h2>
            <p className="text-sm text-ink-muted dark:text-zinc-400 mt-1 font-sans">
              Test live execution states with real step-by-step algorithms.
            </p>
          </div>

          <Link
            href="/visualizers"
            className="flex items-center gap-1.5 text-xs font-mono font-semibold text-lavender-700 dark:text-lavender-300 hover:underline"
          >
            Explore all Visualizers <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Algorithm Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {featuredVisualizations.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePreview(item.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition border font-sans cursor-pointer ${
                activePreview === item.id
                  ? "bg-lavender-600 text-white border-lavender-600 shadow-xs"
                  : "bg-white dark:bg-[#1E1B2E] text-ink dark:text-zinc-200 border-lavender-200 dark:border-zinc-800 hover:border-lavender-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Live Visualizer Hub */}
        <div className="w-full">
          <AlgorithmVisualizerHub
            algorithmId={activePreview}
            title={featuredVisualizations.find((v) => v.id === activePreview)?.label || "Algorithm Visualizer"}
          />
        </div>
      </section>

      {/* 3. Featured DSA Categories Grid */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-block text-xs font-mono uppercase tracking-wider text-lavender-700 dark:text-lavender-300 bg-lavender-100 dark:bg-lavender-900/40 px-3.5 py-1 rounded-full border border-lavender-200 dark:border-lavender-800 mb-3 font-semibold">
            Complete Curriculum
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-ink dark:text-white tracking-tight">
            Explore All 12 DSA Categories
          </h2>
          <p className="text-sm text-ink-muted dark:text-zinc-400 mt-2 max-w-2xl mx-auto font-sans">
            Each topic provides foundational theory, step-by-step algorithms, visual animations, and Java implementations.
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DSA_TOPICS.map((topic) => {
            const Icon = ICON_MAP[topic.icon] || LayoutGrid;

            return (
              <Link
                key={topic.id}
                href={`/${topic.slug}`}
                className="group p-6 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 hover:border-lavender-400 dark:hover:border-lavender-600 transition-all duration-200 shadow-xs hover:shadow-md hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-lavender-100 dark:bg-lavender-900/50 text-lavender-700 dark:text-lavender-300 border border-lavender-200 dark:border-lavender-800 transition-transform duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-ink-muted dark:text-zinc-500">
                      {topic.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-display text-ink dark:text-white group-hover:text-lavender-700 dark:group-hover:text-lavender-300 transition-colors">
                    {topic.title}
                  </h3>

                  <p className="text-xs text-ink-muted dark:text-zinc-400 mt-2 line-clamp-3 leading-relaxed font-sans">
                    {topic.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-lavender-100 dark:border-zinc-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-ink-muted dark:text-zinc-400">
                    {topic.subtopics?.length || 0} Topics
                  </span>
                  <span className="text-lavender-700 dark:text-lavender-300 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Structured Roadmap Promo */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/80 dark:border-lavender-900/60 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-lavender-700 dark:text-lavender-300 bg-lavender-100 dark:bg-lavender-900/40 px-3 py-1 rounded-full border border-lavender-200 dark:border-lavender-800 inline-block mb-3">
              Expandable Learning Tree
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-white">
              Not sure where to begin? Follow the 15-Step Roadmap.
            </h2>
            <p className="font-sans text-sm text-ink-muted dark:text-zinc-400 mt-2 leading-relaxed">
              Our hierarchical learning tree breaks DSA into 15 logical topics starting from programming fundamentals and Big O analysis, expanding down to dynamic programming. Track your progress directly in your browser.
            </p>
          </div>

          <Link
            href="/roadmap"
            className="px-6 py-3.5 rounded-2xl bg-lavender-600 hover:bg-lavender-700 text-white font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shrink-0 shadow-md hover:shadow-lg transition cursor-pointer"
          >
            <GitBranch className="w-4 h-4" /> Open Learning Tree
          </Link>
        </div>
      </section>
    </div>
  );
}
