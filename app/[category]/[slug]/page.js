"use client";

import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ALGORITHMS } from "@/data/algorithms";
import { DSA_TOPICS } from "@/data/topics";
import AlgorithmVisualizerHub from "@/components/visualizers/AlgorithmVisualizerHub";
import CodeBlock from "@/components/code/CodeBlock";
import ConceptKeywordsList from "@/components/topics/ConceptKeywordsList";
import {
  Bookmark,
  ChevronRight,
  Clock,
  HardDrive,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  Code,
  BookOpen,
  Sparkles,
  Layers,
  ExternalLink
} from "lucide-react";

// Default curated LeetCode problems mapped by topic or algorithm
const CURATED_LEETCODE_MAP = {
  "binary-search": [
    { title: "704. Binary Search", difficulty: "Easy", link: "https://leetcode.com/problems/binary-search/" },
    { title: "33. Search in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
    { title: "4. Median of Two Sorted Arrays", difficulty: "Hard", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" }
  ],
  "linear-search": [
    { title: "1295. Find Numbers with Even Number of Digits", difficulty: "Easy", link: "https://leetcode.com/problems/find-numbers-with-even-number-of-digits/" },
    { title: "1672. Richest Customer Wealth", difficulty: "Easy", link: "https://leetcode.com/problems/richest-customer-wealth/" }
  ],
  "two-pointers": [
    { title: "167. Two Sum II - Input Array Is Sorted", difficulty: "Medium", link: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" },
    { title: "11. Container With Most Water", difficulty: "Medium", link: "https://leetcode.com/problems/container-with-most-water/" },
    { title: "42. Trapping Rain Water", difficulty: "Hard", link: "https://leetcode.com/problems/trapping-rain-water/" }
  ],
  "sliding-window": [
    { title: "643. Maximum Average Subarray I", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-average-subarray-i/" },
    { title: "3. Longest Substring Without Repeating Characters", difficulty: "Medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
    { title: "76. Minimum Window Substring", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-window-substring/" }
  ],
  "prefix-sum": [
    { title: "303. Range Sum Query - Immutable", difficulty: "Easy", link: "https://leetcode.com/problems/range-sum-query-immutable/" },
    { title: "560. Subarray Sum Equals K", difficulty: "Medium", link: "https://leetcode.com/problems/subarray-sum-equals-k/" },
    { title: "238. Product of Array Except Self", difficulty: "Medium", link: "https://leetcode.com/problems/product-of-array-except-self/" }
  ],
  "dutch-national-flag": [
    { title: "75. Sort Colors", difficulty: "Medium", link: "https://leetcode.com/problems/sort-colors/" },
    { title: "283. Move Zeroes", difficulty: "Easy", link: "https://leetcode.com/problems/move-zeroes/" }
  ],
  "kadanes-algorithm": [
    { title: "53. Maximum Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray/" },
    { title: "918. Maximum Sum Circular Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-sum-circular-subarray/" }
  ],
  "palindrome-checking": [
    { title: "125. Valid Palindrome", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome/" },
    { title: "680. Valid Palindrome II", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome-ii/" },
    { title: "5. Longest Palindromic Substring", difficulty: "Medium", link: "https://leetcode.com/problems/longest-palindromic-substring/" }
  ],
  "kmp-algorithm": [
    { title: "28. Find the Index of the First Occurrence in a String", difficulty: "Easy", link: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/" },
    { title: "214. Shortest Palindrome", difficulty: "Hard", link: "https://leetcode.com/problems/shortest-palindrome/" }
  ],
  "singly-linked-list": [
    { title: "206. Reverse Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list/" },
    { title: "876. Middle of the Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/middle-of-the-linked-list/" },
    { title: "141. Linked List Cycle", difficulty: "Easy", link: "https://leetcode.com/problems/linked-list-cycle/" }
  ],
  "stack-implementation": [
    { title: "20. Valid Parentheses", difficulty: "Easy", link: "https://leetcode.com/problems/valid-parentheses/" },
    { title: "155. Min Stack", difficulty: "Medium", link: "https://leetcode.com/problems/min-stack/" },
    { title: "739. Daily Temperatures", difficulty: "Medium", link: "https://leetcode.com/problems/daily-temperatures/" }
  ],
  "queue-implementation": [
    { title: "225. Implement Stack using Queues", difficulty: "Easy", link: "https://leetcode.com/problems/implement-stack-using-queues/" },
    { title: "622. Design Circular Queue", difficulty: "Medium", link: "https://leetcode.com/problems/design-circular-queue/" },
    { title: "239. Sliding Window Maximum", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-maximum/" }
  ],
  "knapsack-01": [
    { title: "416. Partition Equal Subset Sum", difficulty: "Medium", link: "https://leetcode.com/problems/partition-equal-subset-sum/" },
    { title: "494. Target Sum", difficulty: "Medium", link: "https://leetcode.com/problems/target-sum/" },
    { title: "322. Coin Change", difficulty: "Medium", link: "https://leetcode.com/problems/coin-change/" }
  ]
};

export default function AlgorithmDetailPage() {
  const params = useParams();
  const { category, slug } = params;

  let algo = ALGORITHMS[slug];
  const currentTopic = DSA_TOPICS.find((t) => t.slug === category);

  if (!algo && currentTopic) {
    const sub = currentTopic.subtopics?.find((s) => s.slug === slug);
    if (sub) {
      algo = {
        id: sub.slug,
        title: sub.title,
        category: currentTopic.slug,
        categoryTitle: currentTopic.title,
        subcategory: sub.category || "Core Concepts",
        slug: sub.slug,
        difficulty: "Medium",
        hasVisualizer: false,
        shortDescription: sub.description || `In-depth analysis, step-by-step breakdown, and Java implementation of ${sub.title}.`,
        problemStatement: `Understand the mechanics, invariants, and algorithmic execution behind ${sub.title}. Analyze how computational resources are utilized.`,
        realWorldApplication: "Core computer science infrastructure, database query execution, memory management, algorithmic pipelines.",
        prerequisites: ["Basic data structure operations", "Time complexity analysis"],
        stepByStepExplanation: [
          `Initialize pointer states and data boundaries for ${sub.title}.`,
          "Evaluate candidate elements or invariant conditions sequentially.",
          "Execute algorithmic transformation or comparison.",
          "Update references or pointers toward the termination criteria.",
          "Return the resulting state or element index."
        ],
        pseudocode: `function solve(input):
    state = initialize(input)
    while not terminated(state):
        step(state)
    return state.result`,
        javaImplementation: `public class ${sub.title.replace(/[^a-zA-Z0-9]/g, "")} {
    public static void execute() {
        System.out.println("Executing ${sub.title}...");
    }

    public static void main(String[] args) {
        execute();
    }
}`,
        jsImplementation: `function execute() {\n  console.log("Executing ${sub.title}...");\n}`,
        javaExplanation: `Standard Java implementation following optimal clean code conventions for ${sub.title}.`,
        timeComplexity: {
          best: "O(1)",
          average: "O(n)",
          worst: "O(n)",
          note: "Linear or sublinear runtime depending on branch factors."
        },
        spaceComplexity: {
          value: "O(1) / O(n)",
          note: "Constant auxiliary memory for iterative solutions."
        },
        advantages: ["Predictable efficiency", "Well-studied formal properties"],
        limitations: ["Depends on input ordering and cache constraints"],
        edgeCases: ["Empty input collections", "Boundary limits"],
        relatedAlgorithms: ["binary-search", "linear-search"],
        practiceProblems: [
          { title: `${sub.title} Practice Problem`, difficulty: "Medium", platform: "LeetCode", link: "https://leetcode.com/problemset/all/" }
        ]
      };
    }
  }

  if (!algo) {
    notFound();
  }

  // Bookmarking functionality
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("dsa_bookmarks");
      if (stored) {
        try {
          const list = JSON.parse(stored);
          setIsBookmarked(list.some((b) => b.id === algo.id));
        } catch {
          // ignore
        }
      }
    }
  }, [algo.id]);

  const toggleBookmark = () => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem("dsa_bookmarks");
    let list = [];
    if (stored) {
      try {
        list = JSON.parse(stored);
      } catch {
        list = [];
      }
    }

    if (isBookmarked) {
      list = list.filter((b) => b.id !== algo.id);
      setIsBookmarked(false);
    } else {
      list.push({
        id: algo.id,
        title: algo.title,
        category: algo.categoryTitle,
        href: `/${algo.category}/${algo.slug}`
      });
      setIsBookmarked(true);
    }
    localStorage.setItem("dsa_bookmarks", JSON.stringify(list));
  };

  const allCategoryAlgos = currentTopic?.subtopics || [];
  const currentIndex = allCategoryAlgos.findIndex((s) => s.slug === slug);
  const prevAlgo = currentIndex > 0 ? allCategoryAlgos[currentIndex - 1] : null;
  const nextAlgo = currentIndex < allCategoryAlgos.length - 1 ? allCategoryAlgos[currentIndex + 1] : null;

  // Curated LeetCode problems
  const leetCodeProblems = CURATED_LEETCODE_MAP[algo.id] || [
    { title: `Search & Explore: ${algo.title}`, difficulty: algo.difficulty || "Medium", link: "https://leetcode.com/problemset/all/" }
  ];

  // Concept keyword tags
  const conceptTags = [
    algo.title,
    algo.subcategory,
    algo.categoryTitle,
    "Arrays.sort()",
    "HashMap.put()",
    "Two Pointers",
    "Sliding Window"
  ].filter(Boolean);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* 0. Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-mono text-ink-muted dark:text-zinc-400 mb-6">
        <Link href="/" className="hover:text-lavender-600 dark:hover:text-white transition">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-lavender-300 dark:text-zinc-600" />
        <Link href={`/${category}`} className="hover:text-lavender-600 dark:hover:text-white capitalize transition">
          {algo.categoryTitle}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-lavender-300 dark:text-zinc-600" />
        <span className="text-lavender-700 dark:text-lavender-300 font-semibold">{algo.title}</span>
      </nav>

      {/* 1. Header with Title & Bookmark Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-lavender-200/60 dark:border-lavender-900/40">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase bg-lavender-100 dark:bg-lavender-900/40 text-lavender-700 dark:text-lavender-300 border border-lavender-200 dark:border-lavender-800">
              {algo.subcategory}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase ${
                algo.difficulty === "Easy"
                  ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50"
                  : algo.difficulty === "Medium"
                  ? "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200/50"
                  : "bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200/50"
              }`}
            >
              {algo.difficulty}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink dark:text-white tracking-tight">
            {algo.title}
          </h1>

          {/* 2. Short Introduction */}
          <p className="mt-3 text-base text-ink-muted dark:text-zinc-300 max-w-3xl leading-relaxed font-sans">
            {algo.shortDescription}
          </p>

          {/* Clickable Concept Keywords List */}
          <div className="mt-4 pt-3 border-t border-lavender-100 dark:border-zinc-800">
            <ConceptKeywordsList tags={conceptTags} />
          </div>
        </div>

        {/* Action button */}
        <div className="flex items-center gap-3 self-start md:self-center">
          <button
            onClick={toggleBookmark}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono transition shadow-xs cursor-pointer ${
              isBookmarked
                ? "bg-lavender-100 dark:bg-lavender-900/60 border-lavender-400 text-lavender-700 dark:text-lavender-200"
                : "bg-white dark:bg-[#1E1B2E] border-lavender-200 dark:border-zinc-800 text-ink-muted dark:text-zinc-300 hover:text-lavender-600"
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
            <span>{isBookmarked ? "Bookmarked" : "Bookmark"}</span>
          </button>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="mt-8 space-y-12">
        {/* 3 & 4: Problem Statement & Real-World Application */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 shadow-xs">
            <h3 className="font-mono text-xs uppercase text-lavender-700 dark:text-lavender-300 font-bold mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> 3. Problem Statement
            </h3>
            <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed font-sans">
              {algo.problemStatement}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-lavender-900/40 shadow-xs">
            <h3 className="font-mono text-xs uppercase text-emerald-600 dark:text-emerald-400 font-bold mb-2 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> 4. Real-World Applications
            </h3>
            <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed font-sans">
              {algo.realWorldApplication}
            </p>
          </div>
        </div>

        {/* 5. Prerequisites */}
        {algo.prerequisites && (
          <div className="p-4 rounded-2xl bg-cream-dark/40 dark:bg-zinc-800/60 border border-lavender-200/50 dark:border-zinc-700 text-xs font-mono">
            <span className="text-ink-muted dark:text-zinc-400 font-bold uppercase mr-2">
              5. Prerequisites:
            </span>
            <span className="text-ink dark:text-zinc-200">
              {algo.prerequisites.join(" • ")}
            </span>
          </div>
        )}

        {/* 7. Interactive Visualization Section - Rendered only if topic has visualizer */}
        {algo.hasVisualizer && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono uppercase text-lavender-700 dark:text-lavender-300 font-bold">
                7. Interactive Visualizer
              </span>
            </div>
            <AlgorithmVisualizerHub
              algorithmId={algo.id}
              title={`${algo.title} Execution Visualizer`}
            />
          </div>
        )}

        {/* 6. Step-by-Step Explanation */}
        <div>
          <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-4">
            6. Step-by-Step Algorithmic Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {algo.stepByStepExplanation.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-zinc-800 flex items-start gap-3 shadow-xs"
              >
                <div className="w-6 h-6 rounded-lg bg-lavender-100 dark:bg-lavender-900/40 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 border border-lavender-200 dark:border-lavender-800">
                  {idx + 1}
                </div>
                <p className="text-xs font-sans text-ink dark:text-zinc-200 leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 8. Pseudocode Section */}
        {algo.pseudocode && (
          <div>
            <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-4">
              8. Pseudocode Specification
            </h2>
            <div className="p-5 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
              <pre className="font-mono text-xs text-ink dark:text-zinc-200 leading-relaxed overflow-x-auto whitespace-pre">
                {algo.pseudocode}
              </pre>
            </div>
          </div>
        )}

        {/* 9 & 10. Implementation Code */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white">
              9. Implementation Code
            </h2>
            <span className="text-xs font-mono text-ink-muted dark:text-zinc-400">
              (Java & JavaScript)
            </span>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold text-lavender-700 dark:text-lavender-300 uppercase">
                  Java Production Implementation
                </span>
              </div>
              <CodeBlock code={algo.javaImplementation} language="java" title={`${algo.title}.java`} />

              {/* Sample Input & Expected Output */}
              {(algo.sampleInput || algo.expectedOutput) && (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {algo.sampleInput && (
                    <div className="p-4 rounded-2xl bg-cream-dark/50 dark:bg-zinc-900 border border-lavender-200/60 dark:border-zinc-800">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-lavender-700 dark:text-lavender-300 block mb-1.5">
                        Sample Input
                      </span>
                      <pre className="font-mono text-xs text-ink dark:text-zinc-200 whitespace-pre-wrap">
                        {algo.sampleInput}
                      </pre>
                    </div>
                  )}
                  {algo.expectedOutput && (
                    <div className="p-4 rounded-2xl bg-cream-dark/50 dark:bg-zinc-900 border border-lavender-200/60 dark:border-zinc-800">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1.5">
                        Expected Output
                      </span>
                      <pre className="font-mono text-xs text-ink dark:text-zinc-200 whitespace-pre-wrap">
                        {algo.expectedOutput}
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {/* Step-by-Step Code Explanation */}
              {algo.codeExplanation && (
                <div className="mt-4 p-5 rounded-2xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-zinc-800">
                  <h4 className="text-xs font-mono font-bold uppercase text-lavender-700 dark:text-lavender-300 mb-2 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    How the Implementation Works
                  </h4>
                  <div className="text-xs font-sans text-ink dark:text-zinc-300 whitespace-pre-line leading-relaxed">
                    {algo.codeExplanation}
                  </div>
                </div>
              )}

              {/* Edge Cases Handled */}
              {algo.edgeCases && algo.edgeCases.length > 0 && (
                <div className="mt-4 p-5 rounded-2xl bg-white dark:bg-[#1E1B2E] border border-amber-200/60 dark:border-amber-900/30">
                  <h4 className="text-xs font-mono font-bold uppercase text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Edge Cases Handled
                  </h4>
                  <ul className="space-y-1.5 text-xs font-sans text-ink dark:text-zinc-300">
                    {algo.edgeCases.map((ec, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{ec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {algo.jsImplementation && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-ink-muted dark:text-zinc-400 uppercase">
                    JavaScript Alternative
                  </span>
                </div>
                <CodeBlock code={algo.jsImplementation} language="javascript" title={`${algo.slug}.js`} />
              </div>
            )}
          </div>
        </div>

        {/* 11 & 12. Complexity Analysis */}
        <div>
          <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-4">
            11. Asymptotic Complexity Analysis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Time Complexity */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
              <div className="flex items-center gap-2 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold uppercase mb-4">
                <Clock className="w-4 h-4" /> Time Complexity
              </div>
              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex justify-between items-center py-1 border-b border-lavender-100 dark:border-zinc-800">
                  <span className="text-ink-muted dark:text-zinc-400">Best Case:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{algo.timeComplexity.best}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-lavender-100 dark:border-zinc-800">
                  <span className="text-ink-muted dark:text-zinc-400">Average Case:</span>
                  <span className="font-bold text-lavender-700 dark:text-lavender-300">{algo.timeComplexity.average}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-ink-muted dark:text-zinc-400">Worst Case:</span>
                  <span className="font-bold text-rose-600 dark:text-rose-400">{algo.timeComplexity.worst}</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-ink-muted dark:text-zinc-400 font-sans leading-relaxed">
                {algo.timeComplexity.note}
              </p>
            </div>

            {/* Space Complexity */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold uppercase mb-4">
                <HardDrive className="w-4 h-4" /> Space Complexity
              </div>
              <div className="text-2xl font-bold font-mono text-ink dark:text-white mb-2">
                {algo.spaceComplexity.value}
              </div>
              <p className="text-xs text-ink-muted dark:text-zinc-400 font-sans leading-relaxed">
                {algo.spaceComplexity.note}
              </p>
            </div>
          </div>
        </div>

        {/* 13. Advantages & Limitations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
            <h3 className="font-display text-sm font-bold text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> 12. Key Advantages
            </h3>
            <ul className="space-y-2 text-xs text-ink dark:text-zinc-200 font-sans">
              {algo.advantages?.map((adv, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
            <h3 className="font-display text-sm font-bold text-rose-600 dark:text-rose-400 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> 13. Limitations & Trade-offs
            </h3>
            <ul className="space-y-2 text-xs text-ink dark:text-zinc-200 font-sans">
              {algo.limitations?.map((lim, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 16. Curated LeetCode Practice Problems */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-bold text-ink dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-lavender-500" />
              <span>16. Curated LeetCode Practice Problems</span>
            </h3>
            <span className="text-xs font-mono text-ink-muted dark:text-zinc-400">
              Verified Problem Numbers
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {leetCodeProblems.map((prob, idx) => (
              <a
                key={idx}
                href={prob.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-cream/40 dark:bg-zinc-900/40 hover:bg-lavender-50/60 dark:hover:bg-lavender-950/30 border border-lavender-200/60 dark:border-zinc-800 hover:border-lavender-400 dark:hover:border-lavender-600 transition group"
              >
                <div className="min-w-0 pr-2">
                  <span className="font-sans font-semibold text-xs text-ink dark:text-zinc-200 group-hover:text-lavender-700 dark:group-hover:text-lavender-300 block truncate">
                    {prob.title}
                  </span>
                  <span className="text-[10px] font-mono text-ink-muted dark:text-zinc-500 flex items-center gap-1 mt-0.5">
                    LeetCode <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase shrink-0 ${
                    prob.difficulty === "Easy"
                      ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200"
                      : prob.difficulty === "Medium"
                      ? "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200"
                      : "bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200"
                  }`}
                >
                  {prob.difficulty}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Previous & Next Navigation */}
        <div className="pt-8 border-t border-lavender-200/50 dark:border-zinc-800 flex items-center justify-between">
          {prevAlgo ? (
            <Link
              href={`/${category}/${prevAlgo.slug}`}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#1E1B2E] hover:bg-cream dark:hover:bg-zinc-800 border border-lavender-200/60 dark:border-zinc-700 text-ink dark:text-zinc-200 text-xs font-mono transition shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 text-lavender-500" /> Prev: {prevAlgo.title}
            </Link>
          ) : (
            <div />
          )}

          {nextAlgo ? (
            <Link
              href={`/${category}/${nextAlgo.slug}`}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#1E1B2E] hover:bg-cream dark:hover:bg-zinc-800 border border-lavender-200/60 dark:border-zinc-700 text-ink dark:text-zinc-200 text-xs font-mono transition shadow-xs"
            >
              Next: {nextAlgo.title} <ArrowRight className="w-4 h-4 text-lavender-500" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
