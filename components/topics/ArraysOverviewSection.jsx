import Link from "next/link";
import { Clock, Layers, ArrowLeft, ArrowRight, Play } from "lucide-react";

const ARRAY_OPERATIONS = [
  { operation: "Access by index (arr[i])", time: "O(1)", space: "O(1)", note: "Direct address calculation: base + i × elementSize." },
  { operation: "Update at index (arr[i] = x)", time: "O(1)", space: "O(1)", note: "Overwrites the slot in-place." },
  { operation: "Append at end (with capacity)", time: "O(1)", space: "O(1)", note: "Amortized O(1) in ArrayList; O(n) on occasional resize." },
  { operation: "Insert / Delete at front or middle", time: "O(n)", space: "O(1)", note: "Requires shifting subsequent elements to stay contiguous." },
  { operation: "Search (Unsorted array)", time: "O(n)", space: "O(1)", note: "Must scan elements sequentially until found." },
  { operation: "Search (Sorted array)", time: "O(log n)", space: "O(1)", note: "Covered in the Searching module via Binary Search." }
];

const KEY_CONCEPTS = [
  {
    title: "Contiguous Memory & 0-Based Indexing",
    detail: "Elements sit side-by-side in memory, giving O(1) random access and strong CPU cache locality. Valid indices are always 0 to arr.length - 1."
  },
  {
    title: "Fixed int[] vs. Dynamic ArrayList",
    detail: "Java primitive arrays (`int[]`) have fixed length and zero boxing overhead. `ArrayList<Integer>` resizes automatically when full (amortized O(1) append)."
  },
  {
    title: "In-Place O(1) Space Mutations",
    detail: "Many interview problems ask you to modify an array in-place (Two Pointers, Dutch National Flag) rather than allocating an O(n) copy."
  },
  {
    title: "Eliminating O(n²) Nested Loops",
    detail: "Prefix Sum turns O(n) range-sum queries into O(1); Sliding Window and Two Pointers collapse nested subarray/pair scans to O(n)."
  }
];

export default function ArraysOverviewSection() {
  return (
    <div className="space-y-8 mb-12">
      {/* Common Operations & Time Complexities */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-lavender-600 dark:text-lavender-300" />
          <h2 className="font-display text-lg sm:text-xl font-bold text-ink dark:text-white">
            Common Array Operations &amp; Complexities
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-lavender-200/70 dark:border-zinc-800 font-mono text-[11px] uppercase text-ink-muted dark:text-zinc-400">
                <th className="py-2.5 pr-4">Operation</th>
                <th className="py-2.5 pr-4">Time</th>
                <th className="py-2.5 pr-4">Aux Space</th>
                <th className="py-2.5">Why</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-lavender-100 dark:divide-zinc-800/80 font-sans">
              {ARRAY_OPERATIONS.map((row) => (
                <tr key={row.operation}>
                  <td className="py-2.5 pr-4 font-semibold text-ink dark:text-zinc-100 whitespace-nowrap">
                    {row.operation}
                  </td>
                  <td className="py-2.5 pr-4 font-mono font-bold text-lavender-700 dark:text-lavender-300 whitespace-nowrap">
                    {row.time}
                  </td>
                  <td className="py-2.5 pr-4 font-mono text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                    {row.space}
                  </td>
                  <td className="py-2.5 text-ink-muted dark:text-zinc-300">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Concepts to Master */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-4 h-4 text-lavender-600 dark:text-lavender-300" />
          <h2 className="font-display text-lg sm:text-xl font-bold text-ink dark:text-white">
            Important Concepts to Understand
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {KEY_CONCEPTS.map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800"
            >
              <h3 className="font-sans font-bold text-sm text-ink dark:text-white mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-ink-muted dark:text-zinc-300 leading-relaxed font-sans">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Navigation */}
      <div className="p-5 rounded-2xl bg-cream-dark/40 dark:bg-zinc-900/40 border border-lavender-200/60 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <Link
          href="/foundations"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#152E2A] border border-lavender-200/70 dark:border-zinc-700 hover:border-lavender-400 text-ink dark:text-zinc-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-lavender-600" />
          <span>Prev Module: DSA Foundations</span>
        </Link>

        <Link
          href="/arrays/array-basics"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white font-semibold transition shadow-xs"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Start Lesson 1: Array Basics</span>
        </Link>

        <Link
          href="/searching"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#152E2A] border border-lavender-200/70 dark:border-zinc-700 hover:border-lavender-400 text-ink dark:text-zinc-200 transition"
        >
          <span>Next Module: Searching</span>
          <ArrowRight className="w-3.5 h-3.5 text-lavender-600" />
        </Link>
      </div>
    </div>
  );
}
