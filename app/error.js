"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw, Compass } from "lucide-react";

export default function GlobalError({ error, reset }) {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#152E2A] border border-rose-200 dark:border-rose-900/50 shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h1 className="font-display font-bold text-2xl text-ink dark:text-white mb-2">
          Something went wrong
        </h1>
        <p className="text-sm text-ink-muted dark:text-zinc-300 font-sans mb-6">
          {error?.message || "An unexpected error occurred while rendering this page."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => reset?.()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-semibold transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cream dark:bg-zinc-900 border border-lavender-200 dark:border-zinc-700 text-ink dark:text-zinc-100 text-xs font-semibold hover:border-lavender-500 transition"
          >
            <Compass className="w-4 h-4" />
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
