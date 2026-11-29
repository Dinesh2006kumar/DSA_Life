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
        <span className="text-xs font-mono uppercase tracking-wider text-espresso-secondary">
          Stack Capacity: {items.length} / {maxCapacity}
        </span>
        {top === maxCapacity - 1 && (
          <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
            Full
          </span>
        )}
        {top === -1 && (
          <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-[#F2EDE4] dark:bg-[#34302B] text-espresso-muted border border-[#E6DED3] dark:border-[#484139]">
            Empty
          </span>
        )}
      </div>

      {/* Vertical Stack Container */}
      <div className="relative w-48 border-x-4 border-b-4 border-espresso-primary/40 dark:border-[#484139] rounded-b-3xl bg-[#FAF7F0] dark:bg-[#211F1C] p-2 flex flex-col-reverse gap-2 min-h-[260px] justify-start shadow-inner">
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
                  ? "bg-dusty text-dusty-darkText border-dusty-dark"
                  : isTop
                  ? "bg-terracotta text-white border-terracotta-600 shadow-citrus"
                  : "bg-white dark:bg-[#34302B] border-[#E6DED3] dark:border-[#484139] text-espresso-primary dark:text-[#FAF7F0]"
              }`}
            >
              <span>{val}</span>
              <span className={`text-xs font-normal ${isTop ? "text-white/80" : "text-espresso-muted"}`}>
                [{idx}]
              </span>

              {isTop && (
                <div className="absolute -left-16 flex items-center gap-1 text-terracotta animate-pulse">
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
            className="h-12 rounded-xl border border-dashed border-[#E6DED3] dark:border-[#484139] flex items-center justify-center text-xs text-espresso-muted font-mono"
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
