"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import {
  STORAGE_KEYS,
  getProgressMap,
  toggleProgressItem,
  subscribeStorageKey,
} from "@/lib/storage";

export default function CategoryProgressTracker({ categoryTitle, subtopics = [] }) {
  const [progress, setProgress] = useState({});

  useEffect(() => {
    setProgress(getProgressMap());
    return subscribeStorageKey(STORAGE_KEYS.PROGRESS, () => {
      setProgress(getProgressMap());
    });
  }, []);

  const completedCount = subtopics.filter((sub) => !!progress[sub.id]).length;
  const total = subtopics.length;
  const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  const toggleSubtopic = (subId) => {
    const { progress: updated } = toggleProgressItem(subId);
    setProgress(updated);
  };

  if (total === 0) return null;

  return (
    <div className="mb-8 p-5 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase text-lavender-700 dark:text-lavender-300">
            {categoryTitle} Progress
          </span>
          <p className="text-xs text-ink-muted dark:text-zinc-400 font-sans mt-0.5">
            Synced with your Learning Roadmap in browser storage
          </p>
        </div>
        <div className="text-xs font-mono font-bold text-ink dark:text-white">
          <span className="text-emerald-600 dark:text-emerald-400">{completedCount}</span> / {total} Completed ({pct}%)
        </div>
      </div>

      <div className="w-full h-2 rounded-full bg-cream-dark dark:bg-zinc-800 overflow-hidden mb-4">
        <div
          className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {subtopics.map((sub) => {
          const done = !!progress[sub.id];
          return (
            <button
              key={sub.id}
              type="button"
              onClick={() => toggleSubtopic(sub.id)}
              aria-pressed={done}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono border transition cursor-pointer ${
                done
                  ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 font-semibold"
                  : "bg-cream/60 dark:bg-zinc-900/50 border-lavender-200/60 dark:border-zinc-700 text-ink-muted dark:text-zinc-300 hover:border-lavender-400"
              }`}
            >
              {done ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              ) : (
                <Circle className="w-3.5 h-3.5 opacity-40 shrink-0" />
              )}
              <span>{sub.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
