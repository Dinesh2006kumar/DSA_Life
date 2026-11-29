"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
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
  ScanLine,
  Pointer,
  Repeat,
  BookOpen
} from "lucide-react";

const HOMEPAGE_TOPICS = [
  {
    id: "foundations",
    title: "DSA Foundations",
    description: "Time complexity, space complexity, Big O notation.",
    icon: Compass,
    href: "/foundations",
  },
  {
    id: "arrays",
    title: "Arrays",
    description: "Traversal, insertion, deletion, and array techniques.",
    icon: LayoutGrid,
    href: "/arrays",
  },
  {
    id: "strings",
    title: "Strings",
    description: "Pattern matching, manipulation, and string algorithms.",
    icon: Type,
    href: "/strings",
  },
  {
    id: "searching",
    title: "Searching",
    description: "Linear search, binary search, and search patterns.",
    icon: Search,
    href: "/arrays/binary-search",
  },
  {
    id: "sorting",
    title: "Sorting",
    description: "Bubble, selection, insertion, merge, and quick sort.",
    icon: ArrowUpDown,
    href: "/arrays/sorting-algorithms",
  },
  {
    id: "linked-lists",
    title: "Linked Lists",
    description: "Singly, doubly linked lists, and pointer operations.",
    icon: Link2,
    href: "/linked-lists",
  },
  {
    id: "stacks",
    title: "Stacks",
    description: "LIFO operations, balanced parentheses, monotonic stack.",
    icon: Layers,
    href: "/stacks",
  },
  {
    id: "queues",
    title: "Queues",
    description: "FIFO operations, circular queues, priority queues.",
    icon: ListOrdered,
    href: "/queues",
  },
  {
    id: "hashing",
    title: "Hashing",
    description: "Hash tables, collision handling, hash maps.",
    icon: Hash,
    href: "/hashing",
  },
  {
    id: "recursion",
    title: "Recursion",
    description: "Recursive thinking, call stack, base and recursive cases.",
    icon: Repeat,
    href: "/recursion-backtracking",
  },
  {
    id: "backtracking",
    title: "Backtracking",
    description: "N-Queens, permutations, subsets, and constraint solving.",
    icon: RotateCcw,
    href: "/recursion-backtracking",
  },
  {
    id: "trees",
    title: "Trees",
    description: "Binary trees, BST, traversals, and tree algorithms.",
    icon: GitFork,
    href: "/trees",
  },
  {
    id: "graphs",
    title: "Graphs",
    description: "BFS, DFS, shortest paths, and graph representations.",
    icon: Network,
    href: "/graphs",
  },
  {
    id: "greedy",
    title: "Greedy Algorithms",
    description: "Optimal substructure, interval scheduling, activity selection.",
    icon: Zap,
    href: "/greedy",
  },
  {
    id: "dp",
    title: "Dynamic Programming",
    description: "Memoization, tabulation, knapsack, LCS, and more.",
    icon: Cpu,
    href: "/dynamic-programming",
  },
  {
    id: "heaps",
    title: "Heaps",
    description: "Min-heap, max-heap, priority queue, heap sort.",
    icon: TreePine,
    href: "/trees",
  },
  {
    id: "tries",
    title: "Tries",
    description: "Prefix trees, autocomplete, and word search.",
    icon: BookOpen,
    href: "/trees",
  },
  {
    id: "bit-manipulation",
    title: "Bit Manipulation",
    description: "Bitwise operators, bit masking, XOR tricks.",
    icon: Binary,
    href: "/foundations",
  },
  {
    id: "sliding-window",
    title: "Sliding Window",
    description: "Fixed and variable window techniques for subarrays.",
    icon: ScanLine,
    href: "/arrays/sliding-window",
  },
  {
    id: "two-pointers",
    title: "Two Pointers",
    description: "Converging and diverging pointer patterns.",
    icon: Pointer,
    href: "/arrays/two-pointers",
  },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTopics = HOMEPAGE_TOPICS.filter((topic) =>
    topic.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col w-full bg-cream dark:bg-[var(--background)] transition-colors min-h-[80vh]">
      {/* Compact Heading */}
      <section className="pt-12 pb-6 md:pt-16 md:pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink dark:text-white">
          Explore Data Structures{" "}
          <span className="text-lavender-700 dark:text-lavender-300">&</span>{" "}
          Algorithms
        </h1>
        <p className="mt-3 text-sm sm:text-base text-ink-muted dark:text-[var(--text-secondary)] max-w-xl mx-auto font-sans">
          Choose a topic and start learning.
        </p>
      </section>

      {/* Search Filter */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-8">
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-lavender-500 dark:text-lavender-300" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter topics..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[var(--surface)] text-ink dark:text-white text-sm font-sans border border-lavender-200 dark:border-[var(--border)] focus:outline-none focus:border-lavender-500 dark:focus:border-lavender-300 focus:ring-2 focus:ring-lavender-200/40 dark:focus:ring-lavender-800/30 transition placeholder:text-ink-muted dark:placeholder:text-[var(--text-muted)]"
          />
        </div>
      </section>

      {/* Topics Grid */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pb-16">
        {filteredTopics.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-sm text-ink-muted dark:text-[var(--text-muted)] font-sans">
              No topics match &ldquo;{searchQuery}&rdquo;
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <Link
                  key={topic.id}
                  href={topic.href}
                  className="group interactive-card p-5 rounded-2xl bg-white dark:bg-[var(--surface)] border border-lavender-200/60 dark:border-[var(--border)] hover:border-lavender-400 dark:hover:border-lavender-500 shadow-soft hover:shadow-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-lavender-100 dark:bg-lavender-900/50 text-lavender-700 dark:text-lavender-300 transition-transform duration-200 group-hover:scale-110">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                    </div>

                    <h3 className="text-sm font-bold font-sans text-ink dark:text-white group-hover:text-lavender-700 dark:group-hover:text-lavender-300 transition-colors">
                      {topic.title}
                    </h3>

                    <p className="text-xs text-ink-muted dark:text-[var(--text-secondary)] mt-1.5 leading-relaxed font-sans">
                      {topic.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-end">
                    <ArrowRight className="w-3.5 h-3.5 text-lavender-500 dark:text-lavender-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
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
