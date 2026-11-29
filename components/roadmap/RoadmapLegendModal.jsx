"use client";

import { X, Check, Clock, Lock, Sparkles, Star } from "lucide-react";

export default function RoadmapLegendModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-primary/40 dark:bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-[#FAF7F0] dark:bg-[#292622] border border-[#E6DED3] dark:border-[#484139] shadow-warm-lg p-6 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E6DED3] dark:border-[#484139] pb-3">
          <h3 className="font-display font-bold text-lg text-espresso-primary dark:text-[#FAF7F0]">
            Roadmap Legend & Visual Guide
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-espresso-muted hover:text-espresso-primary dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Node States */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase text-espresso-muted font-bold tracking-wider">
            Node Statuses
          </h4>

          <div className="grid grid-cols-1 gap-2.5 text-xs font-sans">
            <div className="p-3 rounded-xl bg-white dark:bg-[#211F1C] border border-terracotta flex items-center gap-3">
              <span className="px-2 py-0.5 rounded-full bg-terracotta text-white font-mono text-[9px] font-bold uppercase flex items-center gap-1">
                <Star className="w-2.5 h-2.5 fill-current" /> Start Here
              </span>
              <span className="text-espresso-secondary">
                Recommended entry point for beginners with zero prerequisites.
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#F4F8F1] dark:bg-[#25331E] border border-[#A8C69A] flex items-center gap-3">
              <span className="px-2 py-0.5 rounded-md bg-[#D8E6CE] dark:bg-[#334629] text-sage-darkText dark:text-sage font-mono text-[9px] font-bold flex items-center gap-1">
                <Check className="w-2.5 h-2.5 stroke-[3]" /> Completed
              </span>
              <span className="text-espresso-secondary">
                Topic completed by student. Unlocks downstream dependent concepts.
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#FCF5F1] dark:bg-[#38281F] border border-terracotta flex items-center gap-3">
              <span className="px-2 py-0.5 rounded-md bg-terracotta-100 text-terracotta font-mono text-[9px] font-bold">
                In Progress
              </span>
              <span className="text-espresso-secondary">
                Topic currently being studied by the student.
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#211F1C] border-2 border-dashed border-terracotta flex items-center gap-3">
              <span className="px-2 py-0.5 rounded-full bg-terracotta text-white font-mono text-[9px] font-bold uppercase flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> Next
              </span>
              <span className="text-espresso-secondary">
                Recommended next topic based on completed prerequisites.
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#211F1C] border border-[#E6DED3] dark:border-[#484139] flex items-center gap-3">
              <span className="px-2 py-0.5 rounded-md bg-[#F2EDE4] dark:bg-[#34302B] text-espresso-muted font-mono text-[9px]">
                Not Started
              </span>
              <span className="text-espresso-secondary">
                Open for exploration anytime.
              </span>
            </div>
          </div>
        </div>

        {/* Connection Types */}
        <div className="space-y-3 border-t border-[#E6DED3] dark:border-[#484139] pt-4">
          <h4 className="text-xs font-mono uppercase text-espresso-muted font-bold tracking-wider">
            Directional Connections
          </h4>

          <div className="space-y-2 text-xs font-sans text-espresso-secondary">
            <div className="flex items-center gap-3">
              <div className="w-12 h-0.5 bg-terracotta" />
              <span>
                <strong>Recommended Sequence:</strong> The optimal sequential path through DSA.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-0.5 border-t-2 border-dashed border-[#D8D0C3] dark:border-[#484139]" />
              <span>
                <strong>Prerequisite Dependency:</strong> Required foundational knowledge.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-0.5 bg-[#8EAA7B]" />
              <span>
                <strong>Completed Prerequisite:</strong> Dependency satisfied.
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-terracotta text-white font-semibold text-xs font-mono shadow-citrus"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
