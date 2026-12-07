"use client";

import Link from "next/link";
import { useState } from "react";
import {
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
  Cpu,
  Search,
  X,
  ArrowRight,
  BookOpen,
  ArrowUpDown,
  TreePine,
  Repeat,
  Binary
} from "lucide-react";
import { DSA_TOPICS, TOTAL_STATS } from "@/data/topics";

const ICON_MAP = {
  Compass,
  LayoutGrid,
  Search,
  ArrowUpDown,
  Type,
  Link2,
  Layers,
  ListOrdered,
  Hash,
  GitFork,
  TreePine,
  BookOpen,
  Network,
  Repeat,
  RotateCcw,
  Zap,
  Cpu,
  Binary
};

export default function ExplorePage() {
  const [searchFilter, setSearchFilter] = useState("");

  const q = searchFilter.trim().toLowerCase();
  const filteredTopics = DSA_TOPICS.filter((topic) => {
    if (!q) return true;
    const matchesTitle = topic.title.toLowerCase().includes(q);
    const matchesDesc = topic.description.toLowerCase().includes(q);
    const matchesSub = topic.subtopics?.some((s) => s.title.toLowerCase().includes(q));
    return matchesTitle || matchesDesc || matchesSub;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200 dark:border-lavender-800 text-lavender-700 dark:text-lavender-200 text-xs font-mono mb-3 font-semibold">
          <BookOpen className="w-3.5 h-3.5" /> {DSA_TOPICS.length} Core Modules • {TOTAL_STATS.algorithmsCount} Lessons
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink dark:text-white tracking-tight">
          Explore DSA Curriculum
        </h1>
        <p className="mt-2 text-sm sm:text-base text-ink-muted dark:text-zinc-300 max-w-3xl leading-relaxed font-sans">
          Select any of the {DSA_TOPICS.length} canonical modules to explore intuition, step-by-step dry runs, complexity analysis, and Java implementations.
        </p>

        {/* Filter search bar & live count */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="w-full max-w-md relative">
            <Search className="w-4 h-4 text-ink-muted dark:text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Filter modules or subtopics (e.g. Arrays, Trees, Heap)..."
              aria-label="Filter DSA modules or subtopics"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#152E2A] border border-lavender-200 dark:border-zinc-800 text-sm text-ink dark:text-zinc-100 placeholder-ink-muted focus:outline-none focus:border-lavender-500 font-sans shadow-xs"
            />
            {searchFilter && (
              <button
                type="button"
                onClick={() => setSearchFilter("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-ink-muted hover:text-ink dark:hover:text-white transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <span className="text-xs font-mono text-ink-muted dark:text-zinc-400">
            Showing <strong className="text-ink dark:text-white">{filteredTopics.length}</strong> of{" "}
            <strong className="text-ink dark:text-white">{DSA_TOPICS.length}</strong> modules
          </span>
        </div>
      </div>

      {/* Empty State or Grid of Modules */}
      {filteredTopics.length === 0 ? (
        <div className="p-10 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 text-center">
          <p className="text-sm font-sans text-ink dark:text-zinc-200 font-medium">
            No modules match &ldquo;{searchFilter}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchFilter("")}
            className="mt-3 text-xs font-mono font-semibold text-lavender-700 dark:text-lavender-300 hover:underline cursor-pointer"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic) => {
            const Icon = ICON_MAP[topic.icon] || LayoutGrid;

            return (
              <div
                key={topic.id}
                className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-lavender-900/40 flex flex-col justify-between hover:border-lavender-400 dark:hover:border-lavender-600 transition shadow-xs hover:shadow-md hover:-translate-y-0.5 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-lavender-100 dark:bg-lavender-900/50 text-lavender-700 dark:text-lavender-300 border border-lavender-200 dark:border-lavender-800 transition-transform duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-ink-muted dark:text-zinc-500 font-bold">
                      Module {topic.number}
                    </span>
                  </div>

                  <Link href={`/${topic.slug}`}>
                    <h3 className="text-lg font-bold font-display text-ink dark:text-white group-hover:text-lavender-700 dark:group-hover:text-lavender-300 transition-colors">
                      {topic.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-ink-muted dark:text-zinc-400 mt-2 line-clamp-2 leading-relaxed font-sans">
                    {topic.description}
                  </p>

                  {/* Subtopics pill preview */}
                  <div className="mt-4 pt-3 border-t border-lavender-100 dark:border-zinc-800">
                    <span className="text-[10px] font-mono uppercase text-ink-muted dark:text-zinc-400 font-bold block mb-2">
                      Key Topics ({topic.subtopics?.length || 0})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {topic.subtopics?.slice(0, 4).map((sub) => (
                        <Link
                          key={sub.id}
                          href={`/${topic.slug}/${sub.slug}`}
                          className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-cream dark:bg-zinc-800 hover:bg-lavender-50 dark:hover:bg-zinc-700 text-ink dark:text-zinc-200 hover:text-lavender-700 border border-lavender-200/60 dark:border-zinc-700 transition"
                        >
                          {sub.title}
                        </Link>
                      ))}
                      {topic.subtopics && topic.subtopics.length > 4 && (
                        <Link
                          href={`/${topic.slug}`}
                          className="px-2 py-0.5 text-[11px] font-mono text-lavender-700 dark:text-lavender-300 hover:underline"
                        >
                          +{topic.subtopics.length - 4} more
                        </Link>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-lavender-100 dark:border-zinc-800 flex items-center justify-between text-xs font-mono">
                  <Link
                    href={`/${topic.slug}`}
                    className="text-lavender-700 dark:text-lavender-300 hover:underline flex items-center gap-1 font-semibold group-hover:translate-x-0.5 transition-transform"
                  >
                    Enter Module <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
