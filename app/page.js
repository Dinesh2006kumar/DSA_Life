"use client";

import Link from "next/link";
import { useState } from "react";
import { DSA_TOPICS, TOTAL_STATS } from "@/data/topics";
import {
  Search,
  X,
  ArrowRight,
  Compass,
  LayoutGrid,
  Type,
  ArrowUpDown,
  Link2,
  Layers,
  ListOrdered,
  Hash,
  GitFork,
  Network,
  RotateCcw,
  Zap,
  Cpu,
  Binary,
  TreePine,
  Repeat,
  BookOpen,
  GitBranch,
  PlaySquare
} from "lucide-react";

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

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTopics = DSA_TOPICS.filter((topic) => {
    if (!normalizedQuery) return true;
    return (
      topic.title.toLowerCase().includes(normalizedQuery) ||
      topic.description.toLowerCase().includes(normalizedQuery) ||
      topic.subtopics?.some((s) => s.title.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <div className="flex flex-col w-full bg-cream dark:bg-[var(--background)] transition-colors min-h-[80vh]">
      {/* Hero Section */}
      <section className="pt-12 pb-8 md:pt-16 md:pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200 dark:border-lavender-800 text-lavender-700 dark:text-lavender-200 text-xs font-mono font-semibold mb-4">
          <span>{TOTAL_STATS.topicsCount} Categories</span>
          <span className="text-lavender-400">•</span>
          <span>{TOTAL_STATS.algorithmsCount} Java Lessons</span>
          <span className="text-lavender-400">•</span>
          <span>{TOTAL_STATS.visualizersCount} Interactive Visualizers</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink dark:text-white leading-[1.1]">
          Master Data Structures{" "}
          <span className="text-lavender-700 dark:text-lavender-300">&amp;</span>{" "}
          Algorithms
        </h1>

        <p className="mt-4 text-sm sm:text-base text-ink-muted dark:text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed font-sans">
          An intermediate-level, Java-first DSA platform with clear intuition, step-by-step dry runs, complexity analysis, and interactive execution visualizers.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white font-semibold text-sm shadow-soft hover:shadow-card transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 focus-visible:ring-offset-2"
          >
            <span>Start Exploring</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/roadmap"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[var(--surface)] hover:bg-lavender-50 dark:hover:bg-zinc-800 text-ink dark:text-white border border-lavender-200 dark:border-[var(--border)] font-medium text-sm shadow-soft transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 focus-visible:ring-offset-2"
          >
            <GitBranch className="w-4 h-4 text-lavender-600 dark:text-lavender-300" />
            <span>Learning Roadmap</span>
          </Link>

          <Link
            href="/visualizers"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[var(--surface)] hover:bg-lavender-50 dark:hover:bg-zinc-800 text-ink dark:text-white border border-lavender-200 dark:border-[var(--border)] font-medium text-sm shadow-soft transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 focus-visible:ring-offset-2"
          >
            <PlaySquare className="w-4 h-4 text-lavender-600 dark:text-lavender-300" />
            <span>Visualizers</span>
          </Link>
        </div>
      </section>

      {/* Curriculum Directory Header & Filter */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pb-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-lavender-200/60 dark:border-[var(--border)]">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink dark:text-white">
              Curriculum Categories
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted dark:text-[var(--text-secondary)] font-sans mt-0.5">
              Showing {filteredTopics.length} of {DSA_TOPICS.length} core topics. Select a category to view its overview and lessons.
            </p>
          </div>

          <div className="w-full sm:w-72 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-lavender-500 dark:text-lavender-300 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter topics or subtopics..."
              aria-label="Filter DSA topics or subtopics"
              className="w-full pl-10 pr-9 py-2 rounded-xl bg-white dark:bg-[var(--surface)] text-ink dark:text-white text-sm font-sans border border-lavender-200 dark:border-[var(--border)] focus:outline-none focus:border-lavender-500 dark:focus:border-lavender-300 focus:ring-2 focus:ring-lavender-200/40 dark:focus:ring-lavender-800/30 transition placeholder:text-ink-muted dark:placeholder:text-[var(--text-muted)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-ink-muted hover:text-ink dark:hover:text-white transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 18 Canonical Category Cards (3x6 balanced desktop grid, 2x9 tablet, 1-col mobile) */}
        {filteredTopics.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-white dark:bg-[var(--surface)] border border-lavender-200/60 dark:border-[var(--border)]">
            <p className="text-sm text-ink-muted dark:text-[var(--text-muted)] font-sans">
              No categories match &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-3 text-xs font-mono font-semibold text-lavender-700 dark:text-lavender-300 hover:underline cursor-pointer"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTopics.map((topic) => {
              const Icon = ICON_MAP[topic.icon] || LayoutGrid;
              return (
                <Link
                  key={topic.id}
                  href={`/${topic.slug}`}
                  className="group interactive-card p-6 rounded-2xl bg-white dark:bg-[var(--surface)] border border-lavender-200/70 dark:border-[var(--border)] hover:border-lavender-400 dark:hover:border-lavender-500 shadow-soft hover:shadow-card flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 focus-visible:ring-offset-2"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-lavender-100 dark:bg-lavender-900/50 text-lavender-700 dark:text-lavender-300 border border-lavender-200/70 dark:border-lavender-800 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-ink-muted dark:text-[var(--text-muted)]">
                        {topic.number} • {topic.subtopics?.length || 0} lessons
                      </span>
                    </div>

                    <h3 className="text-base font-bold font-display text-ink dark:text-white group-hover:text-lavender-700 dark:group-hover:text-lavender-300 transition-colors">
                      {topic.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-muted dark:text-[var(--text-secondary)] mt-2 leading-relaxed font-sans line-clamp-2">
                      {topic.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-lavender-100 dark:border-zinc-800 flex items-center justify-between text-xs font-mono">
                    <span className="text-ink-muted dark:text-[var(--text-muted)]">
                      Overview &amp; Lessons
                    </span>
                    <span className="text-lavender-700 dark:text-lavender-300 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Open <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
