"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function LinkedListVisualizer({
  nodes = [],
  pointers = {}
}) {
  if (!nodes || nodes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-ink-muted dark:text-zinc-400">
        <p className="font-mono text-xs">Linked List is empty (head = null)</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
      case "pivot":
        return "bg-lavender-600 text-white border-lavender-700 shadow-md";
      case "found":
      case "sorted":
        return "bg-emerald-100 text-emerald-950 border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700";
      default:
        return "bg-white dark:bg-[#152E2A] text-slate-900 dark:text-zinc-100 border-slate-300 dark:border-zinc-700";
    }
  };

  const getPointerBadge = (index) => {
    const active = [];
    Object.entries(pointers).forEach(([name, pIndex]) => {
      if (pIndex === index) active.push(name);
    });
    if (active.length === 0) return null;

    return (
      <div className="flex flex-col items-center mt-2 animate-bounce">
        <span className="text-lavender-600 dark:text-lavender-400 text-[10px]">▲</span>
        <div className="flex gap-1">
          {active.map((p) => (
            <span
              key={p}
              className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-lavender-600 text-white shadow-sm"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full flex items-center justify-center py-8 overflow-x-auto">
      <div className="flex items-center gap-3 px-6 min-w-max">
        {nodes.map((node, idx) => {
          const colorClass = getStatusColor(node.highlight);

          return (
            <div key={node.id || idx} className="flex items-center gap-3">
              {/* Linked List Node Component */}
              <div className="flex flex-col items-center">
                <motion.div
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className={`flex rounded-2xl border-2 overflow-hidden shadow-warm-sm ${colorClass}`}
                >
                  {/* Value container */}
                  <div className="w-12 h-14 flex items-center justify-center font-mono font-bold text-base border-r border-slate-200 dark:border-zinc-700">
                    {node.val}
                  </div>
                  {/* Next pointer connector slot */}
                  <div className="w-8 h-14 flex items-center justify-center text-xs font-mono opacity-60">
                    •
                  </div>
                </motion.div>

                {/* Index & Pointers */}
                <span className="text-[10px] font-mono text-ink-muted dark:text-zinc-400 mt-1.5">
                  Node [{idx}]
                </span>
                {getPointerBadge(idx)}
              </div>

              {/* Connecting Pointer Arrow */}
              {idx < nodes.length - 1 ? (
                <div className="flex items-center text-lavender-600 dark:text-lavender-400 mb-6">
                  <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-ink-muted dark:text-zinc-400 mb-6">
                  <ArrowRight className="w-4 h-4 text-lavender-600 dark:text-lavender-400" />
                  <span className="px-2 py-0.5 text-xs font-mono rounded-md bg-rose-50 dark:bg-zinc-900 border border-rose-200 dark:border-zinc-700 text-rose-700 dark:text-rose-500 font-semibold">
                    null
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
