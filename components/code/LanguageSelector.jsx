"use client";

import { useRef } from "react";
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "@/lib/languages";

export default function LanguageSelector({
  value = DEFAULT_LANGUAGE,
  onChange,
  availableLanguages = null,
  compact = false,
  className = "",
}) {
  const tabRefs = useRef([]);

  const handleKeyDown = (e, idx) => {
    const count = SUPPORTED_LANGUAGES.length;
    let nextIdx = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % count;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + count) % count;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = count - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextLang = SUPPORTED_LANGUAGES[nextIdx];
      tabRefs.current[nextIdx]?.focus();
      onChange?.(nextLang.id);
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Programming language"
      className={`inline-flex flex-wrap items-center gap-1 p-0.5 rounded-lg bg-zinc-950 border border-zinc-800 ${className}`}
    >
      {SUPPORTED_LANGUAGES.map((lang, idx) => {
        const isSelected = value === lang.id;
        const isAvailable = availableLanguages
          ? Boolean(availableLanguages[lang.id]?.trim?.())
          : true;

        return (
          <button
            key={lang.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange?.(lang.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`${
              compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1 text-xs"
            } font-mono font-medium rounded-md transition cursor-pointer flex items-center gap-1.5 ${
              isSelected
                ? "bg-lavender-600 text-white shadow-sm"
                : isAvailable
                ? "text-zinc-300 hover:text-white hover:bg-zinc-800/70"
                : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
            }`}
          >
            <span>{lang.name}</span>
            {!isAvailable && (
              <span className="text-[9px] uppercase opacity-70 hidden sm:inline">
                Soon
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
