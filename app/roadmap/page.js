"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import ExpandableRoadmapTree from "@/components/roadmap/ExpandableRoadmapTree";
import { ROADMAP_NODES, ROADMAP_EDGES } from "@/data/roadmapData";
import { GitBranch, Network, ListTree, Compass } from "lucide-react";

const RoadmapGraph = dynamic(
  () => import("@/components/roadmap/RoadmapGraph"),
  { ssr: false }
);
const RoadmapCurriculumView = dynamic(
  () => import("@/components/roadmap/RoadmapCurriculumView"),
  { ssr: false }
);

export default function RoadmapPage() {
  const [viewMode, setViewMode] = useState("tree"); // "tree" (default), "graph", "curriculum"

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-lavender-200/60 dark:border-lavender-900/40">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-lavender-100 dark:bg-lavender-900/40 text-lavender-700 dark:text-lavender-200 border border-lavender-200 dark:border-lavender-800 mb-3">
            <Compass className="w-3.5 h-3.5 text-lavender-500" />
            <span>Structured Learning Guide</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink dark:text-white">
            DSA Learning Roadmap
          </h1>
          <p className="font-sans text-sm sm:text-base text-ink-muted dark:text-zinc-400 mt-2 max-w-2xl">
            A clean, hierarchical curriculum guiding you from absolute programming foundations to advanced graph and dynamic programming techniques.
          </p>
        </div>

        {/* View Switcher Pills */}
        <div className="inline-flex p-1.5 rounded-2xl bg-cream-dark/60 dark:bg-zinc-800/80 border border-lavender-200/50 dark:border-zinc-700">
          <button
            onClick={() => setViewMode("tree")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
              viewMode === "tree"
                ? "bg-white dark:bg-[#152E2A] text-lavender-700 dark:text-lavender-200 shadow-sm border border-lavender-200 dark:border-lavender-800"
                : "text-ink-muted dark:text-zinc-400 hover:text-ink dark:hover:text-zinc-200"
            }`}
          >
            <ListTree className="w-3.5 h-3.5" />
            <span>Expandable Tree</span>
          </button>
          <button
            onClick={() => setViewMode("graph")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
              viewMode === "graph"
                ? "bg-white dark:bg-[#152E2A] text-lavender-700 dark:text-lavender-200 shadow-sm border border-lavender-200 dark:border-lavender-800"
                : "text-ink-muted dark:text-zinc-400 hover:text-ink dark:hover:text-zinc-200"
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Dependency Graph</span>
          </button>
          <button
            onClick={() => setViewMode("curriculum")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
              viewMode === "curriculum"
                ? "bg-white dark:bg-[#152E2A] text-lavender-700 dark:text-lavender-200 shadow-sm border border-lavender-200 dark:border-lavender-800"
                : "text-ink-muted dark:text-zinc-400 hover:text-ink dark:hover:text-zinc-200"
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>Curriculum List</span>
          </button>
        </div>
      </div>

      {/* Main Roadmap Display */}
      {viewMode === "tree" ? (
        <ExpandableRoadmapTree />
      ) : viewMode === "graph" ? (
        <RoadmapGraph
          nodes={ROADMAP_NODES}
          edges={ROADMAP_EDGES}
          userProgress={{}}
          recommendedNodeIds={["prog-basics"]}
          zoomLevel={0.85}
          onZoomChange={() => {}}
        />
      ) : (
        <RoadmapCurriculumView
          nodes={ROADMAP_NODES}
          userProgress={{}}
          onStatusChange={() => {}}
          onSelectNode={() => {}}
        />
      )}
    </div>
  );
}
