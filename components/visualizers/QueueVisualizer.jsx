"use client";

import { motion } from "framer-motion";

export default function QueueVisualizer({
  items = [],
  slots = null,
  isCircular = false,
  front = 0,
  rear = -1,
  maxCapacity = 6,
  highlightItem = null,
  dequeuedVal = null
}) {
  const displaySlots = isCircular && Array.isArray(slots) ? slots : items;
  const frontVal = isCircular ? (front >= 0 ? displaySlots[front] : "None") : (items.length > 0 ? items[0] : "None");
  const rearVal = isCircular ? (rear >= 0 ? displaySlots[rear] : "None") : (items.length > 0 ? items[items.length - 1] : "None");

  return (
    <div className="flex flex-col items-center justify-center py-6 w-full max-w-2xl">
      {/* Queue Header stats */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-4 text-xs font-mono text-ink-secondary dark:text-zinc-300">
        <span className="flex items-center gap-1">
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">FRONT:</span>{" "}
          {isCircular ? `${front} (${frontVal ?? "None"})` : frontVal}
        </span>
        <span className="flex items-center gap-1">
          <span className="text-lavender-600 dark:text-lavender-400 font-bold">REAR:</span>{" "}
          {isCircular ? `${rear} (${rearVal ?? "None"})` : rearVal}
        </span>
        <span>
          Size: {items.length} / {maxCapacity}
        </span>
      </div>

      {/* Horizontal Queue Pipeline */}
      <div className="relative flex items-center justify-center w-full px-12 py-6">
        {/* Dequeue Arrow (Exit Left) */}
        <div className="absolute left-0 flex flex-col items-center text-rose-700 dark:text-rose-500">
          <span className="text-[10px] font-mono font-semibold">DEQUEUE</span>
          <span className="text-lg">←</span>
        </div>

        {/* Queue Slots Container */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-3 rounded-2xl border-2 border-slate-300 dark:border-zinc-700 bg-slate-100/90 dark:bg-zinc-900 min-h-[84px] shadow-inner">
          {!isCircular && items.length === 0 ? (
            <div className="px-12 py-3 text-ink-muted dark:text-zinc-400 text-xs font-mono">
              Queue is empty
            </div>
          ) : (
            displaySlots.map((val, idx) => {
              const isEmptySlot = val === null || val === undefined;
              const isFront = isCircular ? idx === front && !isEmptySlot : idx === 0;
              const isRear = isCircular ? idx === rear && !isEmptySlot : idx === items.length - 1;
              const isHighlighted = !isEmptySlot && val === highlightItem;

              return (
                <div key={`${idx}-${val ?? "empty"}`} className="flex flex-col items-center">
                  {/* Top pointer badge */}
                  <div className="h-5 flex items-center">
                    {isFront && (
                      <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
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
                      isEmptySlot
                        ? "bg-white/60 dark:bg-transparent border-dashed border-slate-300 dark:border-zinc-700 text-slate-500 dark:text-zinc-500 text-xs"
                        : isHighlighted
                        ? "bg-amber-100 text-amber-950 border-amber-500"
                        : isFront
                        ? "bg-emerald-100 text-emerald-950 border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700"
                        : isRear
                        ? "bg-lavender-600 text-white border-lavender-700 shadow-md"
                        : "bg-white dark:bg-[#152E2A] border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
                    }`}
                  >
                    {isEmptySlot ? `[${idx}]` : val}
                  </motion.div>

                  {/* Bottom pointer badge */}
                  <div className="h-5 flex items-center mt-1">
                    {isRear && (
                      <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-lavender-100 text-lavender-800 dark:bg-lavender-950/60 dark:text-lavender-300 border border-lavender-300 dark:border-lavender-700">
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
        <div className="absolute right-0 flex flex-col items-center text-lavender-600 dark:text-lavender-400">
          <span className="text-[10px] font-mono font-semibold">ENQUEUE</span>
          <span className="text-lg">←</span>
        </div>
      </div>

      {dequeuedVal !== null && (
        <div className="mt-2 text-xs font-mono text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20 px-3 py-1 rounded-lg border border-rose-300 dark:border-rose-800">
          Dequeued: <span className="font-bold">{dequeuedVal}</span>
        </div>
      )}
    </div>
  );
}
