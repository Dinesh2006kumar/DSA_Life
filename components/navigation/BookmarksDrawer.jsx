"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Bookmark, Trash2, ArrowRight } from "lucide-react";

export default function BookmarksDrawer({ isOpen, onClose }) {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("dsa_bookmarks");
      if (stored) {
        try {
          setBookmarks(JSON.parse(stored));
        } catch {
          setBookmarks([]);
        }
      }
    }
  }, [isOpen]);

  const removeBookmark = (id) => {
    const updated = bookmarks.filter((b) => b.id !== id);
    setBookmarks(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("dsa_bookmarks", JSON.stringify(updated));
    }
  };

  const clearAll = () => {
    setBookmarks([]);
    if (typeof window !== "undefined") {
      localStorage.removeItem("dsa_bookmarks");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-espresso-primary/30 dark:bg-black/60 backdrop-blur-sm">
      <div
        className="w-full max-w-sm h-full bg-[#FAF7F0] dark:bg-[#292622] border-l border-[#E6DED3] dark:border-[#484139] shadow-warm-lg flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6DED3] dark:border-[#484139] bg-white dark:bg-[#211F1C]">
          <div className="flex items-center gap-2 text-espresso-primary dark:text-[#FAF7F0] font-semibold text-sm">
            <Bookmark className="w-4 h-4 text-terracotta" />
            <span className="font-display">Saved Bookmarks</span>
            <span className="text-xs font-mono text-espresso-muted">
              ({bookmarks.length})
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-espresso-muted hover:text-espresso-primary dark:hover:text-white hover:bg-[#F2EDE4] dark:hover:bg-[#34302B] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {bookmarks.length === 0 ? (
            <div className="py-16 text-center text-espresso-secondary">
              <Bookmark className="w-8 h-8 mx-auto mb-2 opacity-30 text-terracotta" />
              <p className="text-sm font-medium font-sans">No saved bookmarks yet</p>
              <p className="text-xs text-espresso-muted mt-1">
                Click the bookmark button on any algorithm page to review it here.
              </p>
            </div>
          ) : (
            bookmarks.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-[#34302B] border border-[#E6DED3] dark:border-[#484139] hover:border-terracotta transition group shadow-warm-sm"
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex-1 min-w-0 pr-2"
                >
                  <h4 className="text-xs font-semibold text-espresso-primary dark:text-[#FAF7F0] group-hover:text-terracotta truncate transition-colors font-sans">
                    {item.title}
                  </h4>
                  <span className="text-[10px] font-mono text-espresso-muted uppercase">
                    {item.category || "DSA"}
                  </span>
                </Link>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => removeBookmark(item.id)}
                    className="p-1 rounded text-espresso-muted hover:text-rose-600 transition"
                    title="Remove Bookmark"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="p-1 rounded text-espresso-muted hover:text-terracotta"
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
          <div className="p-4 border-t border-[#E6DED3] dark:border-[#484139] bg-white dark:bg-[#211F1C] flex items-center justify-between">
            <button
              onClick={clearAll}
              className="text-xs font-mono text-espresso-muted hover:text-rose-600 transition"
            >
              Clear All
            </button>
            <span className="text-[10px] font-mono text-espresso-muted">
              Browser Local Storage
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
