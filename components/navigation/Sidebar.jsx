"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DSA_TOPICS } from "@/data/topics";
import {
  ChevronDown,
  ChevronRight,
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
  BookOpen,
  Search,
  ArrowUpDown,
  TreePine,
  Repeat,
  Binary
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

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();
  const [expandedTopics, setExpandedTopics] = useState({
    arrays: true,
    trees: true,
    graphs: true
  });

  const toggleTopic = (id) => {
    setExpandedTopics((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 w-72 bg-cream/95 dark:bg-[#0F1F1D] border-r border-lavender-200/60 dark:border-lavender-900/40 pt-20 pb-6 px-4 flex flex-col transition-transform duration-300 md:static md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}
    >
      <div className="flex items-center justify-between mb-4 px-2">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-zinc-400">
          Curriculum Index
        </span>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-lavender-100 dark:bg-lavender-900/40 text-lavender-700 dark:text-lavender-200 border border-lavender-200 dark:border-lavender-800">
          {DSA_TOPICS.length} Categories
        </span>
      </div>

      {/* Navigation Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
        {DSA_TOPICS.map((topic) => {
          const Icon = ICON_MAP[topic.icon] || BookOpen;
          const isExpanded = !!expandedTopics[topic.id];
          const isCurrentCategory = pathname.startsWith(`/${topic.slug}`);

          return (
            <div key={topic.id} className="rounded-2xl transition">
              {/* Category Header Item */}
              <div
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition select-none ${
                  isCurrentCategory
                    ? "bg-white dark:bg-[#152E2A] text-lavender-700 dark:text-lavender-200 font-bold border border-lavender-200 dark:border-lavender-800/80 shadow-xs"
                    : "text-ink-muted dark:text-zinc-300 hover:text-ink dark:hover:text-white hover:bg-white/60 dark:hover:bg-zinc-800/60"
                }`}
                onClick={() => toggleTopic(topic.id)}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-5 h-5 rounded-lg flex items-center justify-center text-lavender-600 dark:text-lavender-300">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="truncate">{topic.title}</span>
                </div>

                <div className="flex items-center gap-1">
                  <span className="font-mono text-[10px] text-ink-muted dark:text-zinc-500">
                    {topic.subtopics?.length || 0}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-lavender-400" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-lavender-400" />
                  )}
                </div>
              </div>

              {/* Subtopics List */}
              {isExpanded && topic.subtopics && (
                <div className="ml-4 pl-3 border-l border-lavender-200/80 dark:border-lavender-900/40 my-1 space-y-0.5">
                  {topic.subtopics.map((sub) => {
                    const subHref = `/${topic.slug}/${sub.slug}`;
                    const isSubActive = pathname === subHref;

                    return (
                      <Link
                        key={sub.id}
                        href={subHref}
                        onClick={() => {
                          if (onClose) onClose();
                        }}
                        className={`block px-2.5 py-1.5 rounded-lg text-xs font-mono transition truncate ${
                          isSubActive
                            ? "bg-lavender-100 dark:bg-lavender-900/60 text-lavender-700 dark:text-lavender-200 font-bold border border-lavender-200 dark:border-lavender-800"
                            : "text-ink-muted dark:text-zinc-400 hover:text-ink dark:hover:text-zinc-200 hover:bg-cream-dark/50 dark:hover:bg-zinc-800/40"
                        }`}
                      >
                        {sub.title}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
