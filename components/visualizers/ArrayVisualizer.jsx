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
    return <div className="text-espresso-muted font-mono text-xs">No elements in array.</div>;
  }

  const calculatedMax = Math.max(...data.map((d) => Math.abs(d)), 10);
  const effectiveMax = Math.max(maxVal, calculatedMax);

  // Exact Section 8 Color Mappings:
  // Terracotta Orange: Current operation, active index, selected element, current algorithm step
  // Sage Green: Successfully completed operation, sorted element, target found, final result
  // Dusty Rose: Comparison state, special condition, important secondary highlight
  // Powder Blue: Secondary pointer, reference index, supporting element, auxiliary data
  // Espresso: Default labels, main text, array values
  const getStatusColor = (status) => {
    switch (status) {
      case "comparing":
        // Dusty Rose for comparison
        return "bg-dusty text-dusty-darkText border-dusty-dark dark:bg-[#522127] dark:text-dusty dark:border-[#BD7A82]";
      case "swapping":
      case "pivot":
      case "active":
        // Terracotta Orange for active operations & swaps
        return "bg-terracotta text-white border-terracotta-600 shadow-citrus";
      case "sorted":
      case "found":
        // Sage Green for sorted / found
        return "bg-sage text-sage-darkText border-sage-dark dark:bg-[#25331E] dark:text-sage dark:border-[#6F8C5C]";
      case "discarded":
        return "bg-[#F2EDE4]/50 dark:bg-[#262320]/50 text-espresso-muted border-[#E6DED3]/40 dark:border-[#484139]/40 opacity-35";
      default:
        // Default warm white/porcelain box
        return "bg-white dark:bg-[#34302B] text-espresso-primary dark:text-[#FAF7F0] border-[#E6DED3] dark:border-[#484139] hover:border-terracotta/50";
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
        <span className="text-terracotta text-[10px]">▲</span>
        <div className="flex gap-1">
          {activePointers.map((p) => {
            const isPowder = p.toLowerCase().includes("high") || p.toLowerCase().includes("j");
            return (
              <span
                key={p}
                className={`px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded shadow-sm ${
                  isPowder
                    ? "bg-powder text-powder-darkText dark:bg-[#223954] dark:text-powder border border-powder-dark/30"
                    : "bg-terracotta text-white"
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
                <span className="text-[10px] font-mono text-espresso-muted mb-1">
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
      <div className="flex items-end justify-center gap-2 sm:gap-3 w-full h-56 px-4 pb-2 border-b border-[#E6DED3] dark:border-[#484139]">
        {data.map((val, idx) => {
          const status = highlights[idx] || "default";
          const colorClass = getStatusColor(status);
          const heightPercent = Math.max(12, Math.round((Math.abs(val) / effectiveMax) * 100));

          return (
            <div key={idx} className="flex flex-col items-center flex-1 max-w-[48px] h-full justify-end">
              {/* Value floating above bar */}
              <span className="text-[11px] font-mono font-semibold text-espresso-secondary mb-1">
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
              <span className="text-[10px] font-mono text-espresso-muted mt-2">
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
