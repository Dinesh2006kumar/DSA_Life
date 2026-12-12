"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Bookmark, Trash2, ArrowRight } from "lucide-react";
import {
  STORAGE_KEYS,
  getBookmarks,
  removeBookmarkItem,
  clearBookmarks,
  subscribeStorageKey,
} from "@/lib/storage";

export default function BookmarksDrawer({ isOpen, onClose }) {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    setBookmarks(getBookmarks());
    return subscribeStorageKey(STORAGE_KEYS.BOOKMARKS, () => {
      setBookmarks(getBookmarks());
    });
  }, [isOpen]);

  const removeBookmark = (id) => {
    setBookmarks(removeBookmarkItem(id));
  };

  const clearAll = () => {
    setBookmarks(clearBookmarks());
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/30 dark:bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Bookmarks"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm h-full bg-cream dark:bg-[#0F1F1D] border-l border-cream-border dark:border-zinc-800 shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-cream-border dark:border-zinc-800 bg-white dark:bg-[#152E2A]">
          <div className="flex items-center gap-2 text-ink dark:text-white font-semibold text-sm">
            <Bookmark className="w-4 h-4 text-lavender-600 dark:text-lavender-400" />
            <span className="font-display">Saved Bookmarks</span>
            <span className="text-xs font-mono text-ink-muted dark:text-zinc-400">
              ({bookmarks.length})
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close saved bookmarks"
            className="p-1.5 rounded-lg text-ink-muted hover:text-ink dark:text-zinc-400 dark:hover:text-white hover:bg-cream-surface dark:hover:bg-zinc-800 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {bookmarks.length === 0 ? (
            <div className="py-16 text-center text-ink-secondary dark:text-zinc-300">
              <Bookmark className="w-8 h-8 mx-auto mb-2 opacity-30 text-lavender-600 dark:text-lavender-400" />
              <p className="text-sm font-medium font-sans">No saved bookmarks yet</p>
              <p className="text-xs text-ink-muted dark:text-zinc-400 mt-1">
                Click the bookmark button on any algorithm page to review it here.
              </p>
            </div>
          ) : (
            bookmarks.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-[#152E2A] border border-cream-border dark:border-zinc-700 hover:border-lavender-500 transition group shadow-sm"
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex-1 min-w-0 pr-2"
                >
                  <h4 className="text-xs font-semibold text-ink dark:text-white group-hover:text-lavender-600 dark:group-hover:text-lavender-400 truncate transition-colors font-sans">
                    {item.title}
                  </h4>
                  <span className="text-[10px] font-mono text-ink-muted dark:text-zinc-400 uppercase">
                    {item.category || "DSA"}
                  </span>
                </Link>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => removeBookmark(item.id)}
                    aria-label={`Remove ${item.title} from bookmarks`}
                    className="p-1 rounded text-ink-muted dark:text-zinc-400 hover:text-rose-600 transition"
                    title="Remove Bookmark"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-label={`Open ${item.title}`}
                    className="p-1 rounded text-ink-muted dark:text-zinc-400 hover:text-lavender-600 dark:hover:text-lavender-400"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {bookmarks.length > 0 && (
          <div className="p-4 border-t border-cream-border dark:border-zinc-800 bg-white dark:bg-[#152E2A] flex items-center justify-between">
            <button
              onClick={clearAll}
              className="text-xs font-mono text-ink-muted dark:text-zinc-400 hover:text-rose-600 transition"
            >
              Clear All
            </button>
            <span className="text-[10px] font-mono text-ink-muted dark:text-zinc-400">
              Browser Local Storage
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
