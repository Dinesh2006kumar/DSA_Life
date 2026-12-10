"use client";

import { motion } from "framer-motion";

export default function ArrayVisualizer({
  data = [],
  highlights = {},
  pointers = {},
  mode = "bars",
  maxVal = 100
}) {
  if (!data || data.length === 0) {
    return <div className="text-ink-muted dark:text-zinc-400 font-mono text-xs">No elements in array.</div>;
  }

  const calculatedMax = Math.max(...data.map((d) => Math.abs(d)), 10);
  const effectiveMax = Math.max(maxVal, calculatedMax);

  const getStatusColor = (status) => {
    switch (status) {
      case "comparing":
        return "bg-amber-100 text-amber-900 border-amber-400 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-600";
      case "swapping":
      case "pivot":
      case "active":
        return "bg-lavender-600 text-white border-lavender-700 shadow-sm";
      case "sorted":
      case "found":
        return "bg-emerald-100 text-emerald-900 border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-600";
      case "discarded":
        return "bg-cream-dark/50 dark:bg-zinc-900/50 text-ink-muted dark:text-zinc-500 border-lavender-200/40 dark:border-zinc-800/40 opacity-40";
      default:
        return "bg-white dark:bg-[#152E2A] text-ink dark:text-zinc-100 border-lavender-200 dark:border-zinc-700 hover:border-lavender-400";
    }
  };

  const getPointerBadge = (index) => {
    const activePointers = [];
    Object.entries(pointers).forEach(([pName, pIndex]) => {
      if (pIndex === index) {
        activePointers.push(pName);
      }
    });
    if (activePointers.length === 0) return null;

    return (
      <div className="flex flex-col items-center gap-0.5 mt-2 animate-bounce">
        <span className="text-lavender-600 dark:text-lavender-300 text-[10px]">▲</span>
        <div className="flex gap-1">
          {activePointers.map((p) => {
            const isSecondary = p.toLowerCase().includes("high") || p.toLowerCase().includes("right") || p.toLowerCase().includes("j");
            return (
              <span
                key={p}
                className={`px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded shadow-sm ${
                  isSecondary
                    ? "bg-lavender-200 text-ink dark:bg-lavender-900/70 dark:text-lavender-100 border border-lavender-400/50"
                    : "bg-lavender-600 text-white"
                }`}
              >
                {p}
              </span>
            );
          })}
        </div>
      </div>
    );
  };

  // Cell Mode for Searching, Two Pointers, Subarrays
  if (mode === "cells") {
    return (
      <div className="flex flex-col items-center justify-center py-6 w-full max-w-4xl">
        <div className="flex items-center gap-2 overflow-x-auto p-4 max-w-full">
          {data.map((val, idx) => {
            const status = highlights[idx] || "default";
            const colorClass = getStatusColor(status);

            return (
              <div key={idx} className="flex flex-col items-center min-w-[56px]">
                {/* Index label */}
                <span className="text-[10px] font-mono text-ink-muted dark:text-zinc-400 mb-1">
                  [{idx}]
                </span>

                {/* Array cell box */}
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center font-mono font-bold text-base shadow-warm-sm transition-colors ${colorClass}`}
                >
                  {val}
                </motion.div>

                {/* Pointer indicators */}
                {getPointerBadge(idx)}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Bar Mode for Sorting Visualizations
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl py-4">
      <div className="flex items-end justify-center gap-2 sm:gap-3 w-full h-56 px-4 pb-2 border-b border-lavender-200 dark:border-zinc-700">
        {data.map((val, idx) => {
          const status = highlights[idx] || "default";
          const colorClass = getStatusColor(status);
          const heightPercent = Math.max(12, Math.round((Math.abs(val) / effectiveMax) * 100));

          return (
            <div key={idx} className="flex flex-col items-center flex-1 max-w-[48px] h-full justify-end">
              {/* Value floating above bar */}
              <span className="text-[11px] font-mono font-semibold text-ink-secondary dark:text-zinc-300 mb-1">
                {val}
              </span>

              {/* Bar element */}
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                style={{ height: `${heightPercent}%` }}
                className={`w-full rounded-t-xl border-t-2 border-x transition-all ${colorClass}`}
              />

              {/* Index below bar */}
              <span className="text-[10px] font-mono text-ink-muted dark:text-zinc-400 mt-2">
                {idx}
              </span>

              {/* Pointer indicator */}
              {getPointerBadge(idx)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
