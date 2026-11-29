"use client";

import { motion } from "framer-motion";

export default function QueueVisualizer({
  items = [],
  front = 0,
  rear = -1,
  maxCapacity = 6,
  highlightItem = null,
  dequeuedVal = null
}) {
  return (
    <div className="flex flex-col items-center justify-center py-6 w-full max-w-2xl">
      {/* Queue Header stats */}
      <div className="flex items-center gap-4 mb-4 text-xs font-mono text-espresso-secondary">
        <span className="flex items-center gap-1">
          <span className="text-[#5B754A] dark:text-sage font-bold">FRONT:</span> {items.length > 0 ? items[0] : "None"}
        </span>
        <span className="flex items-center gap-1">
          <span className="text-terracotta font-bold">REAR:</span> {items.length > 0 ? items[items.length - 1] : "None"}
        </span>
        <span>
          Size: {items.length} / {maxCapacity}
        </span>
      </div>

      {/* Horizontal Queue Pipeline */}
      <div className="relative flex items-center justify-center w-full px-8 py-6">
        {/* Dequeue Arrow (Exit Left) */}
        <div className="absolute left-0 flex flex-col items-center text-rose-500">
          <span className="text-[10px] font-mono font-semibold">DEQUEUE</span>
          <span className="text-lg">←</span>
        </div>

        {/* Queue Slots Container */}
        <div className="flex items-center gap-2 p-3 rounded-2xl border-2 border-[#E6DED3] dark:border-[#484139] bg-[#FAF7F0] dark:bg-[#211F1C] min-h-[84px] shadow-inner">
          {items.length === 0 ? (
            <div className="px-12 py-3 text-espresso-muted text-xs font-mono">
              Queue is empty
            </div>
          ) : (
            items.map((val, idx) => {
              const isFront = idx === 0;
              const isRear = idx === items.length - 1;
              const isHighlighted = val === highlightItem;

              return (
                <div key={`${idx}-${val}`} className="flex flex-col items-center">
                  {/* Top pointer badge */}
                  <div className="h-5 flex items-center">
                    {isFront && (
                      <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-[#D8E6CE] dark:bg-[#25331E] text-sage-darkText dark:text-sage border border-[#B5CBA5]">
                        Front
                      </span>
                    )}
                  </div>

                  {/* Element box */}
                  <motion.div
                    layout
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center font-mono font-bold text-base shadow-warm-sm ${
                      isHighlighted
                        ? "bg-dusty text-dusty-darkText border-dusty-dark"
                        : isFront
                        ? "bg-sage text-sage-darkText border-sage-dark dark:bg-[#25331E] dark:text-sage"
                        : isRear
                        ? "bg-terracotta text-white border-terracotta-600 shadow-citrus"
                        : "bg-white dark:bg-[#34302B] border-[#E6DED3] dark:border-[#484139] text-espresso-primary dark:text-[#FAF7F0]"
                    }`}
                  >
                    {val}
                  </motion.div>

                  {/* Bottom pointer badge */}
                  <div className="h-5 flex items-center mt-1">
                    {isRear && (
                      <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-terracotta-100 text-terracotta-800 dark:bg-terracotta-900/30 dark:text-terracotta border border-terracotta-300">
                        Rear
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Enqueue Arrow (Enter Right) */}
        <div className="absolute right-0 flex flex-col items-center text-terracotta">
          <span className="text-[10px] font-mono font-semibold">ENQUEUE</span>
          <span className="text-lg">←</span>
        </div>
      </div>

      {dequeuedVal !== null && (
        <div className="mt-2 text-xs font-mono text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20 px-3 py-1 rounded-lg border border-rose-200 dark:border-rose-800">
          Dequeued: <span className="font-bold">{dequeuedVal}</span>
        </div>
      )}
    </div>
  );
}
