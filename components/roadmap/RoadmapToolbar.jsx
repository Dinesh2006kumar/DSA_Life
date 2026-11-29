"use client";

import {
  Search,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RotateCcw,
  Sparkles,
  Layers,
  HelpCircle,
  ListTree,
  Network,
  Filter
} from "lucide-react";
import { useState } from "react";

export default function RoadmapToolbar({
  searchQuery,
  onSearchChange,
  selectedStage,
  onStageChange,
  selectedDifficulty,
  onDifficultyChange,
  showOnlyRecommended,
  onToggleRecommended,
  onZoomIn,
  onZoomOut,
  onResetView,
  onFitView,
  zoomLevel,
  viewMode,
  onToggleViewMode,
  onToggleLegend
}) {
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);

  return (
    <div className="w-full flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#292622] border border-[#E6DED3] dark:border-[#484139] shadow-warm-sm">
      {/* Search Input */}
      <div className="relative flex-1 min-w-[200px] max-w-xs">
        <Search className="w-3.5 h-3.5 text-espresso-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search topic or prerequisite..."
          className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-[#FAF7F0] dark:bg-[#211F1C] border border-[#E6DED3] dark:border-[#484139] text-espresso-primary dark:text-[#FAF7F0] placeholder-espresso-muted focus:outline-none focus:border-terracotta font-sans"
        />
      </div>

      {/* Stage Selector */}
      <div className="hidden lg:flex items-center gap-1 bg-[#FAF7F0] dark:bg-[#211F1C] p-1 rounded-xl border border-[#E6DED3] dark:border-[#484139]">
        {[
          { id: "all", label: "All Stages" },
          { id: 1, label: "01. Foundations" },
          { id: 2, label: "02. Basic DS" },
          { id: 3, label: "03. Intermediate" },
          { id: 4, label: "04. Advanced & DP" }
        ].map((s) => (
          <button
            key={s.id}
            onClick={() => onStageChange(s.id)}
            className={`px-2.5 py-1 text-xs font-mono rounded-lg transition ${
              selectedStage === s.id
                ? "bg-terracotta text-white font-semibold shadow-sm"
                : "text-espresso-secondary hover:text-espresso-primary dark:hover:text-white"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Action Controls Group */}
      <div className="flex items-center gap-2">
        {/* Recommended Path Toggle Button */}
        <button
          onClick={onToggleRecommended}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
            showOnlyRecommended
              ? "bg-terracotta text-white border-terracotta shadow-citrus"
              : "bg-[#FAF7F0] dark:bg-[#211F1C] text-espresso-secondary hover:text-terracotta border-[#E6DED3] dark:border-[#484139]"
          }`}
          title="Highlight suggested prerequisite path from beginner to advanced"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Recommended Path</span>
        </button>

        {/* View Mode Toggle (Interactive Graph vs Curriculum List) */}
        <div className="flex items-center bg-[#FAF7F0] dark:bg-[#211F1C] p-1 rounded-xl border border-[#E6DED3] dark:border-[#484139]">
          <button
            onClick={() => onToggleViewMode("graph")}
            className={`p-1.5 rounded-lg transition ${
              viewMode === "graph"
                ? "bg-white dark:bg-[#34302B] text-terracotta shadow-warm-sm"
                : "text-espresso-muted hover:text-espresso-primary dark:hover:text-white"
            }`}
            title="Interactive Graph View"
          >
            <Network className="w-4 h-4" />
          </button>
          <button
            onClick={() => onToggleViewMode("curriculum")}
            className={`p-1.5 rounded-lg transition ${
              viewMode === "curriculum"
                ? "bg-white dark:bg-[#34302B] text-terracotta shadow-warm-sm"
                : "text-espresso-muted hover:text-espresso-primary dark:hover:text-white"
            }`}
            title="Structured Curriculum View"
          >
            <ListTree className="w-4 h-4" />
          </button>
        </div>

        {/* Zoom Controls (only active in graph mode) */}
        {viewMode === "graph" && (
          <div className="hidden sm:flex items-center gap-1 bg-[#FAF7F0] dark:bg-[#211F1C] p-1 rounded-xl border border-[#E6DED3] dark:border-[#484139]">
            <button
              onClick={onZoomOut}
              className="p-1 rounded-lg text-espresso-secondary hover:text-terracotta transition"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono text-espresso-muted px-1.5 min-w-[36px] text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={onZoomIn}
              className="p-1 rounded-lg text-espresso-secondary hover:text-terracotta transition"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onFitView}
              className="p-1 rounded-lg text-espresso-secondary hover:text-terracotta transition"
              title="Fit to view"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onResetView}
              className="p-1 rounded-lg text-espresso-secondary hover:text-terracotta transition"
              title="Reset position"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Legend Button */}
        <button
          onClick={onToggleLegend}
          className="p-2 rounded-xl bg-[#FAF7F0] dark:bg-[#211F1C] hover:bg-[#F2EDE4] dark:hover:bg-[#34302B] text-espresso-secondary hover:text-terracotta border border-[#E6DED3] dark:border-[#484139] transition"
          title="Map Legend & Node Statuses"
        >
          <HelpCircle className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
