"use client";

import { useState, useMemo } from "react";
import AlgorithmVisualizerHub from "@/components/visualizers/AlgorithmVisualizerHub";
import { DSA_TOPICS } from "@/data/topics";
import { getVisualizerConfig } from "@/lib/visualization-engine/visualizerRegistry";
import { PlaySquare, Filter, Sparkles } from "lucide-react";

export default function VisualizersPage() {
  const [selectedAlgo, setSelectedAlgo] = useState("binary-search");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const visualizersList = useMemo(
    () =>
      DSA_TOPICS.flatMap((topic) =>
        (topic.subtopics || [])
          .filter((sub) => Boolean(getVisualizerConfig(sub.slug)))
          .map((sub) => ({
            id: sub.slug,
            title: sub.title,
            category: topic.slug,
            tag: topic.title,
          }))
      ),
    []
  );

  const categories = useMemo(() => {
    const present = new Set(visualizersList.map((v) => v.category));
    return [
      { id: "all", label: "All Visualizers" },
      ...DSA_TOPICS.filter((t) => present.has(t.slug)).map((t) => ({ id: t.slug, label: t.title }))
    ];
  }, []);

  const filteredVisualizers = visualizersList.filter((v) => {
    if (categoryFilter === "all") return true;
    return v.category === categoryFilter;
  });

  const currentVisualizer = visualizersList.find((v) => v.id === selectedAlgo) || visualizersList[0];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender-100 dark:bg-lavender-900/40 border border-lavender-200 dark:border-lavender-800 text-lavender-700 dark:text-lavender-200 text-xs font-mono mb-2 font-semibold">
          <PlaySquare className="w-3.5 h-3.5" /> Interactive Algorithm Visualizer Lab
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink dark:text-white tracking-tight">
          Algorithm Visualizer Hub
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-ink-muted dark:text-zinc-300 max-w-3xl leading-relaxed font-sans">
          Step through algorithms with playback controls. Inspect how memory is mutated, examine active search bounds, and observe pointer shifts in real-time.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategoryFilter(c.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition cursor-pointer ${
              categoryFilter === c.id
                ? "bg-lavender-600 text-white font-bold shadow-xs"
                : "bg-white dark:bg-[#1E1B2E] text-ink-muted dark:text-zinc-300 border border-lavender-200/80 dark:border-zinc-800 hover:border-lavender-400"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Main Layout: Selector Grid + Active Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Side: Algorithm Selectors */}
        <div className="lg:col-span-1 space-y-2 max-h-[780px] overflow-y-auto pr-1">
          <span className="text-[11px] font-mono text-ink-muted dark:text-zinc-400 uppercase font-bold px-2 block mb-2">
            Available Algorithms ({filteredVisualizers.length})
          </span>
          {filteredVisualizers.map((algo) => {
            const isSelected = selectedAlgo === algo.id;
            return (
              <button
                key={algo.id}
                onClick={() => setSelectedAlgo(algo.id)}
                className={`w-full text-left p-3 rounded-2xl border transition flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? "bg-lavender-100 dark:bg-lavender-900/60 border-lavender-400 text-lavender-800 dark:text-lavender-100 font-bold shadow-xs"
                    : "bg-white dark:bg-[#1E1B2E] border-lavender-200/60 dark:border-zinc-800 text-ink dark:text-zinc-300 hover:border-lavender-300"
                }`}
              >
                <div>
                  <div className="text-xs font-sans font-semibold">{algo.title}</div>
                  <div className="text-[10px] font-mono text-ink-muted dark:text-zinc-400 mt-0.5">
                    {algo.tag}
                  </div>
                </div>
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-lavender-600" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Side: Active Visualizer Hub */}
        <div className="lg:col-span-3">
          <AlgorithmVisualizerHub
            algorithmId={selectedAlgo}
            title={currentVisualizer.title}
          />
        </div>
      </div>
    </div>
  );
}
