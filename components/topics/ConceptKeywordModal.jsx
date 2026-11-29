"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  X,
  Code2,
  Copy,
  Check,
  ExternalLink,
  BookOpen,
  Sparkles,
  Terminal,
  HelpCircle,
  Lightbulb
} from "lucide-react";
import { CONCEPT_KEYWORDS } from "@/data/conceptKeywords";

export default function ConceptKeywordModal({ keywordId, onClose }) {
  const [copied, setCopied] = useState(false);
  const keyword = CONCEPT_KEYWORDS[keywordId] || {
    name: keywordId,
    category: "Data Structures & Algorithms",
    definition: `In-depth concept explanation and Java implementation details for ${keywordId}.`,
    whyUsed: "Optimizes algorithmic complexity and ensures standard language idiom adherence.",
    javaSyntax: `// Standard Java Syntax for ${keywordId}`,
    javaExample: `// Sample Java Code for ${keywordId}\npublic class Demo {\n    public static void main(String[] args) {\n        System.out.println("Concept execution for ${keywordId}");\n    }\n}`,
    expectedOutput: `Concept execution for ${keywordId}`,
    relatedTopic: {
      title: "Explore Topic",
      href: "/explore"
    }
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleCopy = () => {
    if (keyword.javaExample) {
      navigator.clipboard.writeText(keyword.javaExample);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 dark:bg-black/70 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#1E1B2E] border border-lavender-200/80 dark:border-lavender-900/60 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-all"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-lavender-200/50 dark:border-zinc-800 bg-cream-dark/40 dark:bg-zinc-800/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-lavender-100 dark:bg-lavender-900/60 text-lavender-700 dark:text-lavender-300 border border-lavender-200 dark:border-lavender-800">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-mono text-base font-bold text-ink dark:text-white">
                  {keyword.name}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-lavender-50 dark:bg-lavender-950/60 text-lavender-700 dark:text-lavender-300 border border-lavender-200/60 dark:border-lavender-800">
                  {keyword.category}
                </span>
              </div>
              <p className="text-xs text-ink-muted dark:text-zinc-400 font-sans">
                Interactive Syntax & Concept Reference
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-ink-muted dark:text-zinc-400 hover:text-ink dark:hover:text-white hover:bg-cream-dark dark:hover:bg-zinc-800 transition cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1 font-sans">
          {/* Definition */}
          <div className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-lavender-700 dark:text-lavender-300 uppercase mb-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Definition</span>
            </div>
            <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed">
              {keyword.definition}
            </p>
          </div>

          {/* Why it is used */}
          <div className="p-4 rounded-2xl bg-cream/50 dark:bg-zinc-900/40 border border-lavender-200/50 dark:border-zinc-800">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-lavender-700 dark:text-lavender-300 uppercase mb-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Why We Use It</span>
            </div>
            <p className="text-sm text-ink dark:text-zinc-200 leading-relaxed">
              {keyword.whyUsed}
            </p>
          </div>

          {/* Java Code Example */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-ink-muted dark:text-zinc-400 uppercase flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-lavender-500" />
                <span>Java Code Implementation</span>
              </span>
              <button
                onClick={handleCopy}
                className="text-xs font-mono text-lavender-600 dark:text-lavender-300 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-500" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> Copy Code
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl bg-[#181622] text-[#F3F1FD] border border-lavender-900/40 p-4 font-mono text-xs overflow-x-auto shadow-inner leading-relaxed">
              <pre>{keyword.javaExample}</pre>
            </div>
          </div>

          {/* Expected Output */}
          <div>
            <span className="text-xs font-mono font-bold text-ink-muted dark:text-zinc-400 uppercase flex items-center gap-1.5 mb-2">
              <Terminal className="w-3.5 h-3.5 text-emerald-500" />
              <span>Expected Output</span>
            </span>
            <div className="rounded-xl bg-cream dark:bg-zinc-900 border border-lavender-200/60 dark:border-zinc-800 p-3 font-mono text-xs text-emerald-600 dark:text-emerald-400">
              {keyword.expectedOutput}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-lavender-200/50 dark:border-zinc-800 bg-cream-dark/30 dark:bg-zinc-800/40 flex items-center justify-between">
          {keyword.relatedTopic ? (
            <Link
              href={keyword.relatedTopic.href}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-lavender-700 dark:text-lavender-300 hover:underline"
            >
              <span>Explore related topic: {keyword.relatedTopic.title}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <div />
          )}

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-xs font-mono font-semibold bg-lavender-600 hover:bg-lavender-700 text-white transition shadow-xs cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
