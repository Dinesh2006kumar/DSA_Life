"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, BookOpen, PlaySquare, Code } from "lucide-react";
import { DSA_TOPICS } from "@/data/topics";
import { ALGORITHMS } from "@/data/algorithms";
import { PRACTICE_PROBLEMS } from "@/data/practiceProblems";

export default function GlobalSearchModal({ isOpen, onClose }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  // Close on Escape key or Ctrl+K toggle
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normalizedQuery = query.toLowerCase().trim();

  // Search in Algorithms
  const matchingAlgorithms = Object.values(ALGORITHMS).filter((algo) => {
    if (!normalizedQuery) return false;
    return (
      algo.title.toLowerCase().includes(normalizedQuery) ||
      algo.subcategory.toLowerCase().includes(normalizedQuery) ||
      algo.categoryTitle.toLowerCase().includes(normalizedQuery) ||
      algo.shortDescription.toLowerCase().includes(normalizedQuery)
    );
  });

  // Search in Topics & Subtopics
  const matchingTopics = [];
  if (normalizedQuery) {
    DSA_TOPICS.forEach((topic) => {
      if (
        topic.title.toLowerCase().includes(normalizedQuery) ||
        topic.description.toLowerCase().includes(normalizedQuery)
      ) {
        matchingTopics.push({
          title: topic.title,
          href: `/${topic.slug}`,
          type: "Category"
        });
      }
      topic.subtopics?.forEach((sub) => {
        if (sub.title.toLowerCase().includes(normalizedQuery)) {
          matchingTopics.push({
            title: `${sub.title} (${topic.title})`,
            href: `/${topic.slug}/${sub.slug}`,
            type: "Topic"
          });
        }
      });
    });
  }

  // Search in Practice Problems
  const matchingProblems = PRACTICE_PROBLEMS.filter((p) => {
    if (!normalizedQuery) return false;
    return (
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.category.toLowerCase().includes(normalizedQuery) ||
      p.pattern.toLowerCase().includes(normalizedQuery)
    );
  });

  const totalResults =
    matchingAlgorithms.length + matchingTopics.length + matchingProblems.length;

  const handleSelect = (href) => {
    onClose();
    router.push(href);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-espresso-primary/40 dark:bg-black/60 backdrop-blur-sm">
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#FAF7F0] dark:bg-[#292622] border border-[#E6DED3] dark:border-[#484139] shadow-warm-lg overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-3.5 border-b border-[#E6DED3] dark:border-[#484139] bg-white dark:bg-[#211F1C]">
          <Search className="w-5 h-5 text-terracotta" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search algorithms, visualizers, data structures, complexity..."
            className="flex-1 bg-transparent text-sm text-espresso-primary dark:text-[#FAF7F0] placeholder-espresso-muted focus:outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 rounded-md text-espresso-muted hover:text-espresso-primary dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd
            onClick={onClose}
            className="px-2 py-0.5 text-[10px] font-mono rounded bg-[#F2EDE4] dark:bg-[#34302B] border border-[#E6DED3] dark:border-[#484139] text-espresso-secondary cursor-pointer"
          >
            ESC
          </kbd>
        </div>

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!normalizedQuery && (
            <div className="py-8 text-center text-espresso-secondary">
              <p className="text-xs font-mono uppercase tracking-wider mb-2 text-espresso-muted">
                Popular Algorithms & Concepts
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-3 max-w-md mx-auto">
                {["Binary Search", "Bubble Sort", "Merge Sort", "Linked List", "Dijkstra", "Tree Traversal", "0/1 Knapsack"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-[#34302B] hover:bg-[#F2EDE4] dark:hover:bg-[#3D3831] text-espresso-secondary hover:text-terracotta border border-[#E6DED3] dark:border-[#484139] transition font-sans shadow-warm-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {normalizedQuery && totalResults === 0 && (
            <div className="py-12 text-center text-espresso-muted text-sm font-sans">
              No results found for &ldquo;<span className="text-espresso-primary dark:text-[#FAF7F0] font-medium">{query}</span>&rdquo;.
            </div>
          )}

          {/* Algorithms Matches */}
          {matchingAlgorithms.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-terracotta mb-2 font-semibold uppercase tracking-wider">
                <PlaySquare className="w-3.5 h-3.5" /> Algorithms ({matchingAlgorithms.length})
              </div>
              <div className="space-y-1">
                {matchingAlgorithms.map((algo) => (
                  <button
                    key={algo.id}
                    onClick={() => handleSelect(`/${algo.category}/${algo.slug}`)}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-white dark:bg-[#34302B] hover:bg-terracotta-50 dark:hover:bg-[#3D3831] border border-[#E6DED3] dark:border-[#484139] hover:border-terracotta text-left transition group shadow-warm-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-semibold text-sm text-espresso-primary dark:text-[#FAF7F0] group-hover:text-terracotta transition-colors">
                          {algo.title}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F2EDE4] dark:bg-[#292622] text-espresso-secondary">
                          {algo.subcategory}
                        </span>
                      </div>
                      <p className="text-xs text-espresso-secondary line-clamp-1 mt-0.5">
                        {algo.shortDescription}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-espresso-muted group-hover:text-terracotta group-hover:translate-x-1 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Topics Matches */}
          {matchingTopics.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#5B754A] dark:text-sage mb-2 font-semibold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" /> Modules & Topics ({matchingTopics.length})
              </div>
              <div className="space-y-1">
                {matchingTopics.slice(0, 5).map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelect(item.href)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#34302B] hover:bg-[#F2EDE4] dark:hover:bg-[#3D3831] border border-[#E6DED3] dark:border-[#484139] text-left transition group shadow-warm-sm"
                  >
                    <span className="text-xs font-medium text-espresso-primary dark:text-[#FAF7F0] group-hover:text-terracotta">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-mono text-espresso-muted uppercase">
                      {item.type}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Practice Matches */}
          {matchingProblems.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#506B89] dark:text-powder mb-2 font-semibold uppercase tracking-wider">
                <Code className="w-3.5 h-3.5" /> Practice ({matchingProblems.length})
              </div>
              <div className="space-y-1">
                {matchingProblems.map((prob) => (
                  <button
                    key={prob.id}
                    onClick={() => handleSelect(`/practice?problem=${prob.id}`)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#34302B] hover:bg-[#F2EDE4] dark:hover:bg-[#3D3831] border border-[#E6DED3] dark:border-[#484139] text-left transition group shadow-warm-sm"
                  >
                    <span className="text-xs font-medium text-espresso-primary dark:text-[#FAF7F0] group-hover:text-terracotta">
                      {prob.title} ({prob.difficulty})
                    </span>
                    <span className="text-[10px] font-mono text-espresso-muted">
                      {prob.pattern}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-[#E6DED3] dark:border-[#484139] bg-[#F2EDE4] dark:bg-[#211F1C] text-[11px] font-mono text-espresso-muted flex items-center justify-between">
          <span>Executed locally in browser</span>
          <span>Press ESC to exit</span>
        </div>
      </div>
    </div>
  );
}
