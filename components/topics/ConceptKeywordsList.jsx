"use client";

import { useState } from "react";
import { Tag, Sparkles } from "lucide-react";
import ConceptKeywordModal from "./ConceptKeywordModal";

export default function ConceptKeywordsList({ tags = [] }) {
  const [activeKeywordId, setActiveKeywordId] = useState(null);

  if (!tags || tags.length === 0) return null;

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-2.5">
        <Tag className="w-3.5 h-3.5 text-lavender-500" />
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-ink-muted dark:text-zinc-400">
          Clickable Concept Tags & Syntax (Click to inspect)
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => {
          const tagId = typeof tag === "string" ? tag.toLowerCase().replace(/[^a-z0-9]/g, "-") : tag.id;
          const label = typeof tag === "string" ? tag : tag.name;

          return (
            <button
              key={tagId}
              onClick={() => setActiveKeywordId(tagId)}
              className="px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-white dark:bg-[#1E1B2E] text-ink dark:text-zinc-200 border border-lavender-200 dark:border-lavender-800/80 hover:border-lavender-400 dark:hover:border-lavender-600 hover:text-lavender-700 dark:hover:text-lavender-300 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-lavender-400" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {activeKeywordId && (
        <ConceptKeywordModal
          keywordId={activeKeywordId}
          onClose={() => setActiveKeywordId(null)}
        />
      )}
    </div>
  );
}
