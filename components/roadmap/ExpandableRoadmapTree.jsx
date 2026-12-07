"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  LayoutGrid,
  Type,
  Search,
  ArrowUpDown,
  Link2,
  Layers,
  ListOrdered,
  Hash,
  RotateCcw,
  Workflow,
  GitFork,
  Network,
  Target,
  Boxes,
  TreePine,
  Repeat,
  Binary,
  Zap,
  Cpu,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  PlaySquare,
  Sparkles,
  BookOpen,
  Clock,
  ArrowRight,
  RotateCcw as ResetIcon,
  ChevronsUpDown,
  ChevronsDownUp
} from "lucide-react";
import { EXPANDABLE_ROADMAP_TOPICS } from "@/data/expandableRoadmapData";

const ICON_MAP = {
  Compass,
  LayoutGrid,
  Type,
  Search,
  ArrowUpDown,
  Link2,
  Layers,
  ListOrdered,
  Hash,
  RotateCcw,
  Workflow,
  GitFork,
  Network,
  Target,
  Boxes,
  TreePine,
  Repeat,
  Binary,
  Zap,
  Cpu,
  BookOpen
};

export default function ExpandableRoadmapTree() {
  // Store expanded states for main topics
  const [expandedTopics, setExpandedTopics] = useState({
    foundations: true // Start with foundations open by default to welcome beginners
  });

  // Store completed subtopic IDs in localStorage
  const [completedSubtopics, setCompletedSubtopics] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  // Load progress from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("dsa_tree_roadmap_progress");
        if (stored) {
          setCompletedSubtopics(JSON.parse(stored));
        }
      } catch {
        setCompletedSubtopics({});
      }
    }
  }, []);

  // Toggle single topic expand/collapse
  const toggleTopic = (topicId) => {
    setExpandedTopics((prev) => ({
      ...prev,
      [topicId]: !prev[topicId]
    }));
  };

  // Expand all topics
  const expandAll = () => {
    const all = {};
    EXPANDABLE_ROADMAP_TOPICS.forEach((t) => {
      all[t.id] = true;
    });
    setExpandedTopics(all);
  };

  // Collapse all topics
  const collapseAll = () => {
    setExpandedTopics({});
  };

  // Toggle subtopic completion
  const toggleSubtopicCompleted = (subtopicId, e) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = {
      ...completedSubtopics,
      [subtopicId]: !completedSubtopics[subtopicId]
    };
    setCompletedSubtopics(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("dsa_tree_roadmap_progress", JSON.stringify(updated));
    }
  };

  // Reset all progress
  const resetProgress = () => {
    if (confirm("Reset all marked progress in the learning tree?")) {
      setCompletedSubtopics({});
      if (typeof window !== "undefined") {
        localStorage.removeItem("dsa_tree_roadmap_progress");
      }
    }
  };

  // Total subtopic calculation
  const totalSubtopics = useMemo(() => {
    return EXPANDABLE_ROADMAP_TOPICS.reduce((acc, t) => acc + (t.subtopics?.length || 0), 0);
  }, []);

  const completedCount = useMemo(() => {
    return Object.values(completedSubtopics).filter(Boolean).length;
  }, [completedSubtopics]);

  const progressPercentage = Math.round((completedCount / (totalSubtopics || 1)) * 100);

  // Filter topics based on search
  const filteredTopics = useMemo(() => {
    if (!searchQuery.trim()) return EXPANDABLE_ROADMAP_TOPICS;
    const q = searchQuery.toLowerCase();
    return EXPANDABLE_ROADMAP_TOPICS.filter((topic) => {
      const matchTopic = topic.title.toLowerCase().includes(q) || topic.description.toLowerCase().includes(q);
      const matchSubtopic = topic.subtopics?.some(
        (sub) => sub.title.toLowerCase().includes(q) || sub.description.toLowerCase().includes(q)
      );
      return matchTopic || matchSubtopic;
    });
  }, [searchQuery]);

  return (
    <div className="w-full max-w-5xl mx-auto py-8 px-4 sm:px-6">
      {/* Overview & Progress Summary Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 shadow-sm mb-8 transition-colors">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender-100 dark:bg-lavender-900/40 text-lavender-700 dark:text-lavender-200 text-xs font-mono font-semibold mb-3 border border-lavender-200 dark:border-lavender-800">
              <Sparkles className="w-3.5 h-3.5 text-lavender-500" />
              <span>Step-by-Step Learning Hierarchy</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-white">
              Expandable DSA Learning Tree
            </h2>
            <p className="font-sans text-sm text-ink-muted dark:text-zinc-400 mt-1 max-w-2xl">
              {EXPANDABLE_ROADMAP_TOPICS.length} structured core topics arranged in natural pedagogical order. Expand any topic to inspect its ordered subtopics, track completed concepts, and launch directly into interactive lessons.
            </p>
          </div>

          {/* Quick Progress Indicator */}
          <div className="flex flex-col items-start md:items-end gap-2 min-w-[200px]">
            <div className="flex items-baseline gap-2 font-mono">
              <span className="text-2xl font-bold text-lavender-600 dark:text-lavender-300">
                {completedCount}
              </span>
              <span className="text-xs text-ink-muted dark:text-zinc-400">
                / {totalSubtopics} Topics ({progressPercentage}%)
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-cream-dark/50 dark:bg-zinc-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-lavender-400 to-lavender-600 transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Controls Toolbar */}
        <div className="mt-6 pt-6 border-t border-cream-dark/60 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={expandAll}
              className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium bg-cream dark:bg-zinc-800/80 hover:bg-lavender-50 dark:hover:bg-zinc-700 text-ink dark:text-zinc-200 border border-lavender-200/50 dark:border-zinc-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ChevronsUpDown className="w-3.5 h-3.5 text-lavender-500" />
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium bg-cream dark:bg-zinc-800/80 hover:bg-lavender-50 dark:hover:bg-zinc-700 text-ink dark:text-zinc-200 border border-lavender-200/50 dark:border-zinc-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ChevronsDownUp className="w-3.5 h-3.5 text-lavender-500" />
              Collapse All
            </button>
            {completedCount > 0 && (
              <button
                onClick={resetProgress}
                className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium bg-cream dark:bg-zinc-800/80 hover:bg-red-50 dark:hover:bg-red-950/30 text-ink-muted hover:text-red-600 border border-lavender-200/50 dark:border-zinc-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Reset progress"
              >
                <ResetIcon className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted dark:text-zinc-500" />
            <input
              type="text"
              placeholder="Filter topics or subtopics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs font-mono bg-cream dark:bg-zinc-800 text-ink dark:text-zinc-100 border border-lavender-200/50 dark:border-zinc-700 focus:outline-none focus:border-lavender-400 dark:focus:border-lavender-500 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Connected Tree Container */}
      <div className="relative pl-4 sm:pl-8 border-l-2 border-lavender-200 dark:border-lavender-900/60 space-y-6">
        {filteredTopics.map((topic, index) => {
          const IconComponent = ICON_MAP[topic.icon] || Compass;
          const isExpanded = !!expandedTopics[topic.id];
          const subtopics = topic.subtopics || [];
          const topicCompletedCount = subtopics.filter((s) => completedSubtopics[s.id]).length;
          const isTopicFullyCompleted = subtopics.length > 0 && topicCompletedCount === subtopics.length;

          return (
            <div key={topic.id} className="relative group">
              {/* Branch connector line from trunk */}
              <div
                className={`absolute -left-[18px] sm:-left-[34px] top-6 w-4 sm:w-8 h-0.5 transition-colors ${
                  isExpanded
                    ? "bg-lavender-400 dark:bg-lavender-500"
                    : "bg-lavender-200 dark:bg-lavender-900/60"
                }`}
              />

              {/* Node Trunk Dot */}
              <div
                className={`absolute -left-[23px] sm:-left-[39px] top-5 w-3 h-3 rounded-full border-2 transition-all ${
                  isTopicFullyCompleted
                    ? "bg-emerald-500 border-white dark:border-zinc-900 shadow-sm"
                    : isExpanded
                    ? "bg-lavender-600 border-white dark:border-zinc-900 ring-4 ring-lavender-200 dark:ring-lavender-950/60"
                    : "bg-white dark:bg-zinc-900 border-lavender-300 dark:border-lavender-700"
                }`}
              />

              {/* Parent Topic Card Header (Accessible Expandable Button) */}
              <button
                type="button"
                onClick={() => toggleTopic(topic.id)}
                aria-expanded={isExpanded}
                className={`w-full text-left rounded-2xl border transition-all cursor-pointer p-4 sm:p-5 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 ${
                  isExpanded
                    ? "bg-white dark:bg-[#152E2A] border-lavender-300 dark:border-lavender-800 shadow-md ring-1 ring-lavender-200/50 dark:ring-lavender-900/20"
                    : "bg-white/80 dark:bg-[#152E2A]/60 hover:bg-white dark:hover:bg-[#152E2A] border-lavender-200/60 dark:border-zinc-800 hover:border-lavender-300 dark:hover:border-lavender-700 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Topic Number Tag */}
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-colors ${
                        topic.isStart
                          ? "bg-lavender-600 text-white shadow-sm"
                          : isExpanded
                          ? "bg-lavender-100 dark:bg-lavender-900/50 text-lavender-700 dark:text-lavender-200"
                          : "bg-cream dark:bg-zinc-800 text-ink-muted dark:text-zinc-400"
                      }`}
                    >
                      {String(topic.order).padStart(2, "0")}
                    </div>

                    {/* Topic Title & Badges */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base sm:text-lg font-bold text-ink dark:text-white truncate">
                          {topic.title}
                        </h3>

                        {topic.isStart && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-lavender-500 text-white animate-pulse">
                            Start Here
                          </span>
                        )}

                        {isTopicFullyCompleted && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            Completed
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-ink-muted dark:text-zinc-400 font-sans">
                        <span className="flex items-center gap-1 font-mono text-[11px]">
                          <Clock className="w-3 h-3 text-lavender-400" />
                          {topic.estimatedTime}
                        </span>
                        <span>•</span>
                        <span className="font-mono text-[11px]">
                          {subtopics.length} subtopics
                        </span>
                        {topic.prereqLabels?.length > 0 && (
                          <>
                            <span>•</span>
                            <span className="text-[11px] text-lavender-600 dark:text-lavender-300">
                              Prereq: {topic.prereqLabels[0]}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right side: completion status + expand chevron */}
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline-block font-mono text-xs text-ink-muted dark:text-zinc-400">
                      {topicCompletedCount} / {subtopics.length}
                    </span>
                    <div
                      className={`p-1.5 rounded-lg border transition-transform duration-200 ${
                        isExpanded
                          ? "bg-lavender-100 dark:bg-lavender-900/60 text-lavender-700 dark:text-lavender-200 border-lavender-300 dark:border-lavender-700 rotate-180"
                          : "bg-cream dark:bg-zinc-800 text-ink-muted dark:text-zinc-400 border-lavender-200/60 dark:border-zinc-700"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </button>

              {/* Expandable Subtopics Subtree */}
              {isExpanded && (
                <div className="mt-3 pl-4 sm:pl-8 relative">
                  {/* Vertical branch connector line */}
                  <div className="absolute left-2 sm:left-4 top-0 bottom-4 w-0.5 bg-lavender-200/80 dark:bg-lavender-900/40" />

                  <div className="space-y-2.5 pt-1">
                    {subtopics.map((sub, sIdx) => {
                      const isCompleted = !!completedSubtopics[sub.id];

                      return (
                        <div key={sub.id} className="relative group/item flex items-center gap-2">
                          {/* Horizontal sub-connector */}
                          <div className="absolute -left-2 sm:-left-4 top-1/2 w-2 sm:w-4 h-0.5 bg-lavender-200/80 dark:bg-lavender-900/40" />

                          {/* Subtopic Card Container (Link + Completion Toggle Siblings) */}
                          <div
                            className={`flex-1 rounded-xl p-3 sm:p-3.5 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                              isCompleted
                                ? "bg-white/60 dark:bg-[#152E2A]/40 border-lavender-200/50 dark:border-zinc-800 hover:border-lavender-300 text-ink-muted dark:text-zinc-400"
                                : "bg-white dark:bg-[#152E2A] border-lavender-200/80 dark:border-zinc-800 hover:border-lavender-400 dark:hover:border-lavender-600 shadow-sm hover:shadow-md"
                            }`}
                          >
                            <Link
                              href={sub.href}
                              className="flex items-center gap-3 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 rounded-lg"
                            >
                              {/* Subtopic number pill */}
                              <span className="w-5 h-5 rounded-full bg-cream-dark dark:bg-zinc-800 text-[10px] font-mono font-bold flex items-center justify-center text-ink-muted dark:text-zinc-400 shrink-0">
                                {sub.order}
                              </span>

                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span
                                    className={`font-sans font-semibold text-sm ${
                                      isCompleted
                                        ? "line-through text-ink-muted dark:text-zinc-500"
                                        : "text-ink dark:text-zinc-100 group-hover/item:text-lavender-700 dark:group-hover/item:text-lavender-300"
                                    }`}
                                  >
                                    {sub.title}
                                  </span>

                                  {sub.hasVisualizer && (
                                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-lavender-100 dark:bg-lavender-950/60 text-lavender-700 dark:text-lavender-300 border border-lavender-200 dark:border-lavender-800 flex items-center gap-1">
                                      <PlaySquare className="w-2.5 h-2.5" />
                                      Visualizer
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-ink-muted dark:text-zinc-400 line-clamp-1 mt-0.5">
                                  {sub.description}
                                </p>
                              </div>
                            </Link>

                            <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                              <span
                                className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase font-medium ${
                                  sub.difficulty === "Easy"
                                    ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50"
                                    : sub.difficulty === "Medium"
                                    ? "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200/50"
                                    : "bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200/50"
                                }`}
                              >
                                {sub.difficulty}
                              </span>

                              {/* Toggle completion status button */}
                              <button
                                type="button"
                                onClick={(e) => toggleSubtopicCompleted(sub.id, e)}
                                title={isCompleted ? "Mark incomplete" : "Mark as completed"}
                                aria-label={isCompleted ? `Mark ${sub.title} incomplete` : `Mark ${sub.title} as completed`}
                                className={`p-1 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 ${
                                  isCompleted
                                    ? "text-emerald-500 hover:text-emerald-600"
                                    : "text-lavender-300 hover:text-lavender-500 dark:text-zinc-600 dark:hover:text-zinc-400"
                                }`}
                              >
                                {isCompleted ? (
                                  <CheckCircle2 className="w-4 h-4" />
                                ) : (
                                  <Circle className="w-4 h-4" />
                                )}
                              </button>

                              <Link
                                href={sub.href}
                                aria-label={`Open ${sub.title}`}
                                className="text-lavender-400 opacity-70 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all"
                              >
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
