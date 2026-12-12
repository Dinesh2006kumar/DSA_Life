"use client";

import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { ALGORITHMS } from "@/data/algorithms";
import { DSA_TOPICS } from "@/data/topics";
import { readStorageJSON, writeStorageJSON } from "@/lib/storage";
import {
  getWhyNeeded,
  getDryRun,
  getRelatedLessons,
  getKeyTakeaways,
} from "@/lib/lessonHelpers";
import CodeBlock from "@/components/code/CodeBlock";

const AlgorithmVisualizerHub = dynamic(
  () => import("@/components/visualizers/AlgorithmVisualizerHub"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[360px] rounded-3xl bg-cream/60 dark:bg-zinc-900/60 border border-lavender-200/60 dark:border-zinc-800 flex items-center justify-center text-xs font-mono text-ink-muted dark:text-zinc-400">
        Loading interactive visualizer...
      </div>
    ),
  }
);
import ConceptKeywordsList from "@/components/topics/ConceptKeywordsList";
import LessonPracticeSection from "@/components/topics/LessonPracticeSection";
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
  BookOpen,
  Sparkles,
  HelpCircle,
  Compass,
  PlaySquare,
  ListChecks,
  ShieldAlert,
  GitBranch
} from "lucide-react";

// Default curated LeetCode problems mapped by topic or algorithm (fallback when lesson has no rich practiceProblems)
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

  const algo = ALGORITHMS[slug];
  const currentTopic = DSA_TOPICS.find((t) => t.slug === category);

  if (!algo || !currentTopic || algo.category !== category) {
    notFound();
  }

  const currentSubtopicId = currentTopic?.subtopics?.find((s) => s.slug === slug)?.id || algo.id;

  // Bookmarking & completion progress functionality
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const list = readStorageJSON("dsa_bookmarks", []);
    setIsBookmarked(list.some((b) => b.id === algo.id));

    const progress = readStorageJSON("dsa_tree_roadmap_progress", {});
    setIsCompleted(!!progress[currentSubtopicId]);
  }, [algo.id, currentSubtopicId]);

  const toggleCompletion = () => {
    const progress = readStorageJSON("dsa_tree_roadmap_progress", {});
    const next = !isCompleted;
    const updated = { ...progress, [currentSubtopicId]: next };
    setIsCompleted(next);
    writeStorageJSON("dsa_tree_roadmap_progress", updated);
  };

  const toggleBookmark = () => {
    let list = readStorageJSON("dsa_bookmarks", []);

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
    writeStorageJSON("dsa_bookmarks", list);
  };

  const allCategoryAlgos = currentTopic?.subtopics || [];
  const currentIndex = allCategoryAlgos.findIndex((s) => s.slug === slug);
  const prevAlgo = currentIndex > 0 ? allCategoryAlgos[currentIndex - 1] : null;
  const nextAlgo = currentIndex < allCategoryAlgos.length - 1 ? allCategoryAlgos[currentIndex + 1] : null;

  // Practice problems: prefer lesson-specific rich problems, fallback to CURATED_LEETCODE_MAP
  const practiceProblems =
    algo.practiceProblems && algo.practiceProblems.length > 0
      ? algo.practiceProblems
      : CURATED_LEETCODE_MAP[algo.id] || [
          {
            title: `Search & Explore: ${algo.title}`,
            difficulty: algo.difficulty || "Medium",
            link: "https://leetcode.com/problemset/all/"
          }
        ];

  // Lesson-specific concept tags ONLY (never inject unrelated global tags)
  const conceptTags = (
    algo.conceptTags || [algo.title, algo.subcategory, algo.categoryTitle]
  ).filter(Boolean);

  // Resolve related algorithms with sequential fallback
  const relatedLinks = getRelatedLessons(algo, currentTopic, ALGORITHMS, DSA_TOPICS);
  const whyNeeded = getWhyNeeded(algo);
  const dryRun = getDryRun(algo);
  const takeaways = getKeyTakeaways(algo);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* 0. Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted dark:text-zinc-400 mb-6">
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

      {/* Header with Title & Bookmark Button */}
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

          {/* 1. Definition */}
          <p className="mt-3 text-base text-ink-muted dark:text-zinc-300 max-w-3xl leading-relaxed font-sans">
            {algo.definition || algo.shortDescription}
          </p>

          {/* Concept Keywords List (lesson-relevant only) */}
          <div className="mt-4 pt-3 border-t border-lavender-100 dark:border-zinc-800">
            <ConceptKeywordsList tags={conceptTags} />
          </div>
        </div>

        {/* Completion & Bookmark buttons */}
        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-center">
          <button
            type="button"
            onClick={toggleCompletion}
            aria-pressed={isCompleted}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono transition shadow-xs cursor-pointer ${
              isCompleted
                ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 font-semibold"
                : "bg-white dark:bg-[#152E2A] border-lavender-200 dark:border-zinc-800 text-ink-muted dark:text-zinc-300 hover:border-emerald-400 hover:text-emerald-600"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? "Completed" : "Mark Complete"}</span>
          </button>

          <button
            type="button"
            onClick={toggleBookmark}
            aria-pressed={isBookmarked}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono transition shadow-xs cursor-pointer ${
              isBookmarked
                ? "bg-lavender-100 dark:bg-lavender-900/60 border-lavender-400 text-lavender-700 dark:text-lavender-200"
                : "bg-white dark:bg-[#152E2A] border-lavender-200 dark:border-zinc-800 text-ink-muted dark:text-zinc-300 hover:text-lavender-600"
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
            <span>{isBookmarked ? "Bookmarked" : "Bookmark"}</span>
          </button>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="mt-8 space-y-10">
        {/* Prerequisites */}
        {algo.prerequisites && algo.prerequisites.length > 0 && (
          <div className="p-4 rounded-2xl bg-cream-dark/40 dark:bg-zinc-800/60 border border-lavender-200/50 dark:border-zinc-700 text-xs font-mono">
            <span className="text-ink-muted dark:text-zinc-400 font-bold uppercase mr-2">
              Prerequisites:
            </span>
            <span className="text-ink dark:text-zinc-200">
              {algo.prerequisites.join(" • ")}
            </span>
          </div>
        )}

        {/* Section 1 & 2: Problem Statement, Real-World Applications & Why Do We Need It */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-lavender-900/40 shadow-xs">
            <h2 className="font-mono text-xs uppercase text-lavender-700 dark:text-lavender-300 font-bold mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> 1. Problem Statement
            </h2>
            <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed font-sans">
              {algo.problemStatement}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-lavender-900/40 shadow-xs">
            <h2 className="font-mono text-xs uppercase text-emerald-600 dark:text-emerald-400 font-bold mb-2 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> Real-World Applications
            </h2>
            <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed font-sans">
              {algo.realWorldApplication}
            </p>
          </div>
        </div>

        {/* Section 2: Why Do We Need It? */}
        {whyNeeded && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-lavender-600 dark:text-lavender-300" />
              2. Why Do We Need It?
            </h2>
            {typeof whyNeeded === "string" ? (
              <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed font-sans">
                {whyNeeded}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm font-sans">
                {whyNeeded.problem && (
                  <div className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800">
                    <span className="font-mono text-[11px] font-bold uppercase text-lavender-700 dark:text-lavender-300 block mb-1">
                      Problem It Solves
                    </span>
                    <p className="text-ink dark:text-zinc-200 leading-relaxed">{whyNeeded.problem}</p>
                  </div>
                )}
                {whyNeeded.whyIntroduced && (
                  <div className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800">
                    <span className="font-mono text-[11px] font-bold uppercase text-lavender-700 dark:text-lavender-300 block mb-1">
                      Why It Was Introduced
                    </span>
                    <p className="text-ink dark:text-zinc-200 leading-relaxed">{whyNeeded.whyIntroduced}</p>
                  </div>
                )}
                {whyNeeded.whenToUse && (
                  <div className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800">
                    <span className="font-mono text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400 block mb-1">
                      When Should We Use It
                    </span>
                    <p className="text-ink dark:text-zinc-200 leading-relaxed">{whyNeeded.whenToUse}</p>
                  </div>
                )}
                {whyNeeded.alternatives && (
                  <div className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800">
                    <span className="font-mono text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400 block mb-1">
                      Trade-offs &amp; Alternatives
                    </span>
                    <p className="text-ink dark:text-zinc-200 leading-relaxed">{whyNeeded.alternatives}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Section 3: Intuition */}
        {algo.intuition && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-3 flex items-center gap-2">
              <Compass className="w-5 h-5 text-lavender-600 dark:text-lavender-300" />
              3. Intuition &amp; Mental Model
            </h2>
            {typeof algo.intuition === "string" ? (
              <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed font-sans">
                {algo.intuition}
              </p>
            ) : (
              <div className="space-y-3 text-sm font-sans text-ink dark:text-zinc-200">
                {algo.intuition.analogy && (
                  <p className="leading-relaxed">{algo.intuition.analogy}</p>
                )}
                {algo.intuition.keyInsight && (
                  <div className="p-3.5 rounded-2xl bg-lavender-50/70 dark:bg-lavender-950/30 border border-lavender-200 dark:border-lavender-800 text-xs sm:text-sm">
                    <span className="font-mono font-bold text-lavender-700 dark:text-lavender-300 mr-2">
                      Key Insight:
                    </span>
                    {algo.intuition.keyInsight}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Interactive Visualizer (if available) */}
        {algo.hasVisualizer && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <PlaySquare className="w-4 h-4 text-lavender-600 dark:text-lavender-300" />
              <span className="text-xs font-mono uppercase text-lavender-700 dark:text-lavender-300 font-bold">
                Interactive Execution Visualizer
              </span>
            </div>
            <AlgorithmVisualizerHub
              algorithmId={algo.id}
              title={`${algo.title} Execution Visualizer`}
            />
          </div>
        )}

        {/* Section 4: Visual Dry Run */}
        {dryRun && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-2">
              4. Visual Dry Run (Step-by-Step Trace)
            </h2>
            {dryRun.input && (
              <div className="mb-4 p-3 rounded-xl bg-cream-dark/50 dark:bg-zinc-900 border border-lavender-200/60 dark:border-zinc-800 font-mono text-xs text-ink dark:text-zinc-200">
                <span className="font-bold text-lavender-700 dark:text-lavender-300 mr-2">Input:</span>
                {dryRun.input}
              </div>
            )}
            <div className="space-y-2.5">
              {dryRun.steps?.map((s, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-cream/40 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center gap-3"
                >
                  <span className="px-2.5 py-1 rounded-lg bg-lavender-100 dark:bg-lavender-900/50 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold shrink-0 self-start">
                    {s.step || `Step ${idx + 1}`}
                  </span>
                  <div className="flex-1 min-w-0 space-y-1">
                    {s.state && (
                      <div className="font-mono text-xs text-ink dark:text-zinc-100 bg-white dark:bg-zinc-800 px-2.5 py-1 rounded-lg border border-lavender-200/50 dark:border-zinc-700 overflow-x-auto">
                        {s.state}
                      </div>
                    )}
                    {s.note && (
                      <p className="text-xs font-sans text-ink-muted dark:text-zinc-300 leading-relaxed">
                        {s.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {dryRun.finalOutput && (
              <div className="mt-4 p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                <span className="font-bold mr-2">Final Output:</span>
                {dryRun.finalOutput}
              </div>
            )}
          </div>
        )}

        {/* Section 5: Algorithm Steps & Pseudocode */}
        <div>
          <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-4">
            5. Algorithm &amp; Pseudocode
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
            {algo.stepByStepExplanation?.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 flex items-start gap-3 shadow-xs"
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

          {algo.invariants && algo.invariants.length > 0 && (
            <div className="mb-5 p-4 rounded-2xl bg-lavender-50/60 dark:bg-lavender-950/30 border border-lavender-200 dark:border-lavender-800">
              <span className="font-mono text-xs font-bold uppercase text-lavender-700 dark:text-lavender-300 block mb-1.5">
                Key Invariants
              </span>
              <ul className="space-y-1 text-xs font-sans text-ink dark:text-zinc-200">
                {algo.invariants.map((inv, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-lavender-600 font-bold">•</span>
                    <span>{inv}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {algo.pseudocode && (
            <div className="p-5 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted dark:text-zinc-400 block mb-2">
                Pseudocode
              </span>
              <pre className="font-mono text-xs text-ink dark:text-zinc-200 leading-relaxed overflow-x-auto whitespace-pre">
                {algo.pseudocode}
              </pre>
            </div>
          )}
        </div>

        {/* Section 6: Java Implementation */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white">
              6. Java Implementation
            </h2>
            <span className="text-xs font-mono text-ink-muted dark:text-zinc-400">
              (Primary Language)
            </span>
          </div>

          <div className="space-y-5">
            <div>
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
                <div className="mt-4 p-5 rounded-2xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800">
                  <h3 className="text-xs font-mono font-bold uppercase text-lavender-700 dark:text-lavender-300 mb-2 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    How the Code Works
                  </h3>
                  <div className="text-xs sm:text-sm font-sans text-ink dark:text-zinc-300 whitespace-pre-line leading-relaxed">
                    {algo.codeExplanation}
                  </div>
                </div>
              )}

              {/* Java Syntax Notes */}
              {algo.syntaxNotes && algo.syntaxNotes.length > 0 && (
                <div className="mt-4 p-5 rounded-2xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800">
                  <h3 className="text-xs font-mono font-bold uppercase text-lavender-700 dark:text-lavender-300 mb-2">
                    Java-Specific Syntax Notes
                  </h3>
                  <ul className="space-y-1.5 text-xs font-sans text-ink dark:text-zinc-300">
                    {algo.syntaxNotes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-lavender-600 font-bold">•</span>
                        <span>{note}</span>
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

        {/* Section 7: Complexity Analysis */}
        <div>
          <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-4">
            7. Complexity Analysis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Time Complexity */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
              <div className="flex items-center gap-2 text-lavender-700 dark:text-lavender-300 font-mono text-xs font-bold uppercase mb-4">
                <Clock className="w-4 h-4" /> Time Complexity
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div className="py-1.5 border-b border-lavender-100 dark:border-zinc-800">
                  <div className="flex justify-between items-center">
                    <span className="text-ink-muted dark:text-zinc-400">Best Case:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{algo.timeComplexity.best}</span>
                  </div>
                  {algo.timeComplexity.bestReason && (
                    <p className="text-[11px] font-sans text-ink-muted dark:text-zinc-400 mt-1">
                      {algo.timeComplexity.bestReason}
                    </p>
                  )}
                </div>
                <div className="py-1.5 border-b border-lavender-100 dark:border-zinc-800">
                  <div className="flex justify-between items-center">
                    <span className="text-ink-muted dark:text-zinc-400">Average Case:</span>
                    <span className="font-bold text-lavender-700 dark:text-lavender-300">{algo.timeComplexity.average}</span>
                  </div>
                  {algo.timeComplexity.averageReason && (
                    <p className="text-[11px] font-sans text-ink-muted dark:text-zinc-400 mt-1">
                      {algo.timeComplexity.averageReason}
                    </p>
                  )}
                </div>
                <div className="py-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-ink-muted dark:text-zinc-400">Worst Case:</span>
                    <span className="font-bold text-rose-600 dark:text-rose-400">{algo.timeComplexity.worst}</span>
                  </div>
                  {algo.timeComplexity.worstReason && (
                    <p className="text-[11px] font-sans text-ink-muted dark:text-zinc-400 mt-1">
                      {algo.timeComplexity.worstReason}
                    </p>
                  )}
                </div>
              </div>
              {algo.timeComplexity.note && (
                <p className="mt-4 text-xs text-ink-muted dark:text-zinc-400 font-sans leading-relaxed border-t border-lavender-100 dark:border-zinc-800 pt-3">
                  {algo.timeComplexity.note}
                </p>
              )}
            </div>

            {/* Space Complexity */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold uppercase mb-4">
                <HardDrive className="w-4 h-4" /> Space Complexity
              </div>
              <div className="text-2xl font-bold font-mono text-ink dark:text-white mb-3">
                {algo.spaceComplexity.value}
              </div>

              {(algo.spaceComplexity.inputSpace ||
                algo.spaceComplexity.auxiliarySpace ||
                algo.spaceComplexity.recursionStack) && (
                <div className="space-y-2 mb-3 text-xs font-mono border-t border-b border-lavender-100 dark:border-zinc-800 py-3">
                  {algo.spaceComplexity.inputSpace && (
                    <div className="flex justify-between gap-2">
                      <span className="text-ink-muted dark:text-zinc-400">Input Space:</span>
                      <span className="text-ink dark:text-zinc-200 text-right">{algo.spaceComplexity.inputSpace}</span>
                    </div>
                  )}
                  {algo.spaceComplexity.auxiliarySpace && (
                    <div className="flex justify-between gap-2">
                      <span className="text-ink-muted dark:text-zinc-400">Auxiliary Space:</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold text-right">{algo.spaceComplexity.auxiliarySpace}</span>
                    </div>
                  )}
                  {algo.spaceComplexity.recursionStack && (
                    <div className="flex justify-between gap-2">
                      <span className="text-ink-muted dark:text-zinc-400">Recursion Stack:</span>
                      <span className="text-lavender-700 dark:text-lavender-300 text-right">{algo.spaceComplexity.recursionStack}</span>
                    </div>
                  )}
                </div>
              )}

              <p className="text-xs text-ink-muted dark:text-zinc-400 font-sans leading-relaxed">
                {algo.spaceComplexity.note}
              </p>
            </div>
          </div>
        </div>

        {/* Section 8: Edge Cases */}
        {algo.edgeCases && algo.edgeCases.length > 0 && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-amber-200/60 dark:border-amber-900/30 shadow-xs">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              8. Edge Cases
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm font-sans text-ink dark:text-zinc-300">
              {algo.edgeCases.map((ec, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-amber-500 font-bold mt-0.5">•</span>
                  {typeof ec === "string" ? (
                    <span>{ec}</span>
                  ) : (
                    <span>
                      <strong className="text-ink dark:text-white">{ec.case}:</strong> {ec.handling}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Section 9: When to Use It & Advantages/Limitations */}
        <div>
          <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-4 flex items-center gap-2">
            <ListChecks className="w-5 h-5 text-lavender-600 dark:text-lavender-300" />
            9. When to Use It
          </h2>

          {algo.whenToUse && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
              {algo.whenToUse.suitable && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#152E2A] border border-emerald-200/60 dark:border-emerald-900/40">
                  <span className="font-mono text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 block mb-1.5">
                    Useful When
                  </span>
                  <p className="text-xs font-sans text-ink dark:text-zinc-200 leading-relaxed">
                    {algo.whenToUse.suitable}
                  </p>
                </div>
              )}
              {algo.whenToUse.notSuitable && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#152E2A] border border-rose-200/60 dark:border-rose-900/40">
                  <span className="font-mono text-xs font-bold uppercase text-rose-600 dark:text-rose-400 block mb-1.5">
                    Not Suitable When
                  </span>
                  <p className="text-xs font-sans text-ink dark:text-zinc-200 leading-relaxed">
                    {algo.whenToUse.notSuitable}
                  </p>
                </div>
              )}
              {algo.whenToUse.alternatives && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800">
                  <span className="font-mono text-xs font-bold uppercase text-lavender-700 dark:text-lavender-300 block mb-1.5">
                    Alternatives
                  </span>
                  <p className="text-xs font-sans text-ink dark:text-zinc-200 leading-relaxed">
                    {algo.whenToUse.alternatives}
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
              <h3 className="font-display text-sm font-bold text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Key Advantages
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

            <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
              <h3 className="font-display text-sm font-bold text-rose-600 dark:text-rose-400 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Limitations &amp; Trade-offs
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
        </div>

        {/* Section 10: Common Mistakes */}
        {algo.commonMistakes && algo.commonMistakes.length > 0 && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-rose-200/60 dark:border-rose-900/30 shadow-xs">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white mb-4 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
              10. Common Beginner Mistakes
            </h2>
            <div className="space-y-3">
              {algo.commonMistakes.map((cm, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/30 text-xs sm:text-sm font-sans"
                >
                  {typeof cm === "string" ? (
                    <p className="text-ink dark:text-zinc-200">{cm}</p>
                  ) : (
                    <div className="space-y-1">
                      <p className="font-semibold text-rose-700 dark:text-rose-300">
                        Mistake: {cm.mistake}
                      </p>
                      <p className="text-ink dark:text-zinc-300">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">How to avoid:</span>{" "}
                        {cm.fix}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Revision & Key Takeaways */}
        <div className="p-6 rounded-3xl bg-lavender-50/60 dark:bg-lavender-950/20 border border-lavender-200/70 dark:border-lavender-900/40 shadow-xs">
          <h2 className="font-display text-lg font-bold text-ink dark:text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-lavender-600 dark:text-lavender-300" />
            Quick Revision &amp; Key Takeaways
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800">
              <span className="font-mono text-[10px] font-bold uppercase text-lavender-700 dark:text-lavender-300 block mb-1">
                Complexity Cheat Sheet ({takeaways.pattern})
              </span>
              <p className="font-mono text-ink dark:text-zinc-200">
                Best: <strong>{takeaways.bestTime}</strong> • Worst: <strong>{takeaways.worstTime}</strong> • Space: <strong>{takeaways.space}</strong>
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800">
              <span className="font-mono text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 block mb-1">
                Core Pattern / Invariant
              </span>
              <p className="text-ink dark:text-zinc-200 leading-relaxed">{takeaways.keyIdea}</p>
            </div>
            {takeaways.javaNote && (
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800">
                <span className="font-mono text-[10px] font-bold uppercase text-lavender-700 dark:text-lavender-300 block mb-1">
                  Java Implementation Note
                </span>
                <p className="text-ink dark:text-zinc-200 leading-relaxed">{takeaways.javaNote}</p>
              </div>
            )}
            {takeaways.edgeReminder && (
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800">
                <span className="font-mono text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400 block mb-1">
                  Key Edge Case
                </span>
                <p className="text-ink dark:text-zinc-200 leading-relaxed">{takeaways.edgeReminder}</p>
              </div>
            )}
          </div>
        </div>

        {/* Section 11: Practice Problems (Progressive Reveal) */}
        <LessonPracticeSection problems={practiceProblems} />

        {/* Related Concepts Navigation */}
        {relatedLinks.length > 0 && (
          <div className="p-5 rounded-3xl bg-cream-dark/40 dark:bg-zinc-900/40 border border-lavender-200/60 dark:border-zinc-800">
            <h3 className="font-mono text-xs font-bold uppercase text-lavender-700 dark:text-lavender-300 mb-3 flex items-center gap-2">
              <GitBranch className="w-4 h-4" /> Related Concepts &amp; Next Steps
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {relatedLinks.map((rel, idx) => (
                <Link
                  key={idx}
                  href={`/${rel.category}/${rel.slug}`}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#152E2A] border border-lavender-200/70 dark:border-zinc-700 hover:border-lavender-400 text-xs font-mono font-semibold text-ink dark:text-zinc-200 hover:text-lavender-700 dark:hover:text-lavender-300 transition flex items-center gap-1.5"
                >
                  <span>{rel.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Previous & Next Navigation */}
        <div className="pt-8 border-t border-lavender-200/50 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {prevAlgo ? (
            <Link
              href={`/${category}/${prevAlgo.slug}`}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#152E2A] hover:bg-cream dark:hover:bg-zinc-800 border border-lavender-200/60 dark:border-zinc-700 text-ink dark:text-zinc-200 text-xs font-mono transition shadow-xs min-w-0"
            >
              <ArrowLeft className="w-4 h-4 text-lavender-500 shrink-0" />
              <span className="truncate">Prev: {prevAlgo.title}</span>
            </Link>
          ) : (
            <Link
              href={`/${category}`}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#152E2A] hover:bg-cream dark:hover:bg-zinc-800 border border-lavender-200/60 dark:border-zinc-700 text-ink dark:text-zinc-200 text-xs font-mono transition shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 text-lavender-500 shrink-0" />
              <span>{algo.categoryTitle} Overview</span>
            </Link>
          )}

          <Link
            href="/practice"
            className="text-center px-4 py-2.5 rounded-xl bg-cream/60 dark:bg-zinc-900/50 hover:bg-lavender-50 dark:hover:bg-zinc-800 border border-lavender-200/50 dark:border-zinc-700 text-lavender-700 dark:text-lavender-300 text-xs font-mono font-semibold transition"
          >
            Practice Problems
          </Link>

          {nextAlgo ? (
            <Link
              href={`/${category}/${nextAlgo.slug}`}
              className="flex items-center justify-end gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#152E2A] hover:bg-cream dark:hover:bg-zinc-800 border border-lavender-200/60 dark:border-zinc-700 text-ink dark:text-zinc-200 text-xs font-mono transition shadow-xs min-w-0"
            >
              <span className="truncate">Next: {nextAlgo.title}</span>
              <ArrowRight className="w-4 h-4 text-lavender-500 shrink-0" />
            </Link>
          ) : (
            <Link
              href="/roadmap"
              className="flex items-center justify-end gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#152E2A] hover:bg-cream dark:hover:bg-zinc-800 border border-lavender-200/60 dark:border-zinc-700 text-ink dark:text-zinc-200 text-xs font-mono transition shadow-xs"
            >
              <span>View Roadmap</span>
              <ArrowRight className="w-4 h-4 text-lavender-500 shrink-0" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
