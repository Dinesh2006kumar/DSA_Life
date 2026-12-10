"use client";

import { motion } from "framer-motion";

export default function StackVisualizer({
  items = [],
  top = -1,
  maxCapacity = 6,
  action = "idle",
  highlightItem = null,
  poppedVal = null
}) {
  const emptySlots = Math.max(0, maxCapacity - items.length);

  return (
    <div className="flex flex-col items-center justify-center py-6 w-full max-w-md">
      {/* Top of Stack banner */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-mono uppercase tracking-wider text-ink-secondary dark:text-zinc-300">
          Stack Capacity: {items.length} / {maxCapacity}
        </span>
        {top === maxCapacity - 1 && (
          <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
            Full
          </span>
        )}
        {top === -1 && (
          <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-cream-surface dark:bg-zinc-900 text-ink-muted dark:text-zinc-400 border border-cream-border dark:border-zinc-700">
            Empty
          </span>
        )}
      </div>

      {/* Vertical Stack Container */}
      <div className="relative w-48 border-x-4 border-b-4 border-ink-primary/30 dark:border-zinc-700 rounded-b-3xl bg-cream-surface dark:bg-zinc-900 p-2 flex flex-col-reverse gap-2 min-h-[260px] justify-start shadow-inner">
        {/* Render actual items */}
        {items.map((val, idx) => {
          const isTop = idx === top;
          const isHighlighted = val === highlightItem;

          return (
            <motion.div
              key={`${idx}-${val}`}
              layout
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className={`relative h-12 rounded-xl flex items-center justify-between px-4 font-mono font-bold text-base border-2 shadow-warm-sm ${
                isHighlighted
                  ? "bg-amber-400 text-zinc-950 border-amber-500"
                  : isTop
                  ? "bg-lavender-600 text-white border-lavender-700 shadow-md"
                  : "bg-white dark:bg-[#152E2A] border-cream-border dark:border-zinc-700 text-ink-primary dark:text-zinc-100"
              }`}
            >
              <span>{val}</span>
              <span className={`text-xs font-normal ${isTop ? "text-white/80" : "text-ink-muted dark:text-zinc-400"}`}>
                [{idx}]
              </span>

              {isTop && (
                <div className="absolute -left-16 flex items-center gap-1 text-lavender-600 dark:text-lavender-400 animate-pulse">
                  <span className="text-xs font-mono font-bold">TOP</span>
                  <span className="text-sm">➔</span>
                </div>
              )}
            </motion.div>
          );
        })}

        {/* Empty slots placeholders */}
        {Array.from({ length: emptySlots }).map((_, i) => (
          <div
            key={`empty-${i}`}
            className="h-12 rounded-xl border border-dashed border-cream-border dark:border-zinc-700 flex items-center justify-center text-xs text-ink-muted dark:text-zinc-400 font-mono"
          >
            empty
          </div>
        ))}
      </div>

      {/* Action Notification Tag */}
      {poppedVal !== null && (
        <div className="mt-4 px-3 py-1 rounded-lg bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs font-mono">
          Popped: <span className="font-bold">{poppedVal}</span>
        </div>
      )}
    </div>
  );
}
